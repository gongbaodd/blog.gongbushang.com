/**
 * Pure projection, matching, search, and UI state helpers for the `gallery-fields` plugin (GON-278).
 *
 * Browser-safe: imports only types from `emdash` and pure date/ID helpers from `apps/web/src/lib/post-id.ts`
 * (already copied into `apps/admin/Dockerfile`). Never import `listing-core.ts` or Node builtins here.
 *
 * `gallery.doc` conventions (matching `apps/web/src/lib/listing.ts` `galleryPost` & `galleryDocDate`):
 * - Posts: `/${resolvePostId({ legacyId, slug, publishedAt })}` = `/YYYY/MM/DD/<slug>` (leading `/`, NO trailing `/`).
 *   `galleryPost` resolves posts with `wanted = best.doc.slice(1)` without stripping a trailing `/`, so a trailing `/`
 *   on a post path is treated as unmatched (and shown with a warning rather than silently matched or erased).
 * - Podcasts: `/podcast/${encodeURIComponent(id)}` where `id = coalesce(legacy_id, slug, entry.id)`.
 *   Existing podcast paths also match decoded / single-trailing-slash variants (matching `listing.ts`).
 * - Dates: `YYYY-MM-DD` in `Europe/Tallinn` (`POST_URL_TZ` via `postUrlDate`).
 */
import type { ContentListOptions } from "emdash";
import { postUrlDate, resolvePostId } from "../../../web/src/lib/post-id.ts";

export const GALLERY_FIELDS_PLUGIN_ID = "gallery-fields";
export const DOC_PICKER_WIDGET_NAME = "docPicker";
/** The value stored in `_emdash_fields.widget`. */
export const DOC_PICKER_WIDGET_ID = `${GALLERY_FIELDS_PLUGIN_ID}:${DOC_PICKER_WIDGET_NAME}`;
export const DOCS_ROUTE_KEY = "docs";
export const DOCS_API_PATH = `/_emdash/api/plugins/${GALLERY_FIELDS_PLUGIN_ID}/${DOCS_ROUTE_KEY}`;

export const DEFAULT_OPTION_LIMIT = 50;

export type GalleryDocKind = "post" | "podcast";

export interface GalleryDocOption {
	kind: GalleryDocKind;
	/** Value stored in `ec_gallery.doc`: `/YYYY/MM/DD/<slug>` (no trailing slash) or `/podcast/<id>`. */
	doc: string;
	title: string;
	slug: string;
	/** `YYYY-MM-DD` in Europe/Tallinn (`POST_URL_TZ`), or `""` when unavailable. */
	date: string;
}

export interface DocContentItem {
	id: string;
	slug?: string | null;
	status?: string | null;
	publishedAt?: Date | string | null;
	published_at?: Date | string | null;
	createdAt?: Date | string | null;
	created_at?: Date | string | null;
	data?: Record<string, unknown>;
}

export interface DocContentReader {
	list(
		collection: string,
		options?: ContentListOptions,
	): Promise<{
		items: DocContentItem[];
		cursor?: string;
		hasMore?: boolean;
	}>;
}

export interface FilteredDocOptions {
	options: GalleryDocOption[];
	totalMatches: number;
}

export type DocPickerStatus = "loading" | "error" | "matched" | "unmatched" | "empty";

export interface DocPickerState {
	status: DocPickerStatus;
	rawValue: string;
	matched: GalleryDocOption | undefined;
}

const YMD_RE = /^(\d{4})-(\d{2})-(\d{2})$/;
const SQL_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}(\.\d+)?$/;
const LIST_PAGE_LIMIT = 100;

export function isValidYmd(value: unknown): value is string {
	if (typeof value !== "string") return false;
	const match = YMD_RE.exec(value);
	if (!match) return false;
	const month = Number(match[2]);
	const day = Number(match[3]);
	return month >= 1 && month <= 12 && day >= 1 && day <= 31;
}

function normalizeDateInput(value: Date | string | null | undefined): Date | string | undefined {
	if (value instanceof Date) return value;
	if (typeof value !== "string") return undefined;
	const trimmed = value.trim();
	if (!trimmed) return undefined;
	if (SQL_TIMESTAMP_RE.test(trimmed)) return `${trimmed.replace(" ", "T")}Z`;
	return trimmed;
}

/** Format an instant (Date, ISO, RFC 2822, or SQL UTC timestamp) as `YYYY-MM-DD` in `Europe/Tallinn`. */
export function formatTallinnYmd(value: Date | string | null | undefined): string {
	const normalized = normalizeDateInput(value);
	if (!normalized) return "";
	if (typeof normalized === "string" && isValidYmd(normalized)) return normalized;
	const ymdSlash = postUrlDate(normalized);
	return ymdSlash ? ymdSlash.replaceAll("/", "-") : "";
}

function getContentField(item: DocContentItem, key: string): unknown {
	const data = item.data;
	if (data && typeof data === "object" && !Array.isArray(data) && Object.hasOwn(data, key)) {
		return data[key];
	}
	return (item as unknown as Record<string, unknown>)[key];
}

function readNonEmptyString(value: unknown): string {
	return typeof value === "string" ? value.trim() : "";
}

