/**
 * `post-fields` EmDash plugin (GON-269, GON-270, GON-271, GON-276, GON-277, GON-280), two jobs for the `posts` and `gallery` collections:
 *
 * 1. A field widget that renders nothing (`post-fields:hidden`). EmDash 1.6.0 has no `hidden` option on a field, so legacy and seed
 *    fields on `posts` (`legacy_id`, `legacy_date`, `content`, `excerpt`) and `gallery` (`legacy_id`, `file`, `hash`, `added_at`,
 *    `color_set`) opt in with `widget: "post-fields:hidden"` and disappear from the editor without dropping their columns. The editor
 *    still carries their values in its form state and saves them back unchanged. For `posts.legacy_id`, the widget also attaches live
 *    inline slug validation to EmDash's built-in slug input (GON-276).
 *    Schema step: apps/web/scripts/schema/apply.mjs (fresh DBs), apps/web/scripts/schema/set-hidden-widgets.mjs (existing DBs).
 * 2. A `content:beforePublish` policy:
 *    - Slug check: for posts without a `legacy_id`, a slug that is not one valid path segment cannot be published
 *      (the slug is the last segment of its public URL; the web build throws on it). Imported posts carry a non-empty `legacy_id` and
 *      their URL is derived exclusively from `legacy_id` (ignoring the EmDash entry slug, which may contain capitals), so their slug is
 *      not checked (GON-271). The category check was intentionally removed in GON-270 and must not be re-introduced: the URL is
 *      /<YYYY>/<MM>/<DD>/<slug>/, so a post without a category still publishes and is only missing from the category listings.
 *      (`content:beforeSave` never sees the slug, so draft saves are guarded by `draft-slug-guard.ts` in `src/middleware.ts` + inline
 *      editor validation in `admin.tsx`.)
 *    - Collision guard (GON-280): blocks publishing a post whose resolved post ID (`legacy_id` or `YYYY/MM/DD/<slug>` in `POST_URL_TZ`)
 *      matches another published post (excluding itself by `id`), preventing `duplicate post id` failures in `apps/web` builds.
 *    - `gallery` (GON-277): a gallery image must have a non-empty `image_url` and a valid `doc` path (`/YYYY/MM/DD/<slug>` or
 *      `/podcast/<id>`, matching `galleryDocDate` in `apps/web/src/lib/listing.ts`) before it can be published.
 */
import { fileURLToPath } from "node:url";
import { definePlugin, type ContentListOptions, type ContentPolicyDecision, type PluginDescriptor } from "emdash";
import { POST_SLUG_RE, isValidPostSlug, postUrlDate, resolvePostId } from "../../../web/src/lib/post-id.ts";
import { isValidGalleryDoc } from "../../../web/src/lib/gallery-doc.ts";
import { hasLegacyId } from "./slug-rule.ts";

export const POST_FIELDS_PLUGIN_ID = "post-fields";
export const HIDDEN_WIDGET_NAME = "hidden";
/** The value stored in `_emdash_fields.widget`. */
export const HIDDEN_WIDGET_ID = `${POST_FIELDS_PLUGIN_ID}:${HIDDEN_WIDGET_NAME}`;
const VERSION = "0.1.0";
const FIELD_WIDGETS = [
	{
		name: HIDDEN_WIDGET_NAME,
		label: "Hidden",
		fieldTypes: ["string" as const, "text" as const, "portableText" as const, "datetime" as const, "json" as const],
	},
];

/** EmDash's `inspectContentPolicyDecision` rejects reasons longer than 500 code points or containing control chars. */
const MAX_CONTENT_POLICY_REASON_LENGTH = 500;
const MAX_LABEL_LENGTH = 80;
const MAX_CONFLICT_TITLE_LENGTH = 60;
const MAX_CONFLICT_ID_LENGTH = 40;
const MAX_SLUG_DISPLAY_LENGTH = 80;

export interface PublishedPostRecord {
	id: string;
	slug?: string | null;
	status?: string | null;
	publishedAt?: Date | string | null;
	published_at?: Date | string | null;
	data?: Record<string, unknown>;
}

export interface PostContentReader {
	list(
		collection: string,
		options?: ContentListOptions,
	): Promise<{
		items: PublishedPostRecord[];
		cursor?: string;
		hasMore?: boolean;
	}>;
}

