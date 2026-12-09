// GON-203 / GON-493 pre-build step: list the posts and series whose SEO panel says noindex (read-only), for the sitemap filter.
// Always (re)writes the file, so a stale list from an earlier build can never leak into this one.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { connect } from "../derive/db.ts";
import { resolvePostId } from "../../src/lib/post-id.ts";
import { NOINDEX_FILE } from "./noindex-list.mjs";

/** Postgres 42P01: the `_emdash_seo` or `ec_series` table does not exist yet, so nothing is noindex. */
const isMissingTable = (e: unknown) => (e as { code?: string } | null)?.code === "42P01";

async function queryReadOnly<T>(client: Awaited<ReturnType<typeof connect>>, fn: () => Promise<T>, fallback: T): Promise<T> {
	await client.query("begin read only");
	try {
		return await fn();
	} catch (err) {
		if (!isMissingTable(err)) throw err;
		return fallback;
	} finally {
		await client.query("rollback").catch(() => {});
	}
}

const client = await connect();
let legacyIds: string[] = [];
let seriesSlugs: string[] = [];
try {
	legacyIds = await queryReadOnly(
		client,
		async () => {
			const r = await client.query(`
				select p.legacy_id, p.slug, p.published_at
				from ec_posts p
				join _emdash_seo s on s.collection = 'posts' and s.content_id = p.id and s.seo_no_index = 1
				where p.status = 'published' and p.deleted_at is null and (p.legacy_id is not null or p.published_at is not null)
				order by p.legacy_id nulls last, p.published_at, p.id`);
			return r.rows
				.map((x: { legacy_id: string | null; slug: string; published_at: string | null }) =>
					resolvePostId({ legacyId: x.legacy_id, slug: x.slug, publishedAt: x.published_at }),
				)
				.filter((id): id is string => Boolean(id));
		},
		[],
	);

	seriesSlugs = await queryReadOnly(
		client,
		async () => {
			const r = await client.query(`
				select e.slug
				from ec_series e
				join _emdash_seo s on s.collection = 'series' and s.content_id = e.id and s.seo_no_index = 1
				where e.status = 'published' and e.deleted_at is null and e.slug is not null
				order by e.slug, e.id`);
			return r.rows
				.map((x: { slug: string | null }) => x.slug)
				.filter((slug): slug is string => Boolean(slug));
		},
		[],
	);
} finally {
	await client.end();
}
mkdirSync(dirname(NOINDEX_FILE), { recursive: true });
writeFileSync(NOINDEX_FILE, JSON.stringify({ legacyIds, seriesSlugs }, null, 2) + "\n");
console.log(`[seo] ${legacyIds.length} noindex post(s), ${seriesSlugs.length} noindex series excluded from the sitemap`);
