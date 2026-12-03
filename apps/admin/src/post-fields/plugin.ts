/**
 * `post-fields` EmDash plugin (GON-269, GON-270, GON-271), two jobs for the `posts` collection:
 *
 * 1. A field widget that renders nothing (`post-fields:hidden`). EmDash 1.6.0 has no `hidden` option on a field, so the legacy and seed
 *    fields (`legacy_id`, `legacy_date`, `content`, `excerpt`) opt in with `widget: "post-fields:hidden"` and disappear from the editor
 *    without dropping their columns. The editor still carries their values in its form state and saves them back unchanged.
 *    Schema step: apps/web/scripts/schema/apply.mjs (fresh DBs), apps/web/scripts/schema/set-hidden-widgets.mjs (existing DBs).
 * 2. A `content:beforePublish` policy: for posts without a `legacy_id`, a slug that is not one valid path segment cannot be published
 *    (the slug is the last segment of its public URL; the web build throws on it). Imported posts carry a non-empty `legacy_id` and
 *    their URL is derived exclusively from `legacy_id` (ignoring the EmDash entry slug, which may contain capitals), so their slug is
 *    not checked (GON-271). The category check was intentionally removed in GON-270 and must not be re-introduced: the URL is
 *    /<YYYY>/<MM>/<DD>/<slug>/, so a post without a category still publishes and is only missing from the category listings.
 *    (`content:beforeSave` never sees the slug, so drafts can still be saved with a bad one.)
 */
import { fileURLToPath } from "node:url";
import { definePlugin, type ContentPolicyDecision, type PluginDescriptor } from "emdash";
import { POST_SLUG_RE, isValidPostSlug } from "../../../web/src/lib/post-id.ts";

export const POST_FIELDS_PLUGIN_ID = "post-fields";
export const HIDDEN_WIDGET_NAME = "hidden";
/** The value stored in `_emdash_fields.widget`. */
export const HIDDEN_WIDGET_ID = `${POST_FIELDS_PLUGIN_ID}:${HIDDEN_WIDGET_NAME}`;
const VERSION = "0.1.0";
const FIELD_WIDGETS = [{ name: HIDDEN_WIDGET_NAME, label: "Hidden", fieldTypes: ["string" as const, "text" as const, "portableText" as const] }];

/** EmDash's `inspectContentPolicyDecision` rejects reasons longer than 500 code points or containing control chars. */
const MAX_CONTENT_POLICY_REASON_LENGTH = 500;
const MAX_LABEL_LENGTH = 80;
const MAX_SLUG_DISPLAY_LENGTH = 80;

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

/** Matches `resolvePostId` in `apps/web/src/lib/post-id.ts`: missing, null, non-string, or whitespace-only is absent. */
function hasLegacyId(value: unknown): boolean {
	return typeof value === "string" && value.trim().length > 0;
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

function formatPostLabel(content: Record<string, unknown>): string {
	const rawTitle = getContentField(content, "title");
	const title = typeof rawTitle === "string" ? cleanControlChars(rawTitle).replace(/\s+/g, " ").trim() : "";
	if (title) return `Post ${JSON.stringify(truncateCodePoints(title, MAX_LABEL_LENGTH))}`;

	const rawId = content.id;
	const id = typeof rawId === "string" ? cleanControlChars(rawId).replace(/\s+/g, " ").trim() : "";
	if (id) return `Post (id ${JSON.stringify(truncateCodePoints(id, MAX_LABEL_LENGTH))})`;

	return "This post";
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

export function createPlugin() {
	return definePlugin({
		id: POST_FIELDS_PLUGIN_ID,
		version: VERSION,
		capabilities: ["hooks.content-policy:register"],
		hooks: {
			"content:beforePublish": async (event) => checkPostSlugForPublish(event),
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