/**
 * EmDash 1.6.0's `contentItemToRecord` returns `{ ...item }` without flattening `item.data`, so custom collection fields
 * (`legacy_id`, `title`) live on `event.content.data` while system columns (`id`, `slug`) live on `event.content`. Fall back
 * to top-level `event.content` only when `data` does not define the key, so a future flattening still works without shadowing
 * an explicit draft clear (e.g. `data.legacy_id: null`).
 */
function getContentField(content: Record<string, unknown>, key: string): unknown {
	const data = content.data;
	if (data && typeof data === "object" && !Array.isArray(data) && Object.hasOwn(data, key)) {
		return (data as Record<string, unknown>)[key];
	}
	return content[key];
}

function cleanControlChars(value: string): string {
	let out = "";
	for (const ch of value) {
		const code = ch.codePointAt(0)!;
		out += code < 0x20 || code === 0x7f ? " " : ch;
	}
	return out;
}

function truncateCodePoints(value: string, maxCodePoints: number): string {
	const chars = Array.from(value);
	if (chars.length <= maxCodePoints) return value;
	return `${chars.slice(0, maxCodePoints - 1).join("")}…`;
}

function formatItemLabel(content: Record<string, unknown>, noun: string, fallback: string): string {
	const rawTitle = getContentField(content, "title");
	const title = typeof rawTitle === "string" ? cleanControlChars(rawTitle).replace(/\s+/g, " ").trim() : "";
	if (title) return `${noun} ${JSON.stringify(truncateCodePoints(title, MAX_LABEL_LENGTH))}`;

	const rawId = content.id;
	const id = typeof rawId === "string" ? cleanControlChars(rawId).replace(/\s+/g, " ").trim() : "";
	if (id) return `${noun} (id ${JSON.stringify(truncateCodePoints(id, MAX_LABEL_LENGTH))})`;

	return fallback;
}

function formatPostLabel(content: Record<string, unknown>): string {
	return formatItemLabel(content, "Post", "This post");
}

function formatConflictLabel(post: PublishedPostRecord): string {
	const rawTitle = getContentField(post as unknown as Record<string, unknown>, "title");
	const title = typeof rawTitle === "string" ? cleanControlChars(rawTitle).replace(/\s+/g, " ").trim() : "";
	const rawId = typeof post.id === "string" ? cleanControlChars(post.id).replace(/\s+/g, " ").trim() : "";
	if (title && rawId) {
		return `${JSON.stringify(truncateCodePoints(title, MAX_CONFLICT_TITLE_LENGTH))} (id ${JSON.stringify(truncateCodePoints(rawId, MAX_CONFLICT_ID_LENGTH))})`;
	}
	if (title) return JSON.stringify(truncateCodePoints(title, MAX_CONFLICT_TITLE_LENGTH));
	if (rawId) return `(id ${JSON.stringify(truncateCodePoints(rawId, MAX_CONFLICT_ID_LENGTH))})`;
	return "another post";
}

function readPublishedAt(record: Record<string, unknown>): Date | string | null | undefined {
	// EmDash 1.6.0's `contentItemToRecord` and `ctx.content.list` expose camelCase `publishedAt`;
	// fall back to `published_at` for snake_case fixtures or future changes.
	const value = record.publishedAt ?? record.published_at;
	if (value instanceof Date || typeof value === "string") return value;
	return null;
}

function safeResolveExistingPostId(item: PublishedPostRecord): string | undefined {
	const record = item as unknown as Record<string, unknown>;
	const rawLegacy = getContentField(record, "legacy_id");
	const legacyId = typeof rawLegacy === "string" ? rawLegacy : null;
	const slug = typeof item.slug === "string" ? item.slug : "";
	const publishedAt = readPublishedAt(record);
	try {
		return resolvePostId({ legacyId, slug, publishedAt });
	} catch {
		// An unrelated malformed row cannot match a valid target post ID; never fail publish because of it.
		return undefined;
	}
}

async function findCollisionInQuery(
	content: PostContentReader,
	where: NonNullable<ContentListOptions["where"]>,
	selfId: string | undefined,
	targetPostId: string,
): Promise<PublishedPostRecord | undefined> {
	const seenCursors = new Set<string>();
	let cursor: string | undefined;

	while (true) {
		const page = await content.list("posts", {
			limit: 100,
			where,
			...(cursor ? { cursor } : {}),
		});
		for (const item of page.items) {
			if (selfId && item.id === selfId) continue;
			if (item.status && item.status !== "published") continue;
			if (safeResolveExistingPostId(item) === targetPostId) {
				return item;
			}
		}
		if (!page.hasMore || !page.cursor || seenCursors.has(page.cursor)) {
			return undefined;
		}
		seenCursors.add(page.cursor);
		cursor = page.cursor;
	}
}