function readDateField(item: DocContentItem, camelKey: "publishedAt" | "createdAt", snakeKey: "published_at" | "created_at"): Date | string | null {
	const value = item[camelKey] ?? item[snakeKey] ?? getContentField(item, camelKey) ?? getContentField(item, snakeKey);
	if (value instanceof Date || typeof value === "string") return value;
	return null;
}

function dateFromPostId(postId: string): string {
	const candidate = postId.split("/").slice(0, 3).join("-");
	return isValidYmd(candidate) ? candidate : "";
}

/** Project one published `posts` entry into a `GalleryDocOption`, or `undefined` if unusable/unpublished. */
export function projectPostDoc(item: DocContentItem): GalleryDocOption | undefined {
	if (item.status && item.status !== "published") return undefined;

	const legacyId = readNonEmptyString(getContentField(item, "legacy_id")) || null;
	const entrySlug = readNonEmptyString(item.slug) || readNonEmptyString(getContentField(item, "slug"));
	const publishedAt = normalizeDateInput(readDateField(item, "publishedAt", "published_at"));

	let postId: string | undefined;
	try {
		postId = resolvePostId({ legacyId, slug: entrySlug, publishedAt });
	} catch {
		return undefined;
	}
	if (!postId) return undefined;

	const doc = postId.startsWith("/") ? postId : `/${postId}`;
	const legacyDate = legacyId ? readNonEmptyString(getContentField(item, "legacy_date")) : "";
	const date = (isValidYmd(legacyDate) ? legacyDate : "") || dateFromPostId(postId) || formatTallinnYmd(publishedAt);
	const slug = entrySlug || postId.split("/").slice(3).join("/") || postId;
	const title = readNonEmptyString(getContentField(item, "title")) || slug;

	return {
		kind: "post",
		doc,
		title,
		slug,
		date,
	};
}

/** Project one published `podcasts` entry into a `GalleryDocOption`, or `undefined` if unusable/unpublished. */
export function projectPodcastDoc(item: DocContentItem): GalleryDocOption | undefined {
	if (item.status && item.status !== "published") return undefined;

	const legacyId = readNonEmptyString(getContentField(item, "legacy_id"));
	const entrySlug = readNonEmptyString(item.slug);
	const dataSlug = readNonEmptyString(getContentField(item, "slug"));
	const entryId = readNonEmptyString(item.id);
	const id = legacyId || entrySlug || dataSlug || entryId;
	if (!id) return undefined;

	const doc = `/podcast/${encodeURIComponent(id)}`;
	const rawPubDate = getContentField(item, "pub_date");
	const pubDate = rawPubDate instanceof Date || typeof rawPubDate === "string" ? rawPubDate : null;
	const createdAt = readDateField(item, "createdAt", "created_at");
	const date = formatTallinnYmd(pubDate) || formatTallinnYmd(createdAt);
	const slug = entrySlug || dataSlug || id;
	const title = readNonEmptyString(getContentField(item, "title")) || id;

	return {
		kind: "podcast",
		doc,
		title,
		slug,
		date,
	};
}

export function compareDocOptions(a: GalleryDocOption, b: GalleryDocOption): number {
	const dateOrder = b.date.localeCompare(a.date);
	if (dateOrder !== 0) return dateOrder;
	const titleOrder = a.title.localeCompare(b.title, undefined, { sensitivity: "base" });
	if (titleOrder !== 0) return titleOrder;
	return a.doc.localeCompare(b.doc);
}

async function listAllPublished(content: DocContentReader, collection: "posts" | "podcasts"): Promise<DocContentItem[]> {
	const items: DocContentItem[] = [];
	const seenCursors = new Set<string>();
	let cursor: string | undefined;

	while (true) {
		const page = await content.list(collection, {
			limit: LIST_PAGE_LIMIT,
			where: { status: "published" },
			...(cursor ? { cursor } : {}),
		});
		if (Array.isArray(page.items)) {
			items.push(...page.items);
		}
		if (!page.hasMore || !page.cursor || seenCursors.has(page.cursor)) {
			break;
		}
		seenCursors.add(page.cursor);
		cursor = page.cursor;
	}

	return items;
}

/** Fetch, project, deduplicate, and sort all published posts and podcast episodes. */
export async function collectPublishedDocs(content: DocContentReader): Promise<GalleryDocOption[]> {
	const [postItems, podcastItems] = await Promise.all([
		listAllPublished(content, "posts"),
		listAllPublished(content, "podcasts"),
	]);

	const seenDocs = new Set<string>();
	const options: GalleryDocOption[] = [];

	for (const raw of postItems) {
		const option = projectPostDoc(raw);
		if (!option || seenDocs.has(option.doc)) continue;
		seenDocs.add(option.doc);
		options.push(option);
	}

	for (const raw of podcastItems) {
		const option = projectPodcastDoc(raw);
		if (!option || seenDocs.has(option.doc)) continue;
		seenDocs.add(option.doc);
		options.push(option);
	}

	options.sort(compareDocOptions);
	return options;
}

