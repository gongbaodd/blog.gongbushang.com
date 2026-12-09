# Series Page SEO Options Plan

> Created: 2026-12-09
> Ticket: **GON-493**
> Status: **IN REVIEW**
> Scope: Enable configurable SEO and social-sharing metadata (title, description, OG/Twitter image, canonical, noindex) for `/series/<slug>/` pages (e.g. `https://growgen.xyz/series/gameplay-atlas/`) in EmDash Admin and `apps/web`.

## Goal

Make every `/series/<slug>/` page share cleanly on social platforms (X/Twitter, Discord, Slack, WeChat, LinkedIn, etc.) and search engines, with:

1. **Per-series SEO controls in EmDash Admin** — using EmDash's built-in SEO panel (`seo_title`, `seo_description`, `seo_image`, `seo_canonical`, `seo_no_index`), plus optional series `title`, `description`, and `cover` image.
2. **Smart automatic fallbacks** — even before a series has an explicit Admin entry, `/series/<slug>/` emits a human-readable title, a series-specific description, and an OG/Twitter image derived from its posts instead of the raw slug, generic site bio, and missing image.
3. **Visible series header** — render the series title and optional description above the post masonry grid.
4. **Sitemap inclusion with `noindex` support** — include public `/series/<slug>/` pages in `sitemap-0.xml` and exclude series marked `noindex` in the SEO panel.

## Architecture

### 1. EmDash Content Model: Companion `series` Collection (`ec_series`)

Keep the existing `series` **taxonomy** on `posts` unchanged. Add a companion `series` **collection** in `apps/web/scripts/schema/apply.mjs`:

- `slug: "series"`, `label: "Series"`, `labelSingular: "Series"`
- `supports: ["drafts", "seo"]`
- `urlPattern: "/series/{slug}"`
- Fields: `title` (`string`, required), `description` (`text`), `cover` (`image`, Cloudinary media provider)

Linking is by matching `entry.id` (slug) to the `series` taxonomy slug (`filter`). Unconfigured series continue to work with automatic fallbacks.

### 2. SEO Resolution & Fallback Chain

- `getAllSeriesMeta()` in `apps/web/src/lib/content.ts` fetches published `series` entries (gracefully returning an empty map if the collection/table does not exist yet) and attaches `_emdash_seo` rows via `loadSeoByContentId("series")`.
- `resolveSeriesSeo()` + `pickSeriesFallbackCover()` in `apps/web/src/lib/seo.ts`:
  - **Title**: SEO panel `seo_title` → `${SITE_TITLE} | ${seriesEntry.title ?? seriesTermLabel ?? slug}`
  - **Description**: SEO panel `seo_description` → `seriesEntry.description` → `${displayName} — ${posts.length} posts on GrowGen.`
  - **OG / Twitter Image**: SEO panel `seo_image` → `seriesEntry.cover.url` → cover of the first post in the series with a cover (ordered by `series_number` asc, else newest)
  - **Canonical / Robots**: SEO panel overrides with standard defaults (`${siteUrl}/series/${slug}/`, `noindex, nofollow` when ticked).

### 3. Template Wiring, Header UI & Sitemap

- `apps/web/src/components/BlogListPage.astro`: optional `seo`, `content`, `heading`, `intro` props (existing callers unchanged).
- `apps/web/src/lib/listing.ts` & `apps/web/src/pages/series/[filter].astro`: pass `seriesName`, resolved `seo`, `content`, `heading`, and `intro`.
- `apps/web/astro.config.mjs`: remove `!/\/series\//.test(page)` exclusion.
- `apps/web/scripts/seo/write-noindex.ts` & `noindex-list.mjs`: query `ec_series` joined with `_emdash_seo` (`42P01`-safe) and exclude `/series/<slug>/` for noindexed series.

### 4. Production Rollout (SEC-01, SEC-11)

After merging and applying `apps/web/scripts/schema/apply.sh` against production Admin:
1. Re-run `supabase/migrations/20261125020000_lockdown_public_rls.sql`.
2. Re-run `supabase/roles/growgen_ci_readonly.sql` and verify with `supabase/roles/check_ci_readonly.sql`.
