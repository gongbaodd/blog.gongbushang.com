/**
 * Server-side guard for `POST /_emdash/api/content/gallery/:id/restore` (GON-512).
 *
 * EmDash 1.6.0's `handleContentRestore` does not invoke `content:beforeSave` or `content:beforePublish`
 * hooks. Running this check in `apps/admin/src/middleware.ts` before the restore handler blocks
 * restoring a trashed gallery entry whose `image_url` is non-empty when its `MM-DD` month-day is
 * already occupied by another active (draft or published) gallery entry with an image.
 */
import {
	findGalleryMonthDayCollision,
	formatGalleryCollisionMessage,
	type DocContentItem,
} from "./docs.ts";

export const GALLERY_RESTORE_REJECTED_CODE = "SAVE_REJECTED";

const LIST_PAGE_LIMIT = 100;

export interface GalleryHandlerResult<T = unknown> {
	success: boolean;
	data?: T;
	error?: {
		code?: string;
		message?: string;
	};
}

export interface GalleryRestoreGuardContext {
	url: URL;
	request: Request;
	locals?: {
		user?: unknown;
		emdash?: {
			handleContentGetIncludingTrashed?: (
				collection: string,
				id: string,
			) => Promise<GalleryHandlerResult<{ item?: DocContentItem & { deletedAt?: unknown } }>>;
			handleContentList?: (
				collection: string,
				params: { cursor?: string; limit?: number },
			) => Promise<GalleryHandlerResult<{ items?: DocContentItem[]; nextCursor?: string }>>;
		};
	};
}

function decodeSegment(segment: string): string | null {
	let decoded = segment;
	for (let i = 0; i < 3; i++) {
		try {
			const next = decodeURIComponent(decoded);
			if (next === decoded) break;
			decoded = next;
		} catch {
			return null;
		}
	}
	return decoded;
}

/**
 * Extract `:id` from raw `POST /_emdash/api/content/gallery/:id/restore` pathnames without decoding
 * `%2F` before segment splitting, matching Astro's `[collection]/[id]/restore` param extraction.
 */
function extractRestoreId(rawPathname: string): string | null {
	const collapsed = rawPathname.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
	const withLeading = collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
	const urlSafe = withLeading.replace(/\?/g, "%3F").replace(/#/g, "%23");
	let resolved: string;
	try {
		resolved = new URL(urlSafe, "http://localhost").pathname;
	} catch {
		return null;
	}
	const trimmed = resolved.replace(/\/+$/, "");
	const parts = trimmed.split("/").slice(1);
	if (parts.length !== 6) return null;

	const [s0, s1, s2, s3, rawId, s5] = parts;
	if (
		decodeSegment(s0!)?.toLowerCase() !== "_emdash" ||
		decodeSegment(s1!)?.toLowerCase() !== "api" ||
		decodeSegment(s2!)?.toLowerCase() !== "content" ||
		decodeSegment(s3!)?.toLowerCase() !== "gallery" ||
		decodeSegment(s5!)?.toLowerCase() !== "restore"
	) {
		return null;
	}

	if (!rawId) return null;
	try {
		const id = decodeURIComponent(rawId);
		return id.length > 0 ? id : null;
	} catch {
		return null;
	}
}

async function listAllViaHandleContentList(
	handleContentList: NonNullable<NonNullable<GalleryRestoreGuardContext["locals"]>["emdash"]>["handleContentList"],
	collection: "gallery" | "podcasts",
): Promise<DocContentItem[]> {
	if (typeof handleContentList !== "function") return [];
	const items: DocContentItem[] = [];
	const seenCursors = new Set<string>();
	let cursor: string | undefined;

	while (true) {
		const res = await handleContentList(collection, {
			limit: LIST_PAGE_LIMIT,
			...(cursor ? { cursor } : {}),
		});
		if (!res?.success) {
			break;
		}
		const pageItems = res.data?.items;
		if (Array.isArray(pageItems)) {
			items.push(...pageItems);
		}
		const nextCursor = res.data?.nextCursor;
		if (!nextCursor || seenCursors.has(nextCursor)) {
			break;
		}
		seenCursors.add(nextCursor);
		cursor = nextCursor;
	}

	return items;
}

function restoreRejectedResponse(message: string): Response {
	return new Response(
		JSON.stringify({
			success: false,
			error: {
				code: GALLERY_RESTORE_REJECTED_CODE,
				message,
			},
		}),
		{
			status: 422,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "no-store",
			},
		},
	);
}

/**
 * Inspect an authenticated `POST /_emdash/api/content/gallery/:id/restore` request and return a
 * 422 JSON `SAVE_REJECTED` response when restoring the entry would create a second active image on
 * the same `MM-DD` month-day, or `null` to let the request continue to EmDash.
 */
export async function guardGalleryRestore(
	context: GalleryRestoreGuardContext,
	_normalizedPathname?: string,
): Promise<Response | null> {
	if (context.request.method.toUpperCase() !== "POST") return null;

	const id = extractRestoreId(context.url.pathname);
	if (!id) return null;

	// Let EmDash enforce authentication (401/403) before touching content records.
	if (!context.locals?.user) return null;

	const getIncludingTrashed = context.locals.emdash?.handleContentGetIncludingTrashed;
	const handleList = context.locals.emdash?.handleContentList;
	if (typeof getIncludingTrashed !== "function" || typeof handleList !== "function") {
		return null;
	}

	let existing: GalleryHandlerResult<{ item?: DocContentItem & { deletedAt?: unknown } }>;
	try {
		existing = await getIncludingTrashed("gallery", id);
	} catch {
		return null;
	}

	if (!existing?.success || !existing.data?.item) {
		// Missing or unreadable item: pass through so EmDash returns its own 404/error.
		return null;
	}

	const item = existing.data.item;
	// Not trashed: let EmDash's restore handler return its canonical 404 NOT_FOUND.
	if (Object.hasOwn(item, "deletedAt") && item.deletedAt === null) {
		return null;
	}

	const candidate = item as unknown as Record<string, unknown>;
	const selfId = typeof item.id === "string" && item.id.trim().length > 0 ? item.id : id;

	const collision = await findGalleryMonthDayCollision({
		candidate,
		selfId,
		listAll: (collection) => listAllViaHandleContentList(handleList, collection),
	});
	if (!collision) return null;

	return restoreRejectedResponse(
		formatGalleryCollisionMessage({
			action: "restored",
			monthDay: collision.monthDay,
			candidate,
			selfId,
			conflict: collision.conflict,
		}),
	);
}
