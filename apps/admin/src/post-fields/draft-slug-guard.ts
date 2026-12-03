/**
 * Server-side guard for `POST /_emdash/api/content/posts` and `PUT /_emdash/api/content/posts/:id` (GON-276).
 *
 * EmDash 1.6.0's `content:beforeSave` hook does not receive `slug`, and autosave (`PUT`) / explicit API writes bypass HTML5
 * form constraint validation. Running this check in `apps/admin/src/middleware.ts` (after EmDash's auth & runtime middleware,
 * before the route handlers) prevents drafts with invalid slugs from being saved while staying aligned with GON-271:
 * imported posts with a non-empty, non-whitespace `legacy_id` keep their URL from `legacy_id` and are never blocked.
 */
import { formatDraftSlugError, hasLegacyId, validateDraftPostSlug } from "./slug-rule.ts";

export const INVALID_POST_SLUG_CODE = "INVALID_POST_SLUG";

export interface PostContentGetResult {
	success: boolean;
	data?: {
		item?: {
			data?: Record<string, unknown>;
			legacy_id?: unknown;
		};
	};
}

export interface DraftSlugGuardContext {
	url: URL;
	request: Request;
	locals?: {
		user?: unknown;
		emdash?: {
			handleContentGet?: (
				collection: string,
				id: string,
				locale?: string,
				options?: { includeDrafts?: boolean },
			) => Promise<PostContentGetResult>;
		};
	};
}

const POSTS_COLLECTION_PATH = "/_emdash/api/content/posts";

function extractRawUpdateId(rawPathname: string): string | null {
	let decoded = rawPathname;
	for (let i = 0; i < 3; i++) {
		try {
			const next = decodeURIComponent(decoded);
			if (next === decoded) break;
			decoded = next;
		} catch {
			return null;
		}
	}
	const collapsed = decoded.replace(/\\/g, "/").replace(/\/{2,}/g, "/");
	const withLeading = collapsed.startsWith("/") ? collapsed : `/${collapsed}`;
	const urlSafe = withLeading.replace(/\?/g, "%3F").replace(/#/g, "%23");
	let resolved: string;
	try {
		resolved = new URL(urlSafe, "http://localhost").pathname;
	} catch {
		return null;
	}
	const trimmed = resolved.replace(/\/+$/, "");
	const lastSlash = trimmed.lastIndexOf("/");
	if (lastSlash < 0) return null;
	const segment = trimmed.slice(lastSlash + 1);
	if (!segment) return null;
	try {
		return decodeURIComponent(segment);
	} catch {
		return null;
	}
}

function classifyPostsWritePath(normalizedPath: string, rawPathname: string, method: string): { kind: "create" } | { kind: "update"; id: string } | null {
	const trimmed = normalizedPath.replace(/\/+$/, "");
	if (method === "POST" && trimmed === POSTS_COLLECTION_PATH) {
		return { kind: "create" };
	}
	if (method === "PUT" && trimmed.startsWith(`${POSTS_COLLECTION_PATH}/`)) {
		const rest = trimmed.slice(POSTS_COLLECTION_PATH.length + 1);
		// Only direct `/_emdash/api/content/posts/<id>` writes, not sub-routes like `/posts/<id>/publish`.
		if (!rest || rest.includes("/")) return null;
		const id = extractRawUpdateId(rawPathname);
		return id ? { kind: "update", id } : null;
	}
	return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
	return typeof value === "object" && value !== null && !Array.isArray(value);
}

function extractItemLegacyId(item: { data?: Record<string, unknown>; legacy_id?: unknown } | undefined): unknown {
	if (!item) return undefined;
	if (isRecord(item.data) && Object.hasOwn(item.data, "legacy_id")) {
		return item.data.legacy_id;
	}
	return item.legacy_id;
}

function invalidSlugResponse(slug: string): Response {
	return new Response(
		JSON.stringify({
			success: false,
			error: {
				code: INVALID_POST_SLUG_CODE,
				message: formatDraftSlugError(slug),
			},
		}),
		{
			status: 400,
			headers: {
				"Content-Type": "application/json; charset=utf-8",
				"Cache-Control": "no-store",
			},
		},
	);
}

/**
 * Inspect an authenticated post draft create/update request and return a 400 JSON response when the slug is invalid
 * for a non-legacy post, or `null` to let the request continue to EmDash.
 */
export async function guardPostDraftSlug(
	context: DraftSlugGuardContext,
	normalizedPathname: string,
): Promise<Response | null> {
	const method = context.request.method.toUpperCase();
	const target = classifyPostsWritePath(normalizedPathname, context.url.pathname, method);
	if (!target) return null;

	// Let EmDash's route handler enforce auth (401/403) before validating request payloads.
	if (!context.locals?.user) return null;

	let body: unknown;
	try {
		body = await context.request.clone().json();
	} catch {
		return null;
	}
	if (!isRecord(body)) return null;

	// Only validate non-empty string slugs; EmDash's own schema handles non-string types, and empty/omitted slugs are valid on draft saves.
	if (typeof body.slug !== "string" || body.slug.length === 0) return null;

	// Fast path: valid slugs never need a DB lookup.
	if (validateDraftPostSlug(body.slug, undefined) === null) return null;

	// Check legacy_id on the incoming `data` payload first (mirrors `getContentField` in plugin.ts).
	const data = isRecord(body.data) ? body.data : undefined;
	if (data && Object.hasOwn(data, "legacy_id")) {
		return hasLegacyId(data.legacy_id) ? null : invalidSlugResponse(body.slug);
	}

	if (target.kind === "create") {
		return invalidSlugResponse(body.slug);
	}

	// Partial PUT without `data.legacy_id`: check whether the existing entry is an imported post (GON-271).
	const getContent = context.locals.emdash?.handleContentGet;
	if (typeof getContent === "function") {
		const locale = context.url.searchParams.get("locale") || undefined;
		try {
			const existing = await getContent("posts", target.id, locale, { includeDrafts: true });
			if (!existing?.success) {
				// Entry not found or unreadable: let EmDash return its own 404/error.
				return null;
			}
			if (hasLegacyId(extractItemLegacyId(existing.data?.item))) {
				return null;
			}
		} catch {
			return null;
		}
	}

	return invalidSlugResponse(body.slug);
}
