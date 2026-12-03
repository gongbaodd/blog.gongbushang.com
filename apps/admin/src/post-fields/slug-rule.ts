/**
 * Shared post-slug validation rules for the `post-fields` admin plugin and draft-save guard (GON-269, GON-271, GON-276).
 * Pure and environment-agnostic (no Node or DOM imports), reusing `POST_SLUG_RE` / `isValidPostSlug` from `apps/web/src/lib/post-id.ts`.
 */
import { POST_SLUG_RE, isValidPostSlug } from "../../../web/src/lib/post-id.ts";

export { POST_SLUG_RE, isValidPostSlug };

export const POST_SLUG_ALLOWED_CHARS_MESSAGE =
	"Slug must start with a lowercase letter or digit and use only lowercase letters (a-z), digits (0-9), and hyphens (-).";

/** Matches `resolvePostId` in `apps/web/src/lib/post-id.ts`: missing, null, non-string, or whitespace-only is absent. */
export function hasLegacyId(value: unknown): boolean {
	return typeof value === "string" && value.trim().length > 0;
}

/**
 * Validate a post slug while editing or saving a draft (GON-276).
 *
 * - Imported posts with a non-empty, non-whitespace `legacy_id` do not use their entry slug in their URL (GON-271),
 *   so their slug is never flagged or blocked.
 * - Empty or omitted slugs (`""`, `null`, `undefined`) are allowed in drafts (EmDash auto-generates a slug on create and
 *   leaves the stored slug untouched on update; `content:beforePublish` still requires a valid slug before publishing).
 * - Any non-empty slug (including whitespace-only strings) must satisfy `isValidPostSlug` (`POST_SLUG_RE`).
 */
export function validateDraftPostSlug(slug: unknown, legacyId: unknown): string | null {
	if (hasLegacyId(legacyId)) return null;
	if (slug === undefined || slug === null || slug === "") return null;
	if (isValidPostSlug(slug)) return null;
	return POST_SLUG_ALLOWED_CHARS_MESSAGE;
}

/** Format a server-side draft rejection message naming the offending slug and allowed characters. */
export function formatDraftSlugError(slug: string): string {
	const clean = Array.from(slug, (ch) => {
		const code = ch.codePointAt(0)!;
		return code < 0x20 || code === 0x7f ? " " : ch;
	}).join("");
	const chars = Array.from(clean);
	const display = chars.length <= 80 ? clean : `${chars.slice(0, 79).join("")}…`;
	return `Invalid slug ${JSON.stringify(display)}: ${POST_SLUG_ALLOWED_CHARS_MESSAGE}`;
}