function normalizePodcastIdFromDoc(doc: string): string | undefined {
	if (!doc.startsWith("/podcast/")) return undefined;
	const raw = doc.slice("/podcast/".length).replace(/\/$/, "");
	if (!raw) return undefined;
	try {
		return decodeURIComponent(raw);
	} catch {
		return raw;
	}
}

/**
 * Resolve an existing stored `gallery.doc` value against loaded published options.
 *
 * - Posts require an exact match on `doc` (no trailing slash, matching `listing.ts` `galleryPost`).
 * - Podcasts match either exact `doc` or decoded/single-trailing-slash-normalized `/podcast/<id>`
 *   (matching `listing.ts` `galleryDocDate` & `galleryPost`).
 */
export function matchExistingDoc(items: readonly GalleryDocOption[], rawDoc: unknown): GalleryDocOption | undefined {
	if (typeof rawDoc !== "string" || rawDoc.length === 0) return undefined;

	const exact = items.find((item) => item.doc === rawDoc);
	if (exact) return exact;

	const wantedPodcastId = normalizePodcastIdFromDoc(rawDoc);
	if (!wantedPodcastId) return undefined;

	return items.find((item) => item.kind === "podcast" && normalizePodcastIdFromDoc(item.doc) === wantedPodcastId);
}

/**
 * Filter doc options by case-insensitive substring/token match across `title`, `slug`, `doc`, and `date`.
 * Exact substring matches are ranked ahead of multi-token matches while preserving `items` order within each tier.
 */
export function filterDocOptions(
	items: readonly GalleryDocOption[],
	query: string,
	limit = DEFAULT_OPTION_LIMIT,
): FilteredDocOptions {
	const maxItems = Math.max(0, limit);
	const normalized = query.trim().toLowerCase();
	if (!normalized) {
		return {
			options: items.slice(0, maxItems),
			totalMatches: items.length,
		};
	}

	const tokens = normalized.split(/\s+/).filter(Boolean);
	const exactMatches: GalleryDocOption[] = [];
	const tokenMatches: GalleryDocOption[] = [];

	for (const item of items) {
		const title = item.title.toLowerCase();
		const slug = item.slug.toLowerCase();
		const doc = item.doc.toLowerCase();
		const date = item.date.toLowerCase();

		if (title.includes(normalized) || slug.includes(normalized) || doc.includes(normalized) || date.includes(normalized)) {
			exactMatches.push(item);
			continue;
		}

		if (
			tokens.length > 1 &&
			tokens.every((token) => title.includes(token) || slug.includes(token) || doc.includes(token) || date.includes(token))
		) {
			tokenMatches.push(item);
		}
	}

	const allMatches = exactMatches.concat(tokenMatches);
	return {
		options: allMatches.slice(0, maxItems),
		totalMatches: allMatches.length,
	};
}

/** Compute the picker's visual/preservation state from props + fetch status without ever mutating `value`. */
export function resolveDocPickerState(params: {
	value: unknown;
	loading: boolean;
	error: string | null;
	items: readonly GalleryDocOption[];
}): DocPickerState {
	const rawValue = typeof params.value === "string" ? params.value : "";

	if (params.loading) {
		return { status: "loading", rawValue, matched: undefined };
	}
	if (params.error) {
		return { status: "error", rawValue, matched: undefined };
	}
	if (!rawValue) {
		return { status: "empty", rawValue: "", matched: undefined };
	}

	const matched = matchExistingDoc(params.items, rawValue);
	if (matched) {
		return { status: "matched", rawValue, matched };
	}
	return { status: "unmatched", rawValue, matched: undefined };
}

/** Pure keyboard active-option index calculation for the combobox listbox. */
export function nextActiveIndex(currentIndex: number, key: string, optionCount: number): number {
	if (optionCount <= 0) return -1;
	switch (key) {
		case "ArrowDown":
			return currentIndex < 0 || currentIndex >= optionCount - 1 ? 0 : currentIndex + 1;
		case "ArrowUp":
			return currentIndex <= 0 || currentIndex >= optionCount ? optionCount - 1 : currentIndex - 1;
		case "Home":
			return 0;
		case "End":
			return optionCount - 1;
		default:
			return currentIndex;
	}
}

/** Parse and sanitize the JSON payload returned by `GET /_emdash/api/plugins/gallery-fields/docs`. */
export function parseDocsResponseItems(payload: unknown): GalleryDocOption[] {
	if (!payload || typeof payload !== "object" || !Array.isArray((payload as { items?: unknown }).items)) {
		return [];
	}
	const out: GalleryDocOption[] = [];
	for (const raw of (payload as { items: unknown[] }).items) {
		if (!raw || typeof raw !== "object") continue;
		const rec = raw as Record<string, unknown>;
		if ((rec.kind !== "post" && rec.kind !== "podcast") || typeof rec.doc !== "string" || !rec.doc) continue;
		out.push({
			kind: rec.kind,
			doc: rec.doc,
			title: typeof rec.title === "string" ? rec.title : rec.doc,
			slug: typeof rec.slug === "string" ? rec.slug : "",
			date: typeof rec.date === "string" ? rec.date : "",
		});
	}
	return out;
}
