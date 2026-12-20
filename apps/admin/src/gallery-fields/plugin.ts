/**
 * `gallery-fields` EmDash native plugin (GON-278, GON-512):
 *
 * 1. Searchable post & podcast picker widget `gallery-fields:docPicker` for `gallery.doc`.
 * 2. Private plugin HTTP route `GET /_emdash/api/plugins/gallery-fields/docs` (`permission: "content:read"`),
 *    returning published post/podcast options plus `occupiedMonthDays` (`MM-DD` -> `{ doc, title, count }`)
 *    when active gallery entries carry images.
 * 3. Server-side one-image-per-month-day (`MM-DD`) enforcement across all years on both
 *    `content:beforeSave` (throws `ContentSaveRejectedError`) and `content:beforePublish` (returns `{ cancel: true, reason }`).
 */
import { fileURLToPath } from "node:url";
import { ContentSaveRejectedError, definePlugin, type ContentPolicyDecision, type PluginDescriptor } from "emdash";
import { parseGalleryDoc } from "../../../web/src/lib/gallery-doc.ts";
import {
	buildPodcastPubDateMap,
	collectOccupiedMonthDays,
	collectPublishedDocs,
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	extractGalleryField,
	findGalleryMonthDayCollision,
	formatGalleryCollisionMessage,
	GALLERY_FIELDS_PLUGIN_ID,
	hasGalleryImage,
	isPodcastGalleryDoc,
	isValidYmd,
	listAllCollectionItems,
	type DocContentReader,
	type DocsRoutePayload,
} from "./docs.ts";

export {
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	GALLERY_FIELDS_PLUGIN_ID,
};

const VERSION = "0.1.0";
const FIELD_WIDGETS = [
	{ name: DOC_PICKER_WIDGET_NAME, label: "Gallery doc picker", fieldTypes: ["string" as const] },
];

export async function handleDocsRoute(ctx: { content?: DocContentReader }): Promise<DocsRoutePayload> {
	if (!ctx.content) {
		throw new Error("EmDash content API is unavailable for gallery-fields.");
	}
	const [items, galleryItems] = await Promise.all([
		collectPublishedDocs(ctx.content),
		listAllCollectionItems(ctx.content, "gallery"),
	]);

	// Reuse published podcast dates already loaded by `collectPublishedDocs`, and only query
	// unfiltered `podcasts` if an active gallery entry links to a podcast absent from `items` (e.g. draft).
	const podcastDates = new Map<string, Date | string>();
	for (const option of items) {
		if (option.kind !== "podcast" || !isValidYmd(option.date)) continue;
		const parsed = parseGalleryDoc(option.doc);
		if (parsed?.kind === "podcast" && !podcastDates.has(parsed.id)) {
			podcastDates.set(parsed.id, `${option.date}T12:00:00Z`);
		}
	}

	let needsAllPodcasts = false;
	for (const item of galleryItems) {
		const record = item as unknown as Record<string, unknown>;
		if (!hasGalleryImage(extractGalleryField(record, "image_url"))) continue;
		const doc = extractGalleryField(record, "doc");
		const parsed = parseGalleryDoc(doc);
		if (parsed?.kind === "podcast" && !podcastDates.has(parsed.id)) {
			needsAllPodcasts = true;
			break;
		}
	}

	const resolvedPodcastDates = needsAllPodcasts
		? buildPodcastPubDateMap(await listAllCollectionItems(ctx.content, "podcasts"))
		: podcastDates;

	const occupiedMonthDays = collectOccupiedMonthDays(galleryItems, (id) => resolvedPodcastDates.get(id));
	if (Object.keys(occupiedMonthDays).length === 0) {
		return { items };
	}
	return { items, occupiedMonthDays };
}

function readSelfId(event: { id?: string; content: Record<string, unknown> }): string | undefined {
	const raw = typeof event.id === "string" && event.id.trim() ? event.id : event.content.id;
	return typeof raw === "string" && raw.trim().length > 0 ? raw.trim() : undefined;
}

