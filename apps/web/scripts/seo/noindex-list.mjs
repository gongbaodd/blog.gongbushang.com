// GON-203 / GON-493: posts and series the editor marked "noindex" in the EmDash SEO panel must not be in the sitemap.
// Static assets are served without waking the Worker (run_worker_first: false), so this is decided at build time:
//   write-noindex.ts (pre-build, reads `_emdash_seo` read-only) -> apps/web/.astro/seo-noindex.json -> the @astrojs/sitemap `filter`.
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

export const NOINDEX_FILE = resolve(import.meta.dirname, "../../.astro/seo-noindex.json");

/**
 * Legacy ids (`YYYY/MM/DD/slug`) of noindex posts and `series:<slug>` entries for noindex series.
 * Warns (and returns an empty set) when the pre-build step did not run.
 */
export function readNoindexIds(file = NOINDEX_FILE) {
	if (!existsSync(file)) {
		console.warn(`[seo] ${file} is missing (scripts/seo/write-noindex.ts did not run): no post is excluded from the sitemap`);
		return new Set();
	}
	try {
		const data = JSON.parse(readFileSync(file, "utf8"));
		if (!Array.isArray(data.legacyIds)) throw new Error("no legacyIds array");
		const ids = new Set(data.legacyIds.filter((x) => typeof x === "string"));
		if (Array.isArray(data.seriesSlugs)) {
			for (const slug of data.seriesSlugs) {
				if (typeof slug === "string" && slug.length > 0) ids.add(`series:${slug}`);
			}
		}
		return ids;
	} catch (err) {
		console.warn(`[seo] ${file} is corrupt (${err instanceof Error ? err.message : err}): no post is excluded from the sitemap`);
		return new Set();
	}
}

function safeDecode(value) {
	try {
		return decodeURIComponent(value);
	} catch {
		return value;
	}
}

/**
 * True when `page` (absolute sitemap URL) is `/<legacyId>/` of a noindex post (GON-270; the old `/<category>/<legacyId>/`
 * form is a 301) or `/series/<slug>/` of a noindex series (GON-493).
 */
export function isNoindexedPage(page, ids) {
	let path;
	try {
		path = new URL(page).pathname;
	} catch {
		path = page;
	}
	const postMatch = /^\/(\d{4}\/\d{2}\/\d{2}\/[^/]+)\/?$/.exec(path);
	if (postMatch) {
		return ids.has(safeDecode(postMatch[1]));
	}
	const seriesMatch = /^\/series\/([^/]+)\/?$/.exec(path);
	if (seriesMatch) {
		return ids.has(`series:${safeDecode(seriesMatch[1])}`);
	}
	return false;
}