async function findPublishedPostCollision(
	content: PostContentReader,
	selfId: string | undefined,
	targetPostId: string,
	rawLegacyId: string | null,
): Promise<PublishedPostRecord | undefined> {
	const legacyMatches =
		hasLegacyId(rawLegacyId) && rawLegacyId !== targetPostId
			? { in: [targetPostId, rawLegacyId as string] }
			: targetPostId;

	try {
		// Fast path: `legacy_id` is indexed on `posts` (`apps/web/scripts/schema/apply.mjs`).
		// 1) O(1) indexed lookup for published posts carrying this legacy_id.
		const byLegacyId = await findCollisionInQuery(
			content,
			{ status: "published", fieldFilters: { legacy_id: legacyMatches } },
			selfId,
			targetPostId,
		);
		if (byLegacyId) return byLegacyId;

		// 2) Scan published posts without legacy_id (NULL or "") whose synthetic YYYY/MM/DD/<slug> could collide.
		const byNullLegacy = await findCollisionInQuery(
			content,
			{ status: "published", fieldFilters: { legacy_id: null } },
			selfId,
			targetPostId,
		);
		if (byNullLegacy) return byNullLegacy;

		return await findCollisionInQuery(
			content,
			{ status: "published", fieldFilters: { legacy_id: "" } },
			selfId,
			targetPostId,
		);
	} catch (error) {
		// Fallback for minimal/unmigrated databases where `legacy_id` is not indexed yet.
		const message = error instanceof Error ? error.message : String(error);
		if (message.includes("must be indexed")) {
			return await findCollisionInQuery(content, { status: "published" }, selfId, targetPostId);
		}
		throw error;
	}
}

/** Pure policy: undefined to allow, `{ cancel, reason }` to block. Exported for the unit test. */
export function checkPostSlugForPublish(event: { collection: string; content: Record<string, unknown> }): ContentPolicyDecision {
	if (event.collection !== "posts") return;
	if (hasLegacyId(getContentField(event.content, "legacy_id"))) return;
	const slug = event.content.slug;
	if (isValidPostSlug(slug)) return;
	const postLabel = formatPostLabel(event.content);
	const slugDisplay = typeof slug === "string" ? truncateCodePoints(cleanControlChars(slug), MAX_SLUG_DISPLAY_LENGTH) : "";
	const reason = truncateCodePoints(
		`${postLabel} cannot be published because its slug ${JSON.stringify(slugDisplay)} is invalid: it is the last part of the post URL, so it must be one segment of lowercase letters, digits and hyphens, without "/" (${POST_SLUG_RE}). Fix the slug and publish again.`,
		MAX_CONTENT_POLICY_REASON_LENGTH,
	);
	return {
		cancel: true,
		reason,
	};
}

/**
 * Full `content:beforePublish` policy: validates slug (GON-271) and blocks publishing a post whose
 * resolved post ID (`legacy_id` or `YYYY/MM/DD/<slug>` in `POST_URL_TZ`) collides with another
 * published post (GON-280).
 */
export async function checkPostPublishPolicy(
	event: { collection: string; content: Record<string, unknown> },
	ctx?: { content?: PostContentReader },
	options: { now?: Date } = {},
): Promise<ContentPolicyDecision> {
	if (event.collection !== "posts") return;

	const slugDecision = checkPostSlugForPublish(event);
	if (slugDecision) return slugDecision;

	const contentReader = ctx?.content;
	if (!contentReader?.list) return;

	const rawLegacy = getContentField(event.content, "legacy_id");
	const legacyId = typeof rawLegacy === "string" ? rawLegacy : null;
	const slug = typeof event.content.slug === "string" ? event.content.slug : "";
	const existingPublishedAt = readPublishedAt(event.content);
	// EmDash's `ContentRepository.publish` keeps `existing.publishedAt` when set, otherwise sets `now`.
	const effectivePublishedAt = postUrlDate(existingPublishedAt) ? existingPublishedAt : (options.now ?? new Date());

	const targetPostId = resolvePostId({ legacyId, slug, publishedAt: effectivePublishedAt });
	if (!targetPostId) return;

	const rawSelfId = event.content.id;
	const selfId = typeof rawSelfId === "string" && rawSelfId.trim().length > 0 ? rawSelfId : undefined;
	const conflict = await findPublishedPostCollision(contentReader, selfId, targetPostId, legacyId);
	if (!conflict) return;

	const selfLabel = formatPostLabel(event.content);
	const conflictLabel = formatConflictLabel(conflict);
	const displayId = truncateCodePoints(cleanControlChars(targetPostId), MAX_SLUG_DISPLAY_LENGTH);
	const hint = hasLegacyId(legacyId)
		? "Clear its legacy_id or edit the original post instead."
		: "Change the slug before publishing.";
	const reason = truncateCodePoints(
		`${selfLabel} cannot be published because post ID /${displayId}/ is already used by published post ${conflictLabel}. ${hint}`,
		MAX_CONTENT_POLICY_REASON_LENGTH,
	);
	return {
		cancel: true,
		reason,
	};
}

