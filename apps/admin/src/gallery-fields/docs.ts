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
import {
	formatTallinnYmd as webFormatTallinnYmd,
	isValidCalendarYmd,
	normalizeGalleryTimestamp,
	parseGalleryDoc,
	resolveGalleryDocDateInfo,
	type GalleryDocDateInfo,
} from "../../../web/src/lib/gallery-doc.ts";
import { resolvePostId } from "../../../web/src/lib/post-id.ts";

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

export interface OccupiedMonthDayEntry {
	doc: string;
	title: string;
	count: number;
}

export type OccupiedMonthDaysMap = Record<string, OccupiedMonthDayEntry>;

export interface DocsRoutePayload {
	items: GalleryDocOption[];
	occupiedMonthDays?: OccupiedMonthDaysMap;
}

export interface DocContentReader {
	get?(collection: string, id: string): Promise<DocContentItem | null>;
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
const MONTH_DAY_RE = /^\d{2}-\d{2}$/;
const LIST_PAGE_LIMIT = 100;
export const MAX_CONTENT_POLICY_REASON_LENGTH = 500;
const MAX_LABEL_LENGTH = 80;
const MAX_CONFLICT_TITLE_LENGTH = 60;
const MAX_CONFLICT_ID_LENGTH = 40;

export function isValidYmd(value: unknown): value is string {
	if (typeof value !== "string") return false;
	const match = YMD_RE.exec(value);
	if (!match) return false;
	return isValidCalendarYmd(Number(match[1]), Number(match[2]), Number(match[3]));
}

/** Format an instant (Date, ISO, RFC 2822, or SQL UTC timestamp) as `YYYY-MM-DD` in `Europe/Tallinn`. */
export function formatTallinnYmd(value: Date | string | null | undefined): string {
	return webFormatTallinnYmd(value) ?? "";
}

/** Read a field from `record.data` (when present) or top-level `record`. */
export function extractGalleryField(record: Record<string, unknown>, key: string): unknown {
	const data = record.data;
	if (data && typeof data === "object" && !Array.isArray(data) && Object.hasOwn(data, key)) {
		return (data as Record<string, unknown>)[key];
	}
	return record[key];
}

/** True when `key` is explicitly defined on `record.data` or top-level `record` (even if null/empty). */
export function hasGalleryField(record: Record<string, unknown>, key: string): boolean {
	const data = record.data;
	if (data && typeof data === "object" && !Array.isArray(data) && Object.hasOwn(data, key)) {
		return true;
	}
	return Object.hasOwn(record, key);
}

/** True when `image_url` is a non-empty, non-whitespace string. */
export function hasGalleryImage(value: unknown): boolean {
	return typeof value === "string" && value.trim().length > 0;
}

/**
 * Normalize a `gallery.doc` path for occupancy/self-comparison across optional trailing slashes
 * and percent-encoded `/podcast/<id>` variants.
 */
export function normalizeGalleryDocForCompare(doc: unknown): string | undefined {
	const parsed = parseGalleryDoc(doc);
	if (parsed) {
		return parsed.kind === "podcast"
			? `/podcast/${parsed.id}`
			: `/${parsed.year}/${parsed.month}/${parsed.day}/${parsed.slug}`;
	}
	if (typeof doc === "string") {
		const trimmed = doc.trim();
		const podcastId = normalizePodcastIdFromDoc(trimmed);
		if (podcastId && !podcastId.includes("/")) {
			return `/podcast/${podcastId}`;
		}
	}
	return undefined;
}

export function isPodcastGalleryDoc(doc: unknown): boolean {
	return parseGalleryDoc(doc)?.kind === "podcast";
}

function getContentField(item: DocContentItem, key: string): unknown {
	return extractGalleryField(item as unknown as Record<string, unknown>, key);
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
	const publishedAt = normalizeGalleryTimestamp(readDateField(item, "publishedAt", "published_at"));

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

/** Parse and sanitize `occupiedMonthDays` from `GET /_emdash/api/plugins/gallery-fields/docs`. */
export function parseDocsResponseOccupied(payload: unknown): OccupiedMonthDaysMap {
	if (!payload || typeof payload !== "object") return {};
	const rawMap = (payload as { occupiedMonthDays?: unknown }).occupiedMonthDays;
	if (!rawMap || typeof rawMap !== "object" || Array.isArray(rawMap)) return {};
	const out: OccupiedMonthDaysMap = {};
	for (const [monthDay, rawEntry] of Object.entries(rawMap as Record<string, unknown>)) {
		if (!MONTH_DAY_RE.test(monthDay) || !rawEntry || typeof rawEntry !== "object" || Array.isArray(rawEntry)) {
			continue;
		}
		const rec = rawEntry as Record<string, unknown>;
		if (typeof rec.doc !== "string" || rec.doc.trim().length === 0) continue;
		const count = typeof rec.count === "number" && Number.isFinite(rec.count) && rec.count >= 1 ? Math.floor(rec.count) : 1;
		out[monthDay] = {
			doc: rec.doc,
			title: typeof rec.title === "string" ? rec.title : rec.doc,
			count,
		};
	}
	return out;
}

export function parseDocsResponse(payload: unknown): {
	items: GalleryDocOption[];
	occupiedMonthDays: OccupiedMonthDaysMap;
} {
	return {
		items: parseDocsResponseItems(payload),
		occupiedMonthDays: parseDocsResponseOccupied(payload),
	};
}

/** Build an episode-ID -> timestamp map (`pub_date ?? created_at`) for podcast `MM-DD` resolution. */
export function buildPodcastPubDateMap(items: readonly DocContentItem[]): Map<string, Date | string> {
	const map = new Map<string, Date | string>();
	for (const item of items) {
		const legacyId = readNonEmptyString(getContentField(item, "legacy_id"));
		const entrySlug = readNonEmptyString(item.slug);
		const dataSlug = readNonEmptyString(getContentField(item, "slug"));
		const entryId = readNonEmptyString(item.id);
		const id = legacyId || entrySlug || dataSlug || entryId;
		if (!id || map.has(id)) continue;

		const rawPubDate = getContentField(item, "pub_date");
		const pubDate = rawPubDate instanceof Date || typeof rawPubDate === "string" ? rawPubDate : null;
		const createdAt = readDateField(item, "createdAt", "created_at");
		if (pubDate && formatTallinnYmd(pubDate)) {
			map.set(id, pubDate);
		} else if (createdAt && formatTallinnYmd(createdAt)) {
			map.set(id, createdAt);
		}
	}
	return map;
}

/** Resolve the `Europe/Tallinn` date & `MM-DD` slot for a gallery record (if `doc` resolves cleanly). */
export function resolveGalleryItemMonthDay(
	item: Record<string, unknown>,
	resolvePodcastPubDate: (episodeId: string) => Date | string | null | undefined,
): GalleryDocDateInfo | undefined {
	const doc = extractGalleryField(item, "doc");
	return resolveGalleryDocDateInfo(doc, resolvePodcastPubDate);
}

/** Collect `MM-DD` -> `{ doc, title, count }` for all active gallery entries carrying a non-empty `image_url`. */
export function collectOccupiedMonthDays(
	galleryItems: readonly DocContentItem[],
	resolvePodcastPubDate: (episodeId: string) => Date | string | null | undefined,
): OccupiedMonthDaysMap {
	const occupied: OccupiedMonthDaysMap = {};
	for (const item of galleryItems) {
		const record = item as unknown as Record<string, unknown>;
		if (!hasGalleryImage(extractGalleryField(record, "image_url"))) continue;
		const info = resolveGalleryItemMonthDay(record, resolvePodcastPubDate);
		if (!info) continue;
		const rawDoc = readNonEmptyString(extractGalleryField(record, "doc"));
		const doc = rawDoc || normalizeGalleryDocForCompare(info.parsed.kind === "podcast" ? `/podcast/${info.parsed.id}` : `/${info.parsed.year}/${info.parsed.month}/${info.parsed.day}/${info.parsed.slug}`) || "";
		const title =
			readNonEmptyString(extractGalleryField(record, "title")) ||
			readNonEmptyString(item.slug) ||
			readNonEmptyString(item.id) ||
			doc;
		const existing = occupied[info.monthDay];
		if (existing) {
			existing.count += 1;
		} else {
			occupied[info.monthDay] = { doc, title, count: 1 };
		}
	}
	return occupied;
}

/** Extract `MM-DD` for a `GalleryDocOption` using its Tallinn `date` or post `doc` path. */
export function getOptionMonthDay(option: GalleryDocOption): string | undefined {
	if (isValidYmd(option.date)) {
		return option.date.slice(5, 10);
	}
	const parsed = parseGalleryDoc(option.doc);
	if (parsed?.kind === "post") {
		const year = Number(parsed.year);
		const month = Number(parsed.month);
		const day = Number(parsed.day);
		if (isValidCalendarYmd(year, month, day)) {
			return `${parsed.month}-${parsed.day}`;
		}
	}
	return undefined;
}

/**
 * Return the `MM-DD` badge string when an option's `MM-DD` is occupied by another gallery entry
 * (or multiple entries), normalizing trailing slashes and URI-decoded `/podcast/<id>` variants.
 */
export function getOptionOccupiedMonthDay(
	option: GalleryDocOption,
	occupiedMonthDays: OccupiedMonthDaysMap,
	rawValue: string,
): string | undefined {
	const monthDay = getOptionMonthDay(option);
	if (!monthDay) return undefined;
	const occupied = occupiedMonthDays[monthDay];
	if (!occupied) return undefined;
	if (occupied.count > 1) return monthDay;
	const normalizedOccupied = normalizeGalleryDocForCompare(occupied.doc);
	const normalizedCurrent = normalizeGalleryDocForCompare(rawValue);
	if (!normalizedOccupied || normalizedOccupied !== normalizedCurrent) {
		return monthDay;
	}
	return undefined;
}

/** Paginate every non-trashed item (draft + published) in `collection` via `DocContentReader.list`. */
export async function listAllCollectionItems(
	content: DocContentReader,
	collection: "gallery" | "podcasts",
): Promise<DocContentItem[]> {
	const items: DocContentItem[] = [];
	const seenCursors = new Set<string>();
	let cursor: string | undefined;

	while (true) {
		const page = await content.list(collection, {
			limit: LIST_PAGE_LIMIT,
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

export interface GalleryMonthDayCollision {
	monthDay: string;
	conflict: DocContentItem;
}

export interface FindGalleryCollisionParams {
	candidate: Record<string, unknown>;
	selfId?: string;
	getExisting?: (id: string) => Promise<DocContentItem | null | undefined>;
	listAll: (collection: "gallery" | "podcasts") => Promise<DocContentItem[]>;
}

/**
 * Check whether saving/publishing/restoring `candidate` would place a second active gallery image
 * on the same `MM-DD` month-day across any year.
 */
export async function findGalleryMonthDayCollision({
	candidate,
	selfId,
	getExisting,
	listAll,
}: FindGalleryCollisionParams): Promise<GalleryMonthDayCollision | undefined> {
	const hasImageField = hasGalleryField(candidate, "image_url");
	const hasDocField = hasGalleryField(candidate, "doc");

	// Fast-path exits when the incoming payload itself explicitly clears/lacks image_url or doc.
	if (hasImageField && !hasGalleryImage(extractGalleryField(candidate, "image_url"))) {
		return undefined;
	}
	if (hasDocField) {
		const incomingDoc = extractGalleryField(candidate, "doc");
		const parsedIncoming = parseGalleryDoc(incomingDoc);
		if (!parsedIncoming) return undefined;
		if (parsedIncoming.kind === "post" && !resolveGalleryDocDateInfo(incomingDoc, () => undefined)) {
			return undefined;
		}
	}

	let existingRecord: Record<string, unknown> | undefined;
	if ((!hasImageField || !hasDocField) && selfId && getExisting) {
		const existing = await getExisting(selfId);
		if (existing && typeof existing === "object") {
			existingRecord = existing as unknown as Record<string, unknown>;
		}
	}

	const effectiveImageUrl = hasImageField
		? extractGalleryField(candidate, "image_url")
		: existingRecord
			? extractGalleryField(existingRecord, "image_url")
			: undefined;
	if (!hasGalleryImage(effectiveImageUrl)) {
		return undefined;
	}

	const effectiveDoc = hasDocField
		? extractGalleryField(candidate, "doc")
		: existingRecord
			? extractGalleryField(existingRecord, "doc")
			: undefined;
	const parsedCandidate = parseGalleryDoc(effectiveDoc);
	if (!parsedCandidate) {
		return undefined;
	}

	if (parsedCandidate.kind === "post" && !resolveGalleryDocDateInfo(effectiveDoc, () => undefined)) {
		return undefined;
	}

	if (parsedCandidate.kind === "podcast") {
		const [galleryItems, podcastItems] = await Promise.all([listAll("gallery"), listAll("podcasts")]);
		const podcastPubDates = buildPodcastPubDateMap(podcastItems);
		const candidateInfo = resolveGalleryDocDateInfo(effectiveDoc, (id) => podcastPubDates.get(id));
		if (!candidateInfo) return undefined;

		for (const item of galleryItems) {
			if (selfId && item.id === selfId) continue;
			const record = item as unknown as Record<string, unknown>;
			if (!hasGalleryImage(extractGalleryField(record, "image_url"))) continue;
			const itemInfo = resolveGalleryItemMonthDay(record, (id) => podcastPubDates.get(id));
			if (itemInfo && itemInfo.monthDay === candidateInfo.monthDay) {
				return { monthDay: candidateInfo.monthDay, conflict: item };
			}
		}
		return undefined;
	}

	// Post `doc`: fetch `gallery` first, and only fetch `podcasts` if an active gallery item has a `/podcast/` doc.
	const candidateInfo = resolveGalleryDocDateInfo(effectiveDoc, () => undefined);
	if (!candidateInfo) return undefined;

	const galleryItems = await listAll("gallery");
	const podcastBackedItems: DocContentItem[] = [];

	for (const item of galleryItems) {
		if (selfId && item.id === selfId) continue;
		const record = item as unknown as Record<string, unknown>;
		if (!hasGalleryImage(extractGalleryField(record, "image_url"))) continue;
		const itemDoc = extractGalleryField(record, "doc");
		if (isPodcastGalleryDoc(itemDoc)) {
			podcastBackedItems.push(item);
			continue;
		}
		const itemInfo = resolveGalleryDocDateInfo(itemDoc, () => undefined);
		if (itemInfo && itemInfo.monthDay === candidateInfo.monthDay) {
			return { monthDay: candidateInfo.monthDay, conflict: item };
		}
	}

	if (podcastBackedItems.length === 0) {
		return undefined;
	}

	const podcastItems = await listAll("podcasts");
	const podcastPubDates = buildPodcastPubDateMap(podcastItems);
	for (const item of podcastBackedItems) {
		const record = item as unknown as Record<string, unknown>;
		const itemInfo = resolveGalleryItemMonthDay(record, (id) => podcastPubDates.get(id));
		if (itemInfo && itemInfo.monthDay === candidateInfo.monthDay) {
			return { monthDay: candidateInfo.monthDay, conflict: item };
		}
	}

	return undefined;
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

function formatSelfGalleryLabel(candidate: Record<string, unknown>, selfId?: string): string {
	const rawTitle = extractGalleryField(candidate, "title");
	const title = typeof rawTitle === "string" ? cleanControlChars(rawTitle).replace(/\s+/g, " ").trim() : "";
	if (title) return `Gallery image ${JSON.stringify(truncateCodePoints(title, MAX_LABEL_LENGTH))}`;

	const rawId = selfId ?? candidate.id;
	const id = typeof rawId === "string" ? cleanControlChars(rawId).replace(/\s+/g, " ").trim() : "";
	if (id) return `Gallery image (id ${JSON.stringify(truncateCodePoints(id, MAX_LABEL_LENGTH))})`;

	return "This gallery image";
}

function formatConflictGalleryLabel(conflict: DocContentItem): string {
	const record = conflict as unknown as Record<string, unknown>;
	const rawTitle = extractGalleryField(record, "title");
	const title = typeof rawTitle === "string" ? cleanControlChars(rawTitle).replace(/\s+/g, " ").trim() : "";
	const rawId = typeof conflict.id === "string" ? cleanControlChars(conflict.id).replace(/\s+/g, " ").trim() : "";
	if (title && rawId) {
		return `${JSON.stringify(truncateCodePoints(title, MAX_CONFLICT_TITLE_LENGTH))} (id ${JSON.stringify(truncateCodePoints(rawId, MAX_CONFLICT_ID_LENGTH))})`;
	}
	if (title) return JSON.stringify(truncateCodePoints(title, MAX_CONFLICT_TITLE_LENGTH));
	if (rawId) return `(id ${JSON.stringify(truncateCodePoints(rawId, MAX_CONFLICT_ID_LENGTH))})`;
	return "another gallery entry";
}

/**
 * Format an EmDash-safe (`<= 500` code points, no control chars) rejection reason explaining an `MM-DD` collision.
 */
export function formatGalleryCollisionMessage(params: {
	action: "saved" | "published" | "restored";
	monthDay: string;
	candidate: Record<string, unknown>;
	selfId?: string;
	conflict: DocContentItem;
}): string {
	const selfLabel = formatSelfGalleryLabel(params.candidate, params.selfId);
	const conflictLabel = formatConflictGalleryLabel(params.conflict);
	return truncateCodePoints(
		`${selfLabel} cannot be ${params.action} for month-day ${params.monthDay} because gallery entry ${conflictLabel} already has an image for ${params.monthDay}. Clear or remove the existing image or choose a different Doc path.`,
		MAX_CONTENT_POLICY_REASON_LENGTH,
	);
}