/**
 * `content:beforeSave` guard for `gallery`: rejects creating or updating a gallery entry when
 * it has a non-empty `image_url` and its resolved `MM-DD` (in `Europe/Tallinn`) is already occupied
 * by another active (draft or published) gallery entry with an image.
 */
export async function checkGalleryMonthDayForSave(
	event: { collection: string; isNew?: boolean; id?: string; content: Record<string, unknown> },
	ctx?: { content?: DocContentReader },
): Promise<void> {
	if (event.collection !== "gallery") return;
	const contentReader = ctx?.content;
	if (!contentReader?.list) return;

	const selfId = event.isNew ? undefined : readSelfId(event);
	const collision = await findGalleryMonthDayCollision({
		candidate: event.content,
		selfId,
		getExisting: selfId && contentReader.get ? (id) => contentReader.get!("gallery", id) : undefined,
		listAll: (collection) => listAllCollectionItems(contentReader, collection),
	});
	if (!collision) return;

	throw new ContentSaveRejectedError(
		formatGalleryCollisionMessage({
			action: "saved",
			monthDay: collision.monthDay,
			candidate: event.content,
			selfId,
			conflict: collision.conflict,
		}),
	);
}

/**
 * `content:beforePublish` belt-and-suspenders guard for `gallery`: rejects publishing when the
 * entry's resolved `MM-DD` collides with another active gallery entry carrying an image.
 */
export async function checkGalleryMonthDayForPublish(
	event: { collection: string; content: Record<string, unknown> },
	ctx?: { content?: DocContentReader },
): Promise<ContentPolicyDecision> {
	if (event.collection !== "gallery") return;
	const contentReader = ctx?.content;
	if (!contentReader?.list) return;

	const selfId = readSelfId(event);
	const collision = await findGalleryMonthDayCollision({
		candidate: event.content,
		selfId,
		getExisting: selfId && contentReader.get ? (id) => contentReader.get!("gallery", id) : undefined,
		listAll: (collection) => listAllCollectionItems(contentReader, collection),
	});
	if (!collision) return;

	return {
		cancel: true,
		reason: formatGalleryCollisionMessage({
			action: "published",
			monthDay: collision.monthDay,
			candidate: event.content,
			selfId,
			conflict: collision.conflict,
		}),
	};
}

// Keep unused-helper lint happy if `isPodcastGalleryDoc` is re-exported/consumed elsewhere.
export { isPodcastGalleryDoc };

export function createPlugin() {
	return definePlugin({
		id: GALLERY_FIELDS_PLUGIN_ID,
		displayName: "Gallery fields",
		description: "Searchable post and podcast picker and one-image-per-month-day guard for gallery Doc path fields.",
		version: VERSION,
		capabilities: ["content:read", "content:write", "hooks.content-policy:register"],
		hooks: {
			"content:beforeSave": async (event, ctx) => {
				await checkGalleryMonthDayForSave(event, ctx as { content?: DocContentReader });
			},
			"content:beforePublish": async (event, ctx) =>
				checkGalleryMonthDayForPublish(event, ctx as { content?: DocContentReader }),
		},
		routes: {
			[DOCS_ROUTE_KEY]: {
				permission: "content:read",
				methods: ["GET"],
				handler: async (ctx) => handleDocsRoute({ content: ctx.content as DocContentReader | undefined }),
			},
		},
		admin: { fieldWidgets: FIELD_WIDGETS },
	});
}

export function galleryFields(): PluginDescriptor {
	return {
		id: GALLERY_FIELDS_PLUGIN_ID,
		version: VERSION,
		format: "native",
		entrypoint: fileURLToPath(new URL("./plugin.ts", import.meta.url)),
		adminEntry: fileURLToPath(new URL("./admin.tsx", import.meta.url)),
		fieldWidgets: FIELD_WIDGETS,
	};
}

export default createPlugin;