/** Pure policy for `gallery` (GON-277): undefined to allow, `{ cancel, reason }` to block. Exported for the unit test. */
export function checkGalleryForPublish(event: { collection: string; content: Record<string, unknown> }): ContentPolicyDecision {
	if (event.collection !== "gallery") return;
	const imageUrl = getContentField(event.content, "image_url");
	const doc = getContentField(event.content, "doc");
	const hasImage = hasLegacyId(imageUrl);
	const hasValidDoc = isValidGalleryDoc(doc);
	if (hasImage && hasValidDoc) return;

	const itemLabel = formatItemLabel(event.content, "Gallery image", "This gallery image");
	const docMissing = !hasLegacyId(doc);
	const docDisplay = typeof doc === "string" ? truncateCodePoints(cleanControlChars(doc), MAX_SLUG_DISPLAY_LENGTH) : "";

	let message: string;
	if (!hasImage && !hasValidDoc) {
		message = docMissing
			? `${itemLabel} cannot be published because Image URL and Doc path are missing: set Image URL and set Doc path to "/YYYY/MM/DD/<slug>" or "/podcast/<id>", then publish again.`
			: `${itemLabel} cannot be published because Image URL is missing and Doc path ${JSON.stringify(docDisplay)} is invalid: set Image URL and set Doc path to "/YYYY/MM/DD/<slug>" or "/podcast/<id>", then publish again.`;
	} else if (!hasImage) {
		message = `${itemLabel} cannot be published because Image URL is missing: set Image URL and publish again.`;
	} else {
		message = docMissing
			? `${itemLabel} cannot be published because Doc path is missing: it must be "/YYYY/MM/DD/<slug>" or "/podcast/<id>". Fix Doc path and publish again.`
			: `${itemLabel} cannot be published because Doc path ${JSON.stringify(docDisplay)} is invalid: it must be "/YYYY/MM/DD/<slug>" or "/podcast/<id>". Fix Doc path and publish again.`;
	}

	return {
		cancel: true,
		reason: truncateCodePoints(message, MAX_CONTENT_POLICY_REASON_LENGTH),
	};
}

/** Combined async `content:beforePublish` policy for `posts` (slug + collision guard) and `gallery`. Exported for the unit test. */
export async function checkContentForPublish(
	event: { collection: string; content: Record<string, unknown> },
	ctx?: { content?: PostContentReader },
	options: { now?: Date } = {},
): Promise<ContentPolicyDecision> {
	return (await checkPostPublishPolicy(event, ctx, options)) ?? checkGalleryForPublish(event);
}

export function createPlugin() {
	return definePlugin({
		id: POST_FIELDS_PLUGIN_ID,
		version: VERSION,
		capabilities: ["hooks.content-policy:register", "content:read"],
		hooks: {
			"content:beforePublish": async (event, ctx) => checkContentForPublish(event, ctx),
		},
		admin: { fieldWidgets: FIELD_WIDGETS },
	});
}

export function postFields(): PluginDescriptor {
	return {
		id: POST_FIELDS_PLUGIN_ID,
		version: VERSION,
		format: "native",
		entrypoint: fileURLToPath(new URL("./plugin.ts", import.meta.url)),
		adminEntry: fileURLToPath(new URL("./admin.tsx", import.meta.url)),
		fieldWidgets: FIELD_WIDGETS,
	};
}

export default createPlugin;
