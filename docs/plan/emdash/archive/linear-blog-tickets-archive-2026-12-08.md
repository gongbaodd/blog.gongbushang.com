# Linear Tickets Archive — Blog (`P-GON-6`)

- **Archived on:** 2026-12-08
- **Team:** `GON` (Gongbaodd)
- **Scope:** Project `Blog` (`P-GON-6`) — all **Done** (129, including `GON-228` uncategorized Blog repo ticket) and **Canceled** (8) tickets (**137 total**).

## Summary Index

| ID | Status | Milestone | Labels | Completed / Canceled | Title |
| --- | --- | --- | --- | --- | --- |
| GON-139 | Done | E0: Foundation and spikes | Improvement | 2026-11-25 | [S0-1] Agent definitions, rules, knowledge base, and apps/* workspace |
| GON-140 | Done | E0: Foundation and spikes | Feature | 2026-11-25 | [S0-2] Scaffold apps/web on Postgres via Hyperdrive with local Supabase |
| GON-141 | Done | E0: Foundation and spikes | Improvement | 2026-11-25 | [S0-3] Spike: prerender reads EmDash at build time via workerd + Hyperdrive |
| GON-142 | Done | E0: Foundation and spikes | Improvement | 2026-11-25 | [S0-4] Spike: Markdown rendering via createMarkdownProcessor() |
| GON-143 | Done | E0: Foundation and spikes | Feature | 2026-11-25 | [S0-5] Spike: Cloudinary media provider and remove R2/IMAGES bindings |
| GON-144 | Done | E0: Foundation and spikes | Feature | 2026-11-25 | [S0-6] Spike: afterPublish plugin sending GitHub repository_dispatch |
| GON-145 | Done | E0: Foundation and spikes | Improvement | 2026-11-25 | [S0-7] agy model calibration for Gemini reviews |
| GON-146 | Done | E0: Foundation and spikes | Improvement | 2026-11-25 | [S0-8] Gemini plan review (neon-xhigh) and v3 dispositions |
| GON-147 | Done | E0: Foundation and spikes | Bug | 2026-11-25 | [FIX-1] Resolve Gemini S0-7 findings (prerender guard, static 404, tsconfig, routing) |
| GON-148 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-1] Local Supabase stack (pnpm db:start/stop/reset) |
| GON-149 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-2] Create growgen-testing and growgen-production Supabase projects |
| GON-150 | Done | E1: Environments and infrastructure | Improvement, claude-opus-5.5 | 2026-11-26 | [INF-3] Hyperdrive per env, wrangler envs, secrets, noindex, and initial deploys |
| GON-151 | Done | E5: Quality, soak, cutover | Improvement, claude-opus-5.5 | 2026-11-26 | [INF-4] Verify web-deploy and web-guards run green from master |
| GON-152 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-5] Environment content sync (pnpm content:pull) |
| GON-153 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-6] Free-tier guards, keep-alive, and nightly encrypted pg_dump backups |
| GON-154 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-7] Local admin launcher and Cloudflare Worker /_emdash/* lockdown |
| GON-155 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-8] Publish rebuild dispatch targets the right environment |
| GON-156 | Done | E1: Environments and infrastructure | Feature | 2026-11-25 | [INF-9] Dockerized Node admin app (apps/admin) |
| GON-157 | Done | E2: CMS model and media | Feature | 2026-11-25 | [CMS-1] Reproducible EmDash content schema model script |
| GON-158 | Done | E2: CMS model and media | Feature | 2026-11-25 | [CMS-2] Wire Cloudinary media provider (API secrets, video/raw types) |
| GON-159 | Canceled | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [CMS-3] Enroll an owner passkey on admin.growgen.xyz |
| GON-160 | Done | E2: CMS model and media | Improvement | 2026-11-25 | [CMS-4] Generate EmDash types in build and typed content helpers |
| GON-161 | Done | E3: Content migration | Improvement | 2026-11-25 | [MIG-0] Legacy URL snapshot (4,945 paths) and content audit |
| GON-162 | Done | E3: Content migration | Improvement | 2026-11-25 | [MIG-2] Rehost external images to Cloudinary and build rewrite map |
| GON-163 | Done | E3: Content migration | Improvement | 2026-11-25 | [MIG-1] Idempotent import script for 994 legacy posts (local + testing) |
| GON-164 | Done | E3: Content migration | Improvement | 2026-11-25 | [MIG-3] Import gallery & podcasts into EmDash and update fetch-podcast |
| GON-165 | Done | E3: Content migration | Improvement | 2026-11-25 | [MIG-4] Deterministic DOM parity diff across all posts + Gemini triage |
| GON-166 | Done | E5: Quality, soak, cutover | Improvement, claude-opus-5.5 | 2026-11-27 | [MIG-5] Freeze legacy authoring: disable sync-content.yml and run the final catch-up |
| GON-167 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-1] Port site shell (Global, Mantine provider, header/footer, Tailwind) |
| GON-168 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-2] Port post page with D5 Markdown renderer and identical URLs |
| GON-169 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-3] Port listing pages and paginated NDJSON/JSON APIs |
| GON-170 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-4] Port home page (particle hero, carousels, masonry, bento, WebGL/Rapier) |
| GON-171 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-5] Port podcast, gallery, resume + PDFs, and static pages |
| GON-172 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-6] Port search, related posts, world map, heatmap, /umap, treemap, and PV |
| GON-173 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-7] Port Mixpanel consent, AdSense, newsletter/follow, RSS, and sitemap |
| GON-174 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-8] Build-time post derivation pipelines with Supabase derived.* cache |
| GON-175 | Done | E4: Port features into apps/web | Feature | 2026-11-25 | [PORT-8b] Workers AI embeddings, apps/colorize Worker, and SVG trace removal |
| GON-176 | Done | E4: Port features into apps/web | Improvement | 2026-11-25 | [DATA-1] Build guard and generated data relocation path |
| GON-177 | Done | E4: Port features into apps/web | Improvement | 2026-11-25 | [PORT-9] Target Vitest, Playwright e2e, hydration checks, and oxlint/oxfmt at apps/web |
| GON-178 | Done | E5: Quality, soak, cutover | Improvement | 2026-11-25 | [QA-1] URL-parity test in CI against legacy-urls.txt |
| GON-179 | Done | E5: Quality, soak, cutover | Improvement, claude-opus-5.5 | 2026-11-27 | [QA-2] Pre-soak gate: e2e, publish → rebuild, and Worker CPU on next.growgen.xyz |
| GON-180 | Done | E5: Quality, soak, cutover | Improvement | 2026-11-25 | [QA-3] Lighthouse and Core Web Vitals parity check |
| GON-181 | Done | E5: Quality, soak, cutover | Improvement | 2026-11-25 | [QA-4] Security review: secrets, admin exposure, DB roles/RLS, and backups |
| GON-182 | Done | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [SOAK-1] Three-day production soak on next.growgen.xyz (11/27–11/29) |
| GON-183 | Done | E5: Quality, soak, cutover | Improvement, claude-opus-5.5 | 2026-11-27 | [CUT-1] Prepare the growgen.xyz cutover: config PR, preflight, next.growgen.xyz retirement, runbook |
| GON-184 | Done | E5: Quality, soak, cutover | Improvement, claude-opus-5.5 | 2026-11-27 | [CUT-2] Retire the legacy src/ site, its packages, the content submodule and legacy workflows |
| GON-185 | Done | E5: Quality, soak, cutover | Improvement, claude-sonnet-5.5 | 2026-11-27 | [CUT-3] Drop legacy sections from CLAUDE.md, AGENTS.md and skills; final retrospective |
| GON-186 | Done | Icebox | Feature, agy-hydrogen-4 | 2026-11-27 | [BL-PT] Evaluate EmDash Portable Text for post bodies |
| GON-190 | Done | Icebox | Improvement | 2026-11-26 | [BL-TRIM] Drop unused EmDash admin locale chunks (~9 MB) |
| GON-191 | Done |  |  | 2026-11-25 | [MIG-6] Content catch-up tool: merge new legacy posts from master into EmDash |
| GON-192 | Done | E3: Content migration | Improvement, claude-opus-5.5 | 2026-11-26 | [MIG-7] Migrate new content updates from master branch into EmDash |
| GON-193 | Done | E5: Quality, soak, cutover | Bug | 2026-11-26 | [SEC-01] Lock down Supabase public.* RLS and disable PostgREST Data API |
| GON-194 | Done | E5: Quality, soak, cutover | Bug | 2026-11-26 | [SEC-02] Add root .dockerignore and remove build-time DATABASE_URL baking in apps/admin |
| GON-195 | Done | E5: Quality, soak, cutover | Bug | 2026-11-25 | [SEC-03] Scope DATABASE_POOLER_URL to step-level env in web-ci.yml and web-deploy.yml |
| GON-196 | Done | E5: Quality, soak, cutover | Bug | 2026-11-25 | [SEC-04] Make deployed Worker static-only and harden lockdown/setup path normalization |
| GON-197 | Done | E5: Quality, soak, cutover | Bug | 2026-11-25 | [SEC-05] Fix shell injection in legacy sync-content.yml |
| GON-198 | Done | E5: Quality, soak, cutover | Improvement | 2026-11-26 | [SEC-06..15] Pre-cutover security hardening (admin, Access JWT, TLS CA, backups, CI) |
| GON-199 | Done | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [OWNER] Cutover tracker: next.growgen.xyz → growgen.xyz |
| GON-200 | Done |  |  | 2026-11-26 | [PORT-10] Fix content regressions found by the MIG-4 parity diff |
| GON-201 | Done |  | Feature | 2026-11-26 | Add external SaaS dashboards section to admin site |
| GON-202 | Done | E1: Environments and infrastructure | Improvement | 2026-11-25 | [INF-10] Collapse environments to local + production (promote current testing env) |
| GON-203 | Done |  | Improvement | 2026-11-26 | Wire EmDash per-entry SEO panel overrides and article metadata in apps/web |
| GON-204 | Done | E3: Content migration | claude-opus-5.5 | 2026-11-26 | [DATA-2] Apply MIG-3 gallery/podcasts and the embedding backfill to production |
| GON-205 | Canceled |  |  | 2026-11-26 | [LEGACY-1] Fix the analytics opt-out race on live growgen.xyz (master) |
| GON-206 | Done |  |  | 2026-11-26 | [CHORE-1] Prune stale agent worktrees and branches |
| GON-208 | Done | E1: Environments and infrastructure | Improvement | 2026-11-26 | [INF-10b] Delete the old Supabase production project and rename testing to production |
| GON-209 | Done | E1: Environments and infrastructure | Improvement | 2026-11-26 | [OWNER-1] DB least-privilege roles, target fingerprint & push feat/emdash |
| GON-210 | Done | E1: Environments and infrastructure | Improvement, human | 2026-11-26 | [OWNER-2] Seed production data (DATA-2) & switch next.growgen.xyz to growgen-web Worker |
| GON-211 | Done | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [OWNER-3] Verify nightly backup-production & run .tar.age decrypt/restore drill |
| GON-212 | Done | E2: CMS model and media | Improvement, human | 2026-11-26 | [OWNER-4] Docker admin, Cloudflare Access, passkeys & MIG-7 production catch-up |
| GON-213 | Canceled | E5: Quality, soak, cutover | Improvement, human | 2026-11-26 | [OWNER-5] Pre-soak analytics/ads vars, legacy freeze & 2-week soak on next.growgen.xyz |
| GON-214 | Done | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [OWNER-6] Go live: switch growgen.xyz to growgen-web (CUT-1) |
| GON-215 | Done | E5: Quality, soak, cutover | Improvement, human | 2026-11-27 | [OWNER-7] Delete the legacy growgen and growgen-web-testing Workers, archive the content repo (CUT-2) |
| GON-216 | Done | E1: Environments and infrastructure | Feature | 2026-11-26 | Add GITHUB_DISPATCH_TOKEN expiration reminder to admin service dashboards |
| GON-217 | Done |  | human | 2026-11-26 | [OWNER-5a] Pause legacy growgen auto-build, then merge feat/emdash → master |
| GON-218 | Done |  |  | 2026-11-26 | [OWNER-4a] Sign in to production admin on localhost, add backup passkey, issue temporary import API token |
| GON-219 | Done | E5: Quality, soak, cutover | Bug, claude-opus-5.5 | 2026-11-27 | [CI-1] Decide whether PR CI should depend on live production data |
| GON-220 | Canceled |  | Improvement, claude-opus-5.5 | 2026-11-26 | [INF-11] Move next.growgen.xyz from the growgen-web-testing Worker to the production growgen-web Worker |
| GON-221 | Done |  | Improvement, claude-opus-5.5 | 2026-11-26 | [SEC-16] Research: keep secrets out of agent transcripts (no plaintext .env reads) |
| GON-222 | Done |  | Bug, human | 2026-11-26 | [SEC-17] Disable the unused "Dev Admin" (@emdash.local) user in production |
| GON-223 | Done |  | claude-opus-5.5 | 2026-11-26 | [CHORE-2] Docker: postgres:17 containers stuck in "Created" / `docker run` hangs on the Mac |
| GON-224 | Done | E5: Quality, soak, cutover | Bug, claude-opus-5.5 | 2026-11-26 | Post page: blog card in left sidebar renders incorrectly |
| GON-225 | Done | E5: Quality, soak, cutover | Bug, claude-opus-5.5 | 2026-11-26 | Post page: hide the h1 in the markdown body so every post has the same layout |
| GON-226 | Done | E5: Quality, soak, cutover | Feature, claude-sonnet-5.5 | 2026-11-27 | Store social media links in EmDash and render them in the footer |
| GON-227 | Done | E5: Quality, soak, cutover | claude-sonnet-5.5, Bug | 2026-11-27 | Port the original 404 page to apps/web (currently a bare placeholder) |
| GON-228 | Done |  | claude-opus-5.5, Feature | 2026-11-27 | [INF-11] Add Claude Code GitHub Actions (@claude mentions and PR review) |
| GON-230 | Done |  | human, Improvement | 2026-11-26 | [OWNER] Decide how admin.growgen.xyz reaches the Altare container (no HTTPS by name on Altare) |
| GON-231 | Done | E5: Quality, soak, cutover | claude-opus-5.5, Improvement | 2026-11-26 | [CHORE-2] Retire feat/emdash and prune merged branches and worktrees |
| GON-232 | Done |  | human, Improvement | 2026-11-26 | [OWNER] Move branch protection from feat/emdash to master |
| GON-233 | Canceled | E5: Quality, soak, cutover | claude-opus-5.5, Feature | 2026-11-27 | [CMS-3a] Land the one-time sign-in link for enrolling a passkey on admin.growgen.xyz |
| GON-234 | Done |  | human, Improvement | 2026-11-26 | [INF-4 owner] Fix web-guards secrets and test a real admin publish |
| GON-235 | Done |  | human, Improvement | 2026-11-27 | [INF-4 owner] Test that an admin publish rebuilds next.growgen.xyz |
| GON-236 | Done |  | human, Improvement | 2026-11-27 | [OWNER] Remove legacy GitHub environments and secrets |
| GON-237 | Canceled |  | Improvement | 2026-11-28 | [SEC-16] Push encrypted .env upstream and configure CI to use dotenvx |
| GON-238 | Done |  | agy-neon-4, Improvement | 2026-11-27 | [CUT-1 review] Review the GON-183 cutover PR and runbook |
| GON-239 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [QA-2] GoatCounter script loads on the pre-live production site (next.growgen.xyz) |
| GON-240 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [QA-2] /tag/c%23/ and /api/tag/c%23/0.ndjson return 404 on the Worker |
| GON-241 | Done |  | claude-sonnet-5.5, Improvement | 2026-11-27 | [SEARCH-1] Improve minisearch: Chinese tokenizer, prefix/fuzzy match, cached index |
| GON-243 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [CI-3] Build and deploy apps/web when web code lands on master |
| GON-244 | Canceled |  | claude-opus-5.5, Improvement | 2026-11-27 | [INF-12] Redeploy the Altare admin automatically when a new image is published |
| GON-245 | Canceled |  | human, Improvement | 2026-11-27 | [INF-12 owner] Create an Altare team API token for admin redeploys |
| GON-246 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CI-4] Guard against required checks that never report on a PR |
| GON-247 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [ADMIN] Content preview in apps/admin does not work |
| GON-248 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CHORE-3] Add a cleanup subagent that removes local worktrees and branches after a job is done |
| GON-249 | Done |  | claude-opus-5.5, Feature | 2026-11-27 | [ADM] Markdown field widget for body_md (CodeMirror 6 spike) |
| GON-250 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [ADMIN] Add draft preview route to apps/admin (fix for GON-247) |
| GON-251 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [QA-3] apps/web build times out: getSocialLinks queries the DB on every prerendered page |
| GON-252 | Done |  | Feature, agy-neon-4 | 2026-11-28 | [ADM] Admin: support Google OAuth sign-in |
| GON-253 | Done |  | human, Feature | 2026-11-28 | [ADM-a] Owner: create the Google OAuth client for the admin and set its secrets |
| GON-254 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CUT-2a] Delete the legacy src/ site, its root config, e2e suite and legacy workflows |
| GON-255 | Done |  | claude-sonnet-5.5, Improvement | 2026-11-27 | [CUT-2b] Delete legacy-only packages/* and stray leftover folders |
| GON-256 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CUT-2c] Reorganize the folder structure around apps/ (move or merge surviving packages) |
| GON-258 | Done |  | claude-sonnet-5.5, Improvement | 2026-11-27 | [CUT-2a review] Review PR #226 (delete legacy src/ site) |
| GON-259 | Done |  | claude-sonnet-5.5, Improvement | 2026-11-27 | [CUT-2d] Delete or re-point apps/web scripts that read the removed src/content |
| GON-261 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CUT-2b review] Review PR #227 (delete legacy-only packages) |
| GON-262 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [CUT-2d review] Review PR #228 (drop scripts reading src/content) |
| GON-263 | Done |  | claude-opus-5.5, Improvement | 2026-11-27 | [DATA-3] Re-key production post embeddings to Workers AI after the local provider was retired |
| GON-264 | Done |  | claude-sonnet-5.5, Improvement | 2026-11-27 | [CHORE-4] Clean redundant local files left after CUT-2 (ignored build output, legacy caches, stale worktrees) |
| GON-265 | Done |  | Feature, human | 2026-11-27 | [ADM] Admin: add button to sync latest Spotify podcast episodes from RSS |
| GON-266 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [DATA-4] web-deploy cannot embed new posts or episodes (no Workers AI credentials) |
| GON-267 | Done |  | claude-opus-5.5, Bug | 2026-11-27 | [DATA-5] web-deploy does not build the UMAP binary, so /umap never updates for new posts |
| GON-268 | Done | deslopify | claude-opus-5.5, Bug | 2026-11-28 | Derive does not extract bgColor/titleColor for posts and podcasts |
| GON-269 | Done | deslopify | claude-opus-5.5, Bug | 2026-11-28 | Post editor: one slug input; URL date from first publish date; drop unused legacy_id, legacy_date, content and excerpt |
| GON-270 | Done | deslopify | Improvement, agy-neon-4 | 2026-11-28 | Retire /<category>/<date>/<slug>/ post URLs in favor of /<date>/<slug>/ and fix admin preview/view URLs |
| GON-271 | Done | deslopify | Bug, agy-neon-4 | 2026-12-03 | Publish hook rejects imported posts whose entry slug has capitals, although their URL ignores the slug |
| GON-272 | Done | deslopify | claude-opus-5.5, Improvement | 2026-11-28 | [CHORE-5] Make agy the default agent in the Linear rules (Claude cancelled from December) |
| GON-273 | Done | deslopify | Feature, claude-opus-5.5 | 2026-11-28 | [ADM] Admin shows whether it runs the latest admin image |
| GON-274 | Done | deslopify | claude-opus-5.5, Bug | 2026-11-28 | Admin exits on a temporary DNS failure at startup instead of retrying the database check |
| GON-275 | Done | deslopify | agy-hydrogen-4, Improvement | 2026-11-28 | [ADM-r] Security review of Google sign-in for the admin (GON-252, PR #245) |
| GON-276 | Done | deslopify | agy-neon-4, Bug | 2026-12-03 | Post editor: slug field accepts any characters; the error only appears on publish |
| GON-277 | Done | deslopify | agy-neon-4, Bug | 2026-12-03 | Gallery editor: show only Title, Image URL and Doc path; hide the legacy fields |
| GON-278 | Done | deslopify | agy-neon-4, Improvement | 2026-12-04 | Gallery editor: pick Doc path from a searchable list of posts and podcasts |
| GON-279 | Done | deslopify | agy-neon-4, Bug | 2026-11-28 | [ADMIN] Draft preview always returns 403: apps/admin has no live.config.ts, so getEmDashEntry fails |
| GON-280 | Done | deslopify | agy-neon-4, Bug | 2026-12-03 | [ADMIN] Duplicating an imported post copies hidden legacy_id/legacy_date and breaks web deploy on publish |
| GON-281 | Done |  | agy-neon-4, Bug | 2026-12-03 | Homepage Latest Posts carousel wraps onto a second row once post count reaches 1000 |
| GON-297 | Done |  | agy-neon-4, Improvement | 2026-12-07 | Migrate admin hosting from Altare to Render.com (custom domain, no tunnel) |
| GON-298 | Done |  | human, Improvement | 2026-12-07 | Switch Render admin to custom domain admin.growgen.xyz and remove Cloudflare Tunnel |

## Done Tickets (129)

### GON-139 — [S0-1] Agent definitions, rules, knowledge base, and apps/* workspace
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-139/s0-1-agent-definitions-rules-knowledge-base-and-apps-workspace

Create agent definitions, migration rules, knowledge base, and the `apps/*` pnpm workspace.

>>> Agent notes

* Agent: Lead (Opus 5.5)
* Sprint: S0
* Commit: `4cebc46`

>>>

---

### GON-140 — [S0-2] Scaffold apps/web on Postgres via Hyperdrive with local Supabase
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-140/s0-2-scaffold-appsweb-on-postgres-via-hyperdrive-with-local-supabase

Scaffold `apps/web` with `pnpm create emdash@latest web --template cloudflare:starter` on Postgres via Hyperdrive with local Supabase (`127.0.0.1:54322`).

Bundle verified at 20.9 MiB uncompressed (33% of 64 MiB Workers Free limit). Template deviations tracked in `apps/web/TEMPLATE_DIFF.md`.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S0 · Decision: D1, D4
* Commit: `8a94415`

>>>

---

### GON-141 — [S0-3] Spike: prerender reads EmDash at build time via workerd + Hyperdrive
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-141/s0-3-spike-prerender-reads-emdash-at-build-time-via-workerd-hyperdrive

Spike proving prerendered pages read EmDash at build time through the workerd + Hyperdrive local-string path (D2). Built 3 posts, grepped `dist/`, confirmed no drafts leak, and confirmed the Worker still binds `HYPERDRIVE`.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S0 · Decision: D2
* Commit: `a0a048d`

>>>

---

### GON-142 — [S0-4] Spike: Markdown rendering via createMarkdownProcessor()
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-142/s0-4-spike-markdown-rendering-via-createmarkdownprocessor

Spike proving a `text` body rendered with `createMarkdownProcessor()` from `@astrojs/markdown-remark` supports KaTeX, Shiki + PlantUML, Mermaid, attributes, and Cloudinary transforms while returning headings for TOC/H1 extraction (D5).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S0 · Decision: D5
* Commit: `1696f27`

>>>

---

### GON-143 — [S0-5] Spike: Cloudinary media provider and remove R2/IMAGES bindings
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-143/s0-5-spike-cloudinary-media-provider-and-remove-r2images-bindings

Spike integrating Cloudinary via an EmDash media provider (`emdash({ mediaProviders: [...] })`) in `apps/web/src/lib/cloudinary-media/` and removing R2 `MEDIA` and `IMAGES` bindings (D6).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S0 · Decision: D6
* Commit: `d6178c0`

>>>

---

### GON-144 — [S0-6] Spike: afterPublish plugin sending GitHub repository_dispatch
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-144/s0-6-spike-afterpublish-plugin-sending-github-repository-dispatch

Spike implementing a native `content:afterPublish` plugin in `apps/web/src/plugins/rebuild-on-publish/` that sends GitHub `repository_dispatch` on publish (and skips drafts), verified against a dummy endpoint (D9).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S0 · Decision: D9
* Commit: `c51752d`

>>>

---

### GON-145 — [S0-7] agy model calibration for Gemini reviews
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-145/s0-7-agy-model-calibration-for-gemini-reviews

Calibrate Gemini agy review models on commit `8a94415`. Selected `gemini-4-hydrogen-high` for routine PR reviews, `gemini-4-neon-xhigh` for plan/security/cutover, `gemini-4-argon-high` for risky second opinions, `gemini-3.8-flash-medium` for bulk triage, and dropped `carbon-high` due to timeouts.

>>> Agent notes

* Agent: Reviewer-Gemini, Lead
* Sprint: S0
* Commit: `832303f` · Outputs in `docs/plan/emdash/reports/S0-7/`

>>>

---

### GON-146 — [S0-8] Gemini plan review (neon-xhigh) and v3 dispositions
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-146/s0-8-gemini-plan-review-neon-xhigh-and-v3-dispositions

Independent plan review by `gemini-4-neon-xhigh` yielding 15 findings, all dispositioned and folded into v3 of the migration plan.

>>> Agent notes

* Agent: Reviewer-Gemini, Lead
* Sprint: S0
* Commit: `2be6a87`, `94e6197`

>>>

---

### GON-147 — [FIX-1] Resolve Gemini S0-7 findings (prerender guard, static 404, tsconfig, routing)
- **Status:** Done | **Milestone:** E0: Foundation and spikes | **Labels:** Bug | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-147/fix-1-resolve-gemini-s0-7-findings-prerender-guard-static-404-tsconfig

Resolve Gemini S0-7 review findings: prerender every public route with a build guard, add static 404 and robots, exclude `apps` from root tsconfig, disable local media tab, regenerate Worker types, fix deploy scripts, and route `/.well-known/*` to the Worker.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S0
* Commits: `7d46033`, `dd8dadb`

>>>

---

### GON-148 — [INF-1] Local Supabase stack (pnpm db:start/stop/reset)
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-148/inf-1-local-supabase-stack-pnpm-dbstartstopreset

Local Supabase Postgres setup (`pnpm db:start`, `db:stop`, `db:reset`) on `127.0.0.1:54322`. Completed as part of S0-2.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S0 · Decision: D4
* Commit: `8a94415`

>>>

---

### GON-149 — [INF-2] Create growgen-testing and growgen-production Supabase projects
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-149/inf-2-create-growgen-testing-and-growgen-production-supabase-projects

Create `growgen-testing` and `growgen-production` Supabase projects in `ap-southeast-1` (passwords from repo-root `.env`) and record IPv4 session-pooler strings as GitHub environment secrets.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S1 · Decision: D3, D4
* Commit: `c2741f4`

>>>

---

### GON-150 — [INF-3] Hyperdrive per env, wrangler envs, secrets, noindex, and initial deploys
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-150/inf-3-hyperdrive-per-env-wrangler-envs-secrets-noindex-and-initial

Configure Hyperdrive per environment (direct vs IPv4 session pooler origin test, D3), `wrangler.jsonc` `env.testing` + production, per-env secrets (`EMDASH_ENCRYPTION_KEY`, `EMDASH_SITE_URL`), `not_found_handling: "404-page"`, noindex headers, first testing deploy with owner claiming the admin (D11), and CPU-ms verification via `wrangler tail`.

Testing deploy and setup gate are live (`fe67b8b`, `25d14ef`).

**2026-11-25 update (**`INF-10` **/** `GON-202`**):** Separate `testing` + `production` cloud environments are collapsed into a single `production` environment by promoting the existing `testing` Hyperdrive (`319cee5eca8a4c47a00b2091cff565f3`), KV `SESSION` (`55d3e3f70475477a9eef931679726407`), and Supabase DB (`ckpozotzgubrjbjstvjg`) to top-level `growgen-web`. No second Hyperdrive/KV bring-up is needed; `INF-10` (`GON-202`) completes the promotion and closes out the remaining production bring-up work here.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S1 · Decision: D3, D11
* Commits so far: `fe67b8b`, `25d14ef`

>>>

---

### GON-151 — [INF-4] Verify web-deploy and web-guards run green from master
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-151/inf-4-verify-web-deploy-and-web-guards-run-green-from-master
- **Links/PRs:** [fix(ci): diagnosable web-guards secret failures (GON-151)](https://github.com/gongbaodd/blog.gongbushang.com/pull/205)

The CI/CD workflows are built and merged. `web-ci` runs on PRs. It covers unit tests, typecheck, `emdash migrate --check`, the build, the empty-build guard and the size guard.

Since PR [gongbaodd/blog.gongbushang.com#197](https://linear.app/gongbaodd/review/featemdash-f0157594f4a1) (2026-11-26), `master` is the default branch, so the scheduled and dispatched workflows now run from there. Neither `web-deploy.yml` nor `web-guards.yml` has run yet.

## To do

- [X] Run `gh workflow run web-deploy.yml -f environment=production` once by hand. Check that it deploys `growgen-web` and that `next.growgen.xyz` still sends `x-robots-tag: noindex`.
- [ ] Check that the first nightly runs pass: `web-deploy` (02:17 UTC) and `web-guards` (03:41 UTC backup, 06:11 UTC Cloudinary).
- [ ] Publish a draft change in the admin. Check that the `emdash-publish` dispatch starts `web-deploy`, and that the change shows on `next.growgen.xyz`.
- [X] Fix whatever fails. Add notes to `docs/plan/emdash/runbooks/ci.md`.

## Done when

All three triggers (manual, schedule, dispatch) have a green run on `master`.

>>> Agent notes

* Earlier commits: `a4de777`, `f6d846b`, `06571d0c`, `e345a53a` (post-count guard fix).
* Variables in the `production` environment today: `CF_ACCOUNT_ID`, `EMDASH_TARGET_FINGERPRINT`. Repo variable: `WEB_MIN_POSTS=990`.

>>>

---

### GON-152 — [INF-5] Environment content sync (pnpm content:pull)
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-152/inf-5-environment-content-sync-pnpm-contentpull

Environment content sync via `pnpm content:pull testing` using `supabase db dump --data-only` + `psql` through the IPv4 session pooler, excluding auth, passkey, session, and secret tables (D4).

**Branch ready for review/merge:** `emdash/INF-5-content-sync` (`a6f15e1`).

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S3 · Decision: D4
* Branch: `emdash/INF-5-content-sync` (commit `a6f15e1`)
* Files: `apps/web/scripts/sync/{lib.mjs,pull.mjs,sync.test.ts}`
* Verification: 29/29 Vitest passing; audited all 98 EmDash migrations (33 auth/passkey/session/secret tables excluded); `--dry-run` & safety guards OK.
* Post-merge wiring: add `"scripts/sync/*.test.ts"` to `apps/web/vitest.config.ts` and `"content:pull": "node apps/web/scripts/sync/pull.mjs"` to root `package.json`.

>>>

---

### GON-153 — [INF-6] Free-tier guards, keep-alive, and nightly encrypted pg_dump backups
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-153/inf-6-free-tier-guards-keep-alive-and-nightly-encrypted-pg-dump

Free-tier operational guards and backups:

* Keep-alive query for `testing` Supabase project (prevent 7-day idle pause; production is kept alive by nightly rebuild).
* Nightly **age-encrypted** `pg_dump` **backup** of production (encrypted because the GitHub repo is public).
* Worker size & asset count check (fail above 60 MiB uncompressed or 18k static asset files).
* Cloudinary credit usage report.

Draft workflows were added alongside INF-4 (`a4de777`); still needs secrets wired and end-to-end verification.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S2 · Budget: §9

>>>

---

### GON-154 — [INF-7] Local admin launcher and Cloudflare Worker /_emdash/* lockdown
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-154/inf-7-local-admin-launcher-and-cloudflare-worker-emdash-lockdown

Interim local admin launcher (`pnpm admin:local/testing/production` via `apps/web/scripts/admin/start.mjs`) and Worker lockdown returning 404 for `/_emdash/*` and `/.well-known/oauth*`, plus `admin.md` runbook (D12).

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S3 · Decision: D12
* Commit: `995b4a1`

>>>

---

### GON-155 — [INF-8] Publish rebuild dispatch targets the right environment
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-155/inf-8-publish-rebuild-dispatch-targets-the-right-environment

Publish → rebuild plugin sends `client_payload.environment` (from `SITE_ENV`) and `web-deploy.yml` honours it so testing and production trigger the right deploy pipeline.

>>> Agent notes

* Agent: Builder-Infra
* Sprint: S3 · Decision: D9
* Commit: `398c2d9`

>>>

---

### GON-156 — [INF-9] Dockerized Node admin app (apps/admin)
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Feature | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-156/inf-9-dockerized-node-admin-app-appsadmin

Dedicated Dockerized EmDash-only Node admin app (`apps/admin`, D12) so admin never hits Cloudflare Workers Free's 10 ms CPU cap:

* `@astrojs/node` standalone + `emdash/db` `postgres()` over `DATABASE_URL` IPv4 session pooler, Node session driver, zero blog UI / Three.js / Shiki / Chromium dependencies.
* Share env-portable `cloudinary-media`, `rebuild-on-publish`, and `SETUP_TOKEN` middleware (no hard `cloudflare:workers` import).
* Multi-stage `Dockerfile` running production `node dist/server/entry.mjs` (never `astro dev`, non-root, healthcheck) + `docker compose` + updated runbook.
* Runs identically locally (`local`/`testing`/`production`) or online (e.g. Altare 4 GB free tier behind Cloudflare Access).

>>> Agent notes

* Agent: Builder-Core, Builder-Infra
* Decision: D12

>>>

---

### GON-157 — [CMS-1] Reproducible EmDash content schema model script
- **Status:** Done | **Milestone:** E2: CMS model and media | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-157/cms-1-reproducible-emdash-content-schema-model-script

Idempotent EmDash content model script via remote `emdash schema` CLI: `posts` (`title`, `legacy_id`, `legacy_date`, `status`, `category`, `adsense`, `cover`, `body` text, `series` + `number`, `city`), `podcasts`, `gallery`, `pages`, and taxonomies storing exact legacy slugs (D7).

Applied to `local` and `testing` (will also be run on `production` at bring-up).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S1 · Decision: D5, D7, D8
* Commit: `efca00d`

>>>

---

### GON-158 — [CMS-2] Wire Cloudinary media provider (API secrets, video/raw types)
- **Status:** Done | **Milestone:** E2: CMS model and media | **Labels:** Feature | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-158/cms-2-wire-cloudinary-media-provider-api-secrets-videoraw-types

Wire Cloudinary media provider into production EmDash setup per S0-5 outcome (D6): configure Cloudinary API key/secret, handle video/raw resource types, and confirm upload + `f_auto,q_auto` URL generation works end-to-end.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S2 · Decision: D6

>>>

---

### GON-160 — [CMS-4] Generate EmDash types in build and typed content helpers
- **Status:** Done | **Milestone:** E2: CMS model and media | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-160/cms-4-generate-emdash-types-in-build-and-typed-content-helpers

Run `npx emdash types` during build and expose typed content helpers in `apps/web/src/lib/content.ts` matching legacy `packages/utils` signatures.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S1

>>>

---

### GON-161 — [MIG-0] Legacy URL snapshot (4,945 paths) and content audit
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-161/mig-0-legacy-url-snapshot-4945-paths-and-content-audit

Snapshot every non-`_astro` file in legacy `dist/` into `apps/web/tests/legacy-urls.txt` (4,945 paths; 995 posts), audit `type: draft` posts, and generate slug-collision report (D8).

>>> Agent notes

* Agent: Migrator
* Sprint: S1 · Decision: D8
* Commit: `cdb3241`

>>>

---

### GON-162 — [MIG-2] Rehost external images to Cloudinary and build rewrite map
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-162/mig-2-rehost-external-images-to-cloudinary-and-build-rewrite-map

Rehost external images to Cloudinary before post import: download with browser `User-Agent`/`Referer` headers (Douban blocks hotlinks), upload via `cld uploader upload` under deterministic `public_id`s, generate `rewrite-map.json`, and report dead links. Completed 934/934 uploads.

>>> Agent notes

* Agent: Migrator
* Sprint: S2
* Commits: `8f932fb`, `049f610`

>>>

---

### GON-163 — [MIG-1] Idempotent import script for 994 legacy posts (local + testing)
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-163/mig-1-idempotent-import-script-for-994-legacy-posts-local-testing

Idempotent upsert importer for 994+ legacy posts keyed on `legacy_id` with Cloudinary rewrite map applied and frontmatter tag casing preserved. Completed for `local` (995/995) and `testing` (including Cloudinary rewrite); script will be reused for final production sync in MIG-5.

>>> Agent notes

* Agent: Migrator
* Sprint: S3 · Decision: D7, D8
* Commits: `836f510`, `ed90dec`, `564869f`, `7945dc9`, `62f9aa1`

>>>

---

### GON-164 — [MIG-3] Import gallery & podcasts into EmDash and update fetch-podcast
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-164/mig-3-import-gallery-and-podcasts-into-emdash-and-update-fetch-podcast

Import gallery items and podcast episodes into EmDash and update `fetch-podcast` to write directly into EmDash. Gallery drops SVG traces and Python `depth-estimation` per D10 / `PORT-8b`.

Unblocks moving builds from local Mac to GitHub Actions (D13).

>>> Agent notes

* Agent: Migrator, Builder-Core
* Sprint: S3 · Decision: D10, D13
* Branch exists: `emdash/MIG-3`

>>>

---

### GON-165 — [MIG-4] Deterministic DOM parity diff across all posts + Gemini triage
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-165/mig-4-deterministic-dom-parity-diff-across-all-posts-gemini-triage

Deterministic DOM diff comparing normalized legacy vs new HTML (headings, links, images asserted) across all posts, with Gemini (`gemini-3.8-flash-medium`) triaging flagged diffs only.

**Harness branch ready to review/merge:** `emdash/MIG-4-diff` (`8a0486e`). Bulk diff against full legacy `dist/` vs `apps/web/dist/client/` and triage remain after merge.

>>> Agent notes

* Agent: Migrator, Reviewer-Gemini
* Sprint: S6
* Branch: `emdash/MIG-4-diff` (commit `8a0486e`)
* Files: `apps/web/scripts/import/mig4/{lib.mjs,diff.mjs,diff.test.ts}`
* Verification: 15/15 Vitest, `oxlint` 0 errors, CLI `--help` + 5-post smoke OK.
* Post-merge wiring: add `"scripts/import/**/*.test.ts"` to `apps/web/vitest.config.ts`; run bulk diff against legacy `dist/` vs `apps/web/dist/client/`.

>>>

---

### GON-166 — [MIG-5] Freeze legacy authoring: disable sync-content.yml and run the final catch-up
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-disable-sync-contentyml-and-run-the
- **Links/PRs:** [ci: stop legacy sync-content triggers (GON-166)](https://github.com/gongbaodd/blog.gongbushang.com/pull/208)

Before the soak starts, EmDash must become the only place to write posts. Otherwise an edit to the legacy content repo could be lost during the soak.

Status on 2026-11-26: `.github/workflows/sync-content.yml` still runs on `master`. Its last scheduled run was 2026-11-26 12:24 UTC, and it also runs on `content-updated` dispatches from `gongbaodd/gongbaodd.github.io`. Auto-build on the legacy `growgen` Worker is paused ([GON-217](https://linear.app/gongbaodd/issue/GON-217/owner-5a-pause-legacy-growgen-auto-build-then-merge-featemdash-master)).

## To do

- [X] **Owner:** stop committing to `gongbaodd/gongbaodd.github.io` (`astro` branch). Turn off the workflow that sends the `content-updated` dispatch.
- [ ] Disable `sync-content.yml` in a PR. Remove its `schedule` and `repository_dispatch` triggers, and keep `workflow_dispatch` until CUT-2 deletes the file. Or disable it with `gh workflow disable sync-content.yml`, and write that down here.
- [ ] Run the final idempotent catch-up (`mig7/catchup.mjs`, see `runbooks/content-sync.md`) against production. It should report 0 new posts and 0 changed posts. If it reports any, import them and run it again.
- [ ] Record the content repo's tip SHA here. That SHA is the freeze point.

## Done when

No workflow writes legacy content to `master`, and the catch-up reports nothing new. [GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz) can start.

>>> Agent notes

* Agent: migrator, or claude-opus-5.5 for the workflow PR
* Production already has all 995 MIG-1 posts plus MIG-7 ([GON-192](https://linear.app/gongbaodd/issue/GON-192/mig-7-migrate-new-content-updates-from-master-branch-into-emdash)). This step only catches up recent changes.

>>>

---

### GON-167 — [PORT-1] Port site shell (Global, Mantine provider, header/footer, Tailwind)
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-167/port-1-port-site-shell-global-mantine-provider-headerfooter-tailwind

Port site shell into `apps/web`: BaseHead, Global layout, CustomMantineProvider, header & footer, view transitions, hover prefetch, fonts, Tailwind 3, and peer-version check of Mantine 9 / MUI 7 / React with Astro 7.4.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S3
* Commits: `0969d02`, `6a3c29b`

>>>

---

### GON-168 — [PORT-2] Port post page with D5 Markdown renderer and identical URLs
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-168/port-2-port-post-page-with-d5-markdown-renderer-and-identical-urls

Port blog post page using the D5 `createMarkdownProcessor()` renderer (KaTeX, Shiki + PlantUML, Mermaid, remark-attributes, Cloudinary transforms, headings/TOC) at identical legacy URLs (F2, F10–F12).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S3 · Decision: D5, D8
* Commit: `ef7607e`

>>>

---

### GON-169 — [PORT-3] Port listing pages and paginated NDJSON/JSON APIs
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-169/port-3-port-listing-pages-and-paginated-ndjsonjson-apis

Port category, tag, series, year, and city listing pages plus paginated NDJSON/JSON APIs for islands at identical legacy URLs (F3, F4).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S4 · Decision: D7, D8
* Commit: `a425322`

>>>

---

### GON-170 — [PORT-4] Port home page (particle hero, carousels, masonry, bento, WebGL/Rapier)
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-170/port-4-port-home-page-particle-hero-carousels-masonry-bento

Port home page: particle hero, carousels, masonry, bento, heatmap, world map, tag cloud, and WebGL/Rapier components with the Vite/WASM config (F18–F19).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S4
* Commit: `e50735d`

>>>

---

### GON-171 — [PORT-5] Port podcast, gallery, resume + PDFs, and static pages
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-171/port-5-port-podcast-gallery-resume-pdfs-and-static-pages

Port podcast list/episodes, gallery data, resume/CV pages with `generate-pdfs.mjs` targeting `apps/web/dist/client`, and static pages (about, contact, privacy, lab, gemini, etc.) (F5–F8).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S5
* Commit: `d89b3de`

>>>

---

### GON-172 — [PORT-6] Port search, related posts, world map, heatmap, /umap, treemap, and PV
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-172/port-6-port-search-related-posts-world-map-heatmap-umap-treemap-and-pv

Port client search (minisearch + Spotlight), related posts, world map, heatmap, `/umap`, sitemap treemap, `/cv`, hero-gallery, and view count CORS support (F17, F18, F21).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S5
* Commit: `df523e9`

>>>

---

### GON-173 — [PORT-7] Port Mixpanel consent, AdSense, newsletter/follow, RSS, and sitemap
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-173/port-7-port-mixpanel-consent-adsense-newsletterfollow-rss-and-sitemap

Port Mixpanel analytics + opt-in consent (including search & related-post tracking), Google AdSense, newsletter & follow widgets, RSS feed, sitemap, and per-env noindex/analytics/ads switches (F9, F22–F24).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S5 · Decision: D11
* Commits: `6c192b1`, `e1499de`

>>>

---

### GON-174 — [PORT-8] Build-time post derivation pipelines with Supabase derived.* cache
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-174/port-8-build-time-post-derivation-pipelines-with-supabase-derived

Build-time post derivation (`apps/web/scripts/derive/`): reads EmDash Postgres, caches embeddings (pgvector), cover colours, geocodes, and UMAP in Supabase `derived.*` schema; computes relates, search index, and RSS (D10, D13).

Done locally; cloud CI transition is tracked in `PORT-8b` + `MIG-3`.

>>> Agent notes

* Agent: Builder-Core
* Sprint: S5 · Decision: D10, D13
* Commit: `a6376e0`

>>>

---

### GON-175 — [PORT-8b] Workers AI embeddings, apps/colorize Worker, and SVG trace removal
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Feature | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-175/port-8b-workers-ai-embeddings-appscolorize-worker-and-svg-trace

Serverless data pipelines and SVG trace removal (D10, D13):

1. **Part 1 (branch ready** `emdash/PORT-8b-colorize`**,** `ca02922`**):** Move cover colourising (`bgColor`/`titleColor`) into standalone single Cloudflare Worker `apps/colorize` fetching tiny Cloudinary thumbnails (`w_32,h_32`) + pure-JS palette quantisation (<10 ms CPU, \~0.9 ms/image).
2. **Part 2 (branch ready** `emdash/PORT-8b-embed`**,** `08e5c02`**):** Replace LM Studio / Python `uv` embeddings with Cloudflare Workers AI `@cf/qwen/qwen3-embedding-0.6b` via REST API + one-time chunked backfill (`DERIVE_EMBED_MAX=200`).
3. **Part 3 (pending, best after** `MIG-3`**):** Wire `apps/web/scripts/derive/enrich.ts` to `apps/colorize`, deploy `growgen-colorize` Worker, and remove SVG traces (`potrace`, Sobel, Python `depth-estimation`, static trace SVGs), keeping `ParticleHero` fallback to `colorSet.bgColor` (or Cloudinary blurred LQIP), and update `hero-gallery` + `route-parity`.

>>> Agent notes

* Agent: Builder-Core, Builder-Infra
* Sprint: S5 · Decision: D10, D13
* Ready branches:
  * `emdash/PORT-8b-colorize` (`ca02922`): 55/55 Vitest, 40/40 CIEDE2000 parity vs `chroma-js`, \~0.9 ms/image, `wrangler --dry-run` 42.48 KiB.
  * `emdash/PORT-8b-embed` (`08e5c02`): 31/31 Vitest (`scripts/derive/`), `tsc` & `astro check` 0 errors. Requires `CF_ACCOUNT_ID` + `CF_AI_TOKEN` in CI/env.

>>>

---

### GON-176 — [DATA-1] Build guard and generated data relocation path
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Improvement | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-176/data-1-build-guard-and-generated-data-relocation-path

Build guard for generated data relocation (`apps/web/data/generated/`). Guard implemented; legacy generated data remains in the content submodule until `MIG-3` + `PORT-8b` complete (D13).

>>> Agent notes

* Agent: Builder-Core
* Sprint: S4 · Decision: D10, D13
* Commit: `8c2b307`

>>>

---

### GON-177 — [PORT-9] Target Vitest, Playwright e2e, hydration checks, and oxlint/oxfmt at apps/web
- **Status:** Done | **Milestone:** E4: Port features into apps/web | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-177/port-9-target-vitest-playwright-e2e-hydration-checks-and-oxlintoxfmt

Point all test and lint tooling at `apps/web`: Vitest unit tests, Playwright + Cucumber e2e (including `@analytics-on` and `@analytics-off`), `check:hydration`, and oxlint/oxfmt (F25).

>>> Agent notes

* Agent: Tester
* Sprint: S5

>>>

---

### GON-178 — [QA-1] URL-parity test in CI against legacy-urls.txt
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-178/qa-1-url-parity-test-in-ci-against-legacy-urlstxt

Enforce URL parity in CI against `apps/web/tests/legacy-urls.txt` (from MIG-0), scoped per ported route group and requiring the full 4,945-path list from S6 onward (D8).

>>> Agent notes

* Agent: Tester
* Sprint: S3–S6 · Decision: D8

>>>

---

### GON-179 — [QA-2] Pre-soak gate: e2e, publish → rebuild, and Worker CPU on next.growgen.xyz
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-opus-5.5 | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-179/qa-2-pre-soak-gate-e2e-publish-rebuild-and-worker-cpu-on
- **Links/PRs:** [docs(qa): QA-2 pre-soak results (GON-179)](https://github.com/gongbaodd/blog.gongbushang.com/pull/214)

This is the last check before the soak ([GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz)) starts. It runs against the production deploy on `next.growgen.xyz` (`growgen-web`, noindex).

## Checks

- [ ] The e2e suite passes against `next.growgen.xyz` and against `local`.
- [ ] URL parity: `pnpm --filter web parity` against `next.growgen.xyz` reports no missing legacy URLs.
- [ ] Publish → rebuild: an edit published at `admin.growgen.xyz` reaches `next.growgen.xyz` through `web-deploy` (shared with [GON-151](https://linear.app/gongbaodd/issue/GON-151/inf-4-verify-web-deploy-and-web-guards-run-green-from-master)).
- [ ] Lockdown: `/_emdash/admin` returns 404 on the public site. `robots.txt` is `Disallow: /`. The HTML has no Mixpanel or AdSense script.
- [ ] Worker CPU: `wrangler tail` over a realistic browse (home, posts, search, `/umap/`, 404 misses) stays under the 10 ms Free-plan limit.
- [ ] The 404 page matches the legacy design ([GON-227](https://linear.app/gongbaodd/issue/GON-227/port-the-original-404-page-to-appsweb-currently-a-bare-placeholder)).
- [ ] Write the results in `docs/plan/emdash/reports/QA-2.md`. A read-only draft already exists in `reports/QA-2-readonly.md`.

## Done when

Every check passes, or any failure has its own ticket that blocks [GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz).

>>> Agent notes

* Agent: tester
* Decisions: D4, D9, D12

>>>

---

### GON-180 — [QA-3] Lighthouse and Core Web Vitals parity check
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-180/qa-3-lighthouse-and-core-web-vitals-parity-check

Benchmark Lighthouse and Core Web Vitals (LCP, INP, CLS) on `apps/web` to verify performance is no worse than the legacy Vercel site.

>>> Agent notes

* Agent: Tester
* Sprint: S6

>>>

---

### GON-181 — [QA-4] Security review: secrets, admin exposure, DB roles/RLS, and backups
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-181/qa-4-security-review-secrets-admin-exposure-db-rolesrls-and-backups

Independent security review using `gemini-4-neon-xhigh`: audit secrets handling, admin exposure (Worker lockdown + `apps/admin` Cloudflare Access), DB roles/RLS, passkey domain binding, and encrypted backup pipeline (D11, D12).

>>> Agent notes

* Agent: Reviewer-Gemini (`gemini-4-neon-xhigh`)
* Sprint: S6 · Decision: D11, D12

>>>

---

### GON-182 — [SOAK-1] Three-day production soak on next.growgen.xyz (11/27–11/29)
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, human | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-182/soak-1-three-day-production-soak-on-nextgrowgenxyz-1127-1129

From 2026-11-27 to 2026-11-29 (shortened from two weeks, because the cutover is 2026-11-30), the owner writes and publishes only in EmDash. The new site keeps running on `next.growgen.xyz` with noindex. `growgen.xyz` stays on the legacy Worker for the whole soak.

**Start:** the day every blocker is Done: MIG-5 freeze ([GON-166](https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-disable-sync-contentyml-and-run-the)), QA-2 gate ([GON-179](https://linear.app/gongbaodd/issue/GON-179/qa-2-pre-soak-gate-e2e-publish-rebuild-and-worker-cpu-on)), backups ([GON-211](https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore)), admin passkey ([GON-159](https://linear.app/gongbaodd/issue/GON-159/cms-3-enroll-an-owner-passkey-on-admingrowgenxyz-and-decide-the-author)) and CI on master ([GON-151](https://linear.app/gongbaodd/issue/GON-151/inf-4-verify-web-deploy-and-web-guards-run-green-from-master)). The owner set the dates on 2026-11-26: the soak runs 11/27–11/29 and these blockers are due by 11/29. Go-live ([GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1)) is 11/30.

## Daily checks (a few minutes)

- [X] `web-deploy` nightly and publish runs are green.
- [X] `web-guards` backup and Cloudinary runs are green. Cloudinary credits stay within the free plan.
- [X] No Worker errors in the Cloudflare dashboard, and CPU stays under 10 ms.
- [X] Supabase stays active, with the database inside the free-plan limits.

## Over the three days

- [X] Publish at least 2 real posts, or edits, from `admin.growgen.xyz`.
- [X] Every bug found gets its own ticket. A bug that would block go-live also blocks [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1).

## Exit criteria

Three days (11/27–11/29) without a rollback or data loss, and no open bug that blocks go-live. Then start CUT-1 ([GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) / [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1)).

---

### GON-183 — [CUT-1] Prepare the growgen.xyz cutover: config PR, preflight, next.growgen.xyz retirement, runbook
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-opus-5.5 | **Priority:** Urgent | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight
- **Links/PRs:** [feat(cutover): growgen.xyz route, preflight/smoke scripts, CUT-1 runbook (GON-183)](https://github.com/gongbaodd/blog.gongbushang.com/pull/213)

This is the agent half of the go-live. It moves the new site from `next.growgen.xyz` to `growgen.xyz`. The owner runs the switch itself in [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-cutover-growgenxyz-from-legacy-growgen-worker-to-growgen-web). Everything here can be prepared during the soak. The PR merges only on cutover day.

## To do

- [ ] **Config PR (draft until cutover day).** In `apps/web/wrangler.jsonc`, change `routes` to `growgen.xyz`. Owner decision (2026-11-26): `growgen.xyz` is the only hostname, with no `www`. Check every place that builds absolute URLs from `EMDASH_SITE_URL` / `site` in `astro.config.mjs`: canonical, `og:url`, sitemap, RSS, `robots.txt` `Sitemap:`, JSON-LD. Make sure `web-deploy` passes `EMDASH_SITE_URL=https://growgen.xyz` to the build.
- [ ] **Retire [next.growgen.xyz](<http://next.growgen.xyz>).** Owner decision (2026-11-26): `next.growgen.xyz` is retired after the migration, with no long-term redirect. Write the steps for the owner: detach it from `growgen-web` once `growgen.xyz` passes the smoke test, then delete its DNS record. It was always noindex, so search has nothing to lose. Remove `next.growgen.xyz` from code, tests and docs, except history in `reports/`.
- [ ] **Preflight script** (`apps/web/scripts/cutover/preflight.mjs`, or a section in the runbook). It checks: the EmDash `site:staging` option is off, the `PUBLIC_MIXPANEL_*` / `PUBLIC_ADSENSE_*` variables are set, a build with `PUBLIC_SITE_LIVE=true` passes `post-build`, `ads.txt` is served, and the legacy `growgen` Worker auto-build is still paused.
- [ ] **Smoke script** for after the switch, covering the curl checks in [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-cutover-growgenxyz-from-legacy-growgen-worker-to-growgen-web) step 6 plus parity against `growgen.xyz`.
- [ ] **Runbook.** Rewrite the "CUT-1" section of `docs/plan/emdash/runbooks/deploy-production.md` as one ordered list. Each step gets a rollback note.
- [ ] Review the PR and runbook with agy-neon-4 in a review sub-issue.

## Done when

The config PR is approved and ready to merge, and the preflight passes against production with `PUBLIC_SITE_LIVE` still false. [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-cutover-growgenxyz-from-legacy-growgen-worker-to-growgen-web) can then run in under an hour.

>>> Agent notes

* `astro.config.mjs:16`: `site = EMDASH_SITE_URL || SITE_URL || "https://growgen.xyz"`. The default is already correct. Make sure the build environment doesn't override it with `next.`.
* Tests that mention `next.growgen.xyz`: `middleware.test.ts`, `lib/lockdown.test.ts`, `lib/site-live.ts`, `scripts/admin/wrangler-lockdown.test.ts`, `scripts/perf/cwv-check*`, `scripts/import/mig4/diff.test.ts`.
* Passkeys are not affected. The admin is on `admin.growgen.xyz` ([GON-159](https://linear.app/gongbaodd/issue/GON-159/cms-3-enroll-an-owner-passkey-on-admingrowgenxyz-and-decide-the-author)), not on the public host.
* Decision: D11.

>>>

---

### GON-184 — [CUT-2] Retire the legacy src/ site, its packages, the content submodule and legacy workflows
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-opus-5.5 | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule
- **Links/PRs:** [chore(cut-2b): re-land legacy package deletion on master (GON-255)](https://github.com/gongbaodd/blog.gongbushang.com/pull/230)

Due **2026-11-30, the same day as CUT-1** (owner decision 2026-11-26, replacing the old 7-day wait). Start once go-live passes its smoke test ([GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1)). Clean means no rollback, green nightly `web-deploy` and `backup-production` runs, working publish rebuilds, and no Search Console errors.

## Code changes (one PR)

- [X] Delete `src/`, `astro.config.mjs` at the repo root, root `tsconfig` entries that only serve `src/`, `postcss.config.mjs`, the root `wrangler.json` (legacy Worker), `vercel.json`, and `.vercelignore`.
- [ ] Delete the retired packages: `embedding`, `post-embedding`, `depth-estimation`, `image-metadata`, `prepare-gallery`, `content-prepare`, and any other `packages/*` that only `src/` imports. Check each one with `grep` before deleting it.
- [ ] Remove the `src/content` submodule (`.gitmodules`, `git rm`).
- [ ] Delete `.github/workflows/sync-content.yml`.
- [ ] **Keep:** the `shiki-plantuml` submodule and `packages/{umap,rag-umap,fetch-podcast}`. Update the uv and Cargo workspace members to match.
- [ ] Root `package.json`: remove the legacy `dev`/`build`/`content:*`/`gallery:*` scripts and the dependencies only they use. Run `pnpm install` in the main checkout only.
- [ ] `pnpm --filter web build`, `pnpm --filter web test`, `pnpm --filter admin check:secrets`, and CI must all pass.

## Owner part

The owner's steps are in the sub-issue [GON-215](https://linear.app/gongbaodd/issue/GON-215/owner-7-optional-live-cwv-benchmark-and-retire-legacy-growgen-worker): delete the Workers and archive the content repo.

>>> Agent notes

* Agent: builder-infra
* After this, CLAUDE.md and AGENTS.md still describe `src/`. [GON-185](https://linear.app/gongbaodd/issue/GON-185/cut-3-update-claudemd-agentsmd-project-skills-and-final-retrospective) fixes that.

>>>

---

### GON-185 — [CUT-3] Drop legacy sections from CLAUDE.md, AGENTS.md and skills; final retrospective
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, claude-sonnet-5.5 | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-185/cut-3-drop-legacy-sections-from-claudemd-agentsmd-and-skills-final
- **Links/PRs:** [docs(cut-3): drop legacy docs and skills, final migration retro (GON-185)](https://github.com/gongbaodd/blog.gongbushang.com/pull/233)

After CUT-2 ([GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule)), the repo docs still describe the deleted `src/` site. The `emdash` skill (`.agents/skills/emdash/SKILL.md`) already exists, so this ticket only removes the legacy material and writes the retrospective.

## To do

- [ ] `CLAUDE.md`: remove "Commands (legacy `src/` site)" and "Architecture (legacy `src/` site)". Make the EmDash apps the main description.
- [ ] `AGENTS.md`: remove the legacy-site notes, the `src/` directory tree, and the `CustomMantineProvider` path under `src/stores`. Point to the `apps/web` equivalents.
- [ ] Skills: review `astro-build`, `mantine-ui`, `generated-content` and `webgl-components`. Delete each one or rewrite it for `apps/web`, so none points at a deleted path.
- [ ] Rewrite the Mixpanel section for `apps/web/src/analytics/`, or remove it if the EmDash skill covers it.
- [ ] Write the final migration retrospective in `docs/plan/emdash/retro/` and update `knowledge.md`.

>>> Agent notes

* Agents: claude-sonnet-5.5 for the doc edits, archivist for the retrospective.
* `apps/colorize` was dropped on 2026-11-25. Cover colours stay in the Node derive step.

>>>

---

### GON-186 — [BL-PT] Evaluate EmDash Portable Text for post bodies
- **Status:** Done | **Milestone:** Icebox | **Labels:** Feature, agy-hydrogen-4 | **Priority:** Low | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-186/bl-pt-evaluate-emdash-portable-text-for-post-bodies

Deferred icebox idea: evaluate migrating post body from raw Markdown `text` field (D5) to EmDash Portable Text if syntax preservation (KaTeX, PlantUML, Mermaid, attributes) is supported.

>>> Agent notes

* Icebox item · Decision: D5

>>>

---

### GON-190 — [BL-TRIM] Drop unused EmDash admin locale chunks (~9 MB)
- **Status:** Done | **Milestone:** Icebox | **Labels:** Improvement | **Priority:** Low | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-190/bl-trim-drop-unused-emdash-admin-locale-chunks-9-mb

Deferred icebox idea: trim unused EmDash admin locale chunks (\~9 MB) from the bundle if needed to reclaim headroom.

>>> Agent notes

* Icebox item

>>>

---

### GON-191 — [MIG-6] Content catch-up tool: merge new legacy posts from master into EmDash
- **Status:** Done | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-191/mig-6-content-catch-up-tool-merge-new-legacy-posts-from-master-into

Posts are still being written in the legacy repo while the migration runs. When a new post lands on `master`, the content submodule moves ahead of `feat/emdash`. Right now a person has to work out which posts are new and run the MIG-1 importer by hand.

This story adds one command that finds the new or changed legacy content and merges it into EmDash.

First real case: the 2026-11-25 post `_docs/2026/11/25/gameplay-atlas.md` (master commit `bb60718`, submodule `b7d0c04..4893092`).

## Scope

* New command `pnpm --filter web content:catchup` with `--ref`, `--url`, `--dry-run` and `--write`. `--ref` defaults to `origin/master`.
* It diffs the content submodule between the commit `feat/emdash` pins and the commit `--ref` pins, and lists the `_docs` posts that were added, modified or deleted.
* It upserts only those posts through the existing MIG-1 importer. The importer stays idempotent, keyed on `legacy_id`, and keeps its `--force` guard for admin edits. Deleted posts are reported, never deleted.
* It refuses to run when a post's images are not on Cloudinary, and lists them (the same check as MIG-3).
* It optionally bumps the `src/content` submodule pointer on `feat/emdash` to `--ref`.
* Derived data (embeddings, relates, UMAP) comes from the next `derive`/build. The tool does not compute it.

## Done when

* `--dry-run` lists exactly `gameplay-atlas` for the current gap.
* A local run creates the post. A second run reports it as `unchanged`.
* Unit tests cover the diff parsing and the routing of added, modified and deleted posts.
* The runbook `docs/plan/emdash/runbooks/data.md` has a "catch-up" section.

>>> Agent notes

* Agents: builder-core (Sonnet) builds the tool; tester (Haiku) verifies it independently; Lead runs the migration of the new post.
* Reuse `apps/web/scripts/import/mig1/import.mjs`. It already supports `--source`, `--match`, `--dry-run` and `--force`. Custom code should only be glue.
* Writes to testing and production go through Lead and the owner, following the `data.md` runbook.

>>>

---

### GON-192 — [MIG-7] Migrate new content updates from master branch into EmDash
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-192/mig-7-migrate-new-content-updates-from-master-branch-into-emdash

Fetch the latest content updates from `origin/master` (and its `src/content` submodule), audit new/modified legacy posts and images since `MIG-6` (`4893092`), rehost any new external images to Cloudinary, and run the idempotent `MIG-6` catch-up tool (`apps/web/scripts/import/mig6/catchup.mjs`) to migrate them into EmDash (`local` and `production` — promoted current `testing` DB `ckpozotzgubrjbjstvjg`, per `INF-10` / `GON-202`).

>>> Agent notes

* Depends on `emdash/MIG-6` (`GON-191`) catch-up tool.
* Requires fetching `origin/master` and `src/content` submodule updates.

>>>

---

### GON-193 — [SEC-01] Lock down Supabase public.* RLS and disable PostgREST Data API
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug | **Priority:** Urgent | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-193/sec-01-lock-down-supabase-public-rls-and-disable-postgrest-data-api

**Critical launch blocker from QA-4 (**`GON-181`**).**

While `derived.*` has RLS + `REVOKE ALL`, the 73 EmDash tables in `public.*` (including `auth_tokens`, `_emdash_api_tokens`, `_emdash_oauth_tokens`, `users`, `credentials`, `options`, `_plugin_storage`) currently have no RLS and remain exposed to Supabase's default PostgREST `anon` / `authenticated` roles on projects whose refs are published in this public repo.

## Remediation

1. Disable PostgREST / Data API exposure in the kept remote Supabase project (`ckpozotzgubrjbjstvjg`, promoted to `production` per `INF-10` / `GON-202`; `epewqznhtgjirbfeqfrj` is being retired/deleted) (`Settings → Data API`: disable Data API or remove `public` and `graphql_public` from Exposed Schemas).
2. Add an idempotent SQL migration (run after `emdash migrate` in every environment) that enables RLS on all `public.*` tables, revokes all privileges on `public` & `derived` from `anon` and `authenticated`, and sets `ALTER DEFAULT PRIVILEGES` for future tables/sequences.
3. Update `supabase/config.toml` (`enabled = false` or `schemas = []`, `auto_expose_new_tables = false`) so local matches production.

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-01`)
* References: `supabase/config.toml:14,23-27`, `supabase/migrations/20261125000000_derived_schema.sql`, `docs/plan/emdash/runbooks/supabase.md:6-7,31`

>>>

---

### GON-194 — [SEC-02] Add root .dockerignore and remove build-time DATABASE_URL baking in apps/admin
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-194/sec-02-add-root-dockerignore-and-remove-build-time-database-url-baking

**High launch blocker from QA-4 (**`GON-181`**).**

There is currently no `.dockerignore` in the repo, so `COPY apps/admin ./apps/admin` in `apps/admin/Dockerfile` copies any operator-created `apps/admin/.env*` files into Docker build layers (and sends root `.env` / `.git/` in build context). Additionally, `apps/admin/astro.config.mjs` passes `process.env.DATABASE_URL` at build time, which EmDash serializes into `dist/server/`.

## Remediation

1. Add a repo-root `.dockerignore` excluding `.git`, `node_modules`, `**/.env`, `**/.env.*`, `!**/.env.example`, `**/.dev.vars*`, `!**/.dev.vars.example`, `**/*.agekey`, `**/*.dump`, `**/*.dump.age`, `**/dist`, `**/.astro`, `src/content`.
2. In `apps/admin/astro.config.mjs`, pass `database: postgres({ connectionString: "" })` at build time and read strictly `process.env.DATABASE_URL` at runtime (throwing a clear error if unset).
3. Verify built `apps/admin/dist/server/` contains no database URLs or credentials even when `DATABASE_URL` is exported during build.

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-02`)
* References: `apps/admin/Dockerfile:20-26`, `apps/admin/astro.config.mjs:33,44-55`, `docs/plan/emdash/runbooks/admin-docker.md:38-51`
* Note: check Claude's paused worktree `.claude/worktrees/agent-ab6acf483c81d8782` before editing `apps/admin/`.

>>>

---

### GON-195 — [SEC-03] Scope DATABASE_POOLER_URL to step-level env in web-ci.yml and web-deploy.yml
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-195/sec-03-scope-database-pooler-url-to-step-level-env-in-web-ciyml-and

**High launch blocker from QA-4 (**`GON-181`**).**

`CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE: ${{ secrets.DATABASE_POOLER_URL }}` is currently set at the job `env:` level in `.github/workflows/web-deploy.yml` and `.github/workflows/web-ci.yml`, exposing live `postgres` owner credentials during `pnpm install`, `vitest`, and `typecheck`.

## Remediation

1. Remove `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE` from job-level `env:` in both `.github/workflows/web-ci.yml` and `.github/workflows/web-deploy.yml`.
2. Attach it strictly as step-level `env:` only on the `Migrations are up to date`, `Apply migrations`, and `Build` steps.
3. Consider `--ignore-scripts` or `pnpm.onlyBuiltDependencies` allowlist for CI installs.

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-03`)
* References: `.github/workflows/web-deploy.yml:78,108`, `.github/workflows/web-ci.yml:49,62`

>>>

---

### GON-196 — [SEC-04] Make deployed Worker static-only and harden lockdown/setup path normalization
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-196/sec-04-make-deployed-worker-static-only-and-harden-lockdownsetup-path

**High launch blocker from QA-4 (**`GON-181`**).**

Two related issues in Worker lockdown and setup-gate path handling:

1. `normalizePath`/`normalize` uses single `decodeURIComponent` + lowercase + `//` collapse, missing `%2e`/`%2e%2e` dot-segments, `%5c` backslashes, and double-encoded paths (`/%255femdash/admin`).
2. `apps/web/src/worker.ts` falls through to EmDash's `handler.fetch` on every non-locked 404 asset miss, letting unauthenticated scanners wake the Worker, connect via Hyperdrive, write rows to `_emdash_404_log` (500 MB Free cap), and burn Workers Free CPU.

## Remediation

1. Switch `apps/web/src/worker.ts` to fail-closed static-only when `!import.meta.env.DEV`: never invoke `handler.fetch` on deployed Workers. Return bare `404` (`cache-control: no-store`) for locked paths, and serve `/404.html` from `env.ASSETS` with status `404` (or bare `404`) for all other misses, preserving `scheduled` for cron only.
2. Harden `normalizePath` / `normalize` across `apps/web/src/lib/lockdown.ts`, `apps/web/src/middleware.ts`, and `apps/admin/src/middleware.ts`: iteratively decode (or reject remaining `%`), convert `\` to `/`, collapse slashes, and resolve dot-segments via `new URL(clean, "http://localhost").pathname.toLowerCase()`.
3. Add unit tests for `/%2e/_emdash/admin`, `/a/%2e%2e/_emdash/admin`, `/_emdash/admin/%2e/setup`, `/%5c_emdash/admin`, and `/%255femdash/admin`.

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-04`)
* References: `apps/web/src/worker.ts:14-19`, `apps/web/src/lib/lockdown.ts:9-23`, `apps/web/src/middleware.ts:43-54`, `apps/admin/src/middleware.ts:51-71`

>>>

---

### GON-197 — [SEC-05] Fix shell injection in legacy sync-content.yml
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-197/sec-05-fix-shell-injection-in-legacy-sync-contentyml

**High cutover blocker from QA-4 (**`GON-181`**).**

Legacy `.github/workflows/sync-content.yml` runs with `permissions: contents: write` on `repository_dispatch` (`content-updated`) and interpolates `${{ inputs.sha || github.event.client_payload.sha }}` and `${{ steps.bump.outputs.target }}` directly inside `run:` shell commands. A compromised `GITHUB_DISPATCH_TOKEN` could trigger shell injection with `contents: write` on the default branch.

## Remediation

Pass `TARGET` via step `env:`, validate `[[ "$TARGET" =~ ^[0-9a-f]{7,40}$ ]]` before use, and pass `steps.bump.outputs.target` via `env:` on the commit step (or delete `sync-content.yml` at `CUT-2` if no longer needed).

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-05`)
* References: `.github/workflows/sync-content.yml:24-25,40,59`

>>>

---

### GON-198 — [SEC-06..15] Pre-cutover security hardening (admin, Access JWT, TLS CA, backups, CI)
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-198/sec-0615-pre-cutover-security-hardening-admin-access-jwt-tls-ca
- **Links/PRs:** [fix(security): setup-gate cookie carries a signed expiry checked server-side (SEC-15 review)](https://github.com/gongbaodd/blog.gongbushang.com/commit/6b41491a94aa14de71c63a1f7ad9a4860fabffa0), [fix(security): admin noindex/robots, minimal healthz, hashed setup cookie, deprecate admin:production, verified Supabase TLS (SEC-06/07/08/09/15)](https://github.com/gongbaodd/blog.gongbushang.com/commit/96047eeeecef20b66e6887e2e2c7ca67785c20d9), [fix(security): CI read-only role reads only the measured build tables, through RLS policies (SEC-11 review)](https://github.com/gongbaodd/blog.gongbushang.com/commit/0a4d74b83f416ba28233db6f4076833ac0ef4f2d), [fix(sync): fail closed on unclassified public tables, re-assert 0600 on --dump-file (SEC-11, SEC-14)](https://github.com/gongbaodd/blog.gongbushang.com/commit/f973fdebc6cdc4a23940a9c9a673d15fb9f665e7), [ci(security): SHA-pin actions, verify PGDG key, validate age recipient, trim backup data, explicit migration fingerprint (SEC-10, SEC-11, SEC-14)](https://github.com/gongbaodd/blog.gongbushang.com/commit/6ba4fe2fc7ffaf42183f7141c0aecef859e215d8), [fix(security): verified TLS for backups and the Docker admin; drop every token table from backups (SEC-09/10 review)](https://github.com/gongbaodd/blog.gongbushang.com/commit/1970515e7a747b47f9aaed5d20d726c821d95de6), [fix(security): options secrets hidden from the CI role and kept out of backups (SEC-10/11 re-review)](https://github.com/gongbaodd/blog.gongbushang.com/commit/8646ffb992ca97bfae2fa105bb50c49fe267da31)

Grouped Medium & Low security hardening items from QA-4 (`GON-181`, `docs/plan/emdash/reports/QA-4-security.md`) required before `growgen.xyz` cutover (`CUT-1`):

### Medium

- [ ] `SEC-06`: Set `X-Robots-Tag: noindex, nofollow` unconditionally on `apps/admin` (`middleware.ts`, `healthz.ts`) even when `SITE_ENV=production`, and add `apps/admin/src/pages/robots.txt.ts` (`Disallow: /`).
- [ ] `SEC-07`: Standardize production editing on Dockerized `apps/admin` (production Node, no `astro dev` / `dev-bypass`); deprecate `pnpm admin:production` and print `localhost` (not `127.0.0.1`) for valid WebAuthn RP ID.
- [ ] `SEC-08`: Mandate Cloudflare Tunnel (`cloudflared`) in `admin-docker.md`, add optional fail-closed `Cf-Access-Jwt-Assertion` verification (`CF_ACCESS_AUD`) in `apps/admin/src/middleware.ts`, and minimize `/healthz` to `{ "ok": true }`.
- [ ] `SEC-09`: Replace `ssl: { rejectUnauthorized: false }` in `apps/web/scripts/admin/start.mjs` and `apps/web/scripts/derive/db.ts` with Supabase's official root CA (`prod-ca-2021.crt`) and `rejectUnauthorized: true`.
- [ ] `SEC-10`: Provision `BACKUP_AGE_RECIPIENT` (`^age1[0-9a-z]{58}$` validated), exclude volatile token/log tables from public-repo backup dumps, verify PGDG APT key SHA-256, SHA-pin all GitHub Actions in `web-*.yml`, and record a restore drill.
- [ ] `SEC-11`: Least-privilege DB role for the nightly backup job (and optional read-only role for PR CI builds; `keepalive-testing` removed in `INF-10` / `GON-202`), explicit `EMDASH_TARGET_FINGERPRINT` instead of auto-scraping in `web-deploy.yml`, GitHub branch protection on `master`/`feat/emdash`, and fail-closed table classification in `INF-5`.

### Low

- [ ] `SEC-12`: Set `"workers_dev": false` & `"preview_urls": false` in top-level `apps/web/wrangler.jsonc`; keep the decoupled pre-cutover `noindex` gate active (`INF-10` / `GON-202`) during `next.growgen.xyz` soak while `SITE_ENV=production` stays enabled for publish dispatches.
- [ ] `SEC-13`: Restrict `GITHUB_API_URL` to `local` only in `apps/admin/src/rebuild-on-publish.ts` / `dispatch.ts`; confine Cloudinary `get()`/`delete()` to `${folder}/` and reject `..` segments.
- [ ] `SEC-14`: Add `.env.*`, `!.env.example`, `*.agekey`, `*.dump`, `*.dump.age` to root `.gitignore`; avoid passing DB passwords in `argv`; `chmod 0600` on `pull.mjs --dump-file`.
- [ ] `SEC-15`: Add `set -o pipefail` on `web-ci.yml` size guard; store hashed token in `growgen_setup_gate` cookie with `no-store`/`no-referrer` on 302 and `secure: context.url.protocol === "https:"`.

>>> Agent notes

* Source: `docs/plan/emdash/reports/QA-4-security.md` (`SEC-06`–`SEC-15`)

>>>

---

### GON-199 — [OWNER] Cutover tracker: next.growgen.xyz → growgen.xyz
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, human | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-199/owner-cutover-tracker-nextgrowgenxyz-growgenxyz

This is the one place to see the order of the move from `next.growgen.xyz` to `growgen.xyz`. Every step has its own ticket, and all of them are in milestone **E5: Quality, soak, cutover**. Owner tickets carry the `human` label. Updated 2026-11-26, after PR [gongbaodd/blog.gongbushang.com#197](https://linear.app/gongbaodd/review/featemdash-f0157594f4a1) merged `feat/emdash` into `master`.

## A. Before the soak (now)

| Ticket | Who | What |
| -- | -- | -- |
| [GON-231](https://linear.app/gongbaodd/issue/GON-231/chore-2-retire-featemdash-and-prune-merged-branches-and-worktrees) / [GON-232](https://linear.app/gongbaodd/issue/GON-232/owner-move-branch-protection-from-featemdash-to-master) | agent / owner | Point CI at `master`, move branch protection, prune branches and worktrees |
| [GON-151](https://linear.app/gongbaodd/issue/GON-151/inf-4-verify-web-deploy-and-web-guards-run-green-from-master) | agent | First green `web-deploy` and `web-guards` runs on `master`, plus a publish → rebuild |
| [GON-211](https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore) | owner | Nightly backup run, plus a restore drill |
| [GON-233](https://linear.app/gongbaodd/issue/GON-233/cms-3a-land-the-one-time-sign-in-link-for-enrolling-a-passkey-on) → [GON-159](https://linear.app/gongbaodd/issue/GON-159/cms-3-enroll-an-owner-passkey-on-admingrowgenxyz-and-decide-the-author) | agent → owner | Land the one-time sign-in link, then enroll a passkey on `admin.growgen.xyz` |
| [GON-227](https://linear.app/gongbaodd/issue/GON-227/port-the-original-404-page-to-appsweb-currently-a-bare-placeholder) | agent | Port the legacy 404 page |
| [GON-166](https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-disable-sync-contentyml-and-run-the) | agent + owner | Freeze legacy authoring, disable `sync-content.yml`, final catch-up |
| [GON-179](https://linear.app/gongbaodd/issue/GON-179/qa-2-pre-soak-gate-e2e-publish-rebuild-and-worker-cpu-on) | agent | Pre-soak QA gate on `next.growgen.xyz` |

**Dates (owner decision 2026-11-26):** section A is due 11/29, the soak runs 11/27–11/29, and go-live plus cleanup are both on **11/30**.

## B. Soak (3 days, 11/27–11/29)

| Ticket | Who | What |
| -- | -- | -- |
| [GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz) | owner | Write only in EmDash. Daily CI, backup and quota checks. |

## C. Go live

| Ticket | Who | What |
| -- | -- | -- |
| [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) | agent | Prepare during the soak: config PR ([growgen.xyz](<http://growgen.xyz>) only, no www), plan for retiring `next.growgen.xyz`, preflight and smoke scripts, runbook |
| [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1) | owner | Set the analytics and ads variables, turn staging off, set `PUBLIC_SITE_LIVE=true`, switch the domain, smoke test, retire `next.growgen.xyz`, Search Console |

## D. Clean up (11/30, same day as go-live)

| Ticket | Who | What |
| -- | -- | -- |
| [GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule) / [GON-215](https://linear.app/gongbaodd/issue/GON-215/owner-7-delete-the-legacy-growgen-and-growgen-web-testing-workers) | agent / owner | Delete legacy `src/` and its packages. Delete the `growgen` and `growgen-web-testing` Workers. Archive the content repo. |
| [GON-185](https://linear.app/gongbaodd/issue/GON-185/cut-3-drop-legacy-sections-from-claudemd-agentsmd-and-skills-final) | agent | Remove the legacy sections from the docs and skills. Write the retrospective. |

**Not blocking the cutover:** [GON-219](https://linear.app/gongbaodd/issue/GON-219/ci-1-decide-whether-pr-ci-should-depend-on-live-production-data) (CI data guard decision), [GON-221](https://linear.app/gongbaodd/issue/GON-221/sec-16-research-keep-secrets-out-of-agent-transcripts-no-plaintext-env) (secrets research), [GON-207](https://linear.app/gongbaodd/issue/GON-207/research-interactive-front-page-description-persona-tags-cards) (interactive bio), [GON-226](https://linear.app/gongbaodd/issue/GON-226/store-social-media-links-in-emdash-and-render-them-in-the-footer) (social links), [GON-223](https://linear.app/gongbaodd/issue/GON-223/chore-2-docker-postgres17-containers-stuck-in-created-docker-run-hangs) (Docker hang), [GON-228](https://linear.app/gongbaodd/issue/GON-228/inf-11-add-claude-code-github-actions-claude-mentions-and-pr-review) (Claude GitHub Actions), and the Icebox.

**Retired 2026-11-26:** [GON-213](https://linear.app/gongbaodd/issue/GON-213/owner-5-pre-soak-analyticsads-vars-legacy-freeze-and-2-week-soak-on) (its steps now sit in [GON-166](https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-disable-sync-contentyml-and-run-the), [GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz) and [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1)). [GON-150](https://linear.app/gongbaodd/issue/GON-150/inf-3-hyperdrive-per-env-wrangler-envs-secrets-noindex-and-initial) is Done.

>>> All dashboard & site links (reference directory)

**Supabase** (`growgen-production`, ref `ckpozotzgubrjbjstvjg`)

* Project home: [https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg>)
* SQL editor: [https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/sql/new](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/sql/new>)
* Data API settings: [https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/settings/api](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/settings/api>)
* Database settings / pooler URL: [https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/database/settings](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/database/settings>)
* General settings: [https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/settings/general](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/settings/general>)

**GitHub** (repo `gongbaodd/blog.gongbushang.com`)

* Environments (`Production`, `ci-readonly`): [https://github.com/gongbaodd/blog.gongbushang.com/settings/environments](<https://github.com/gongbaodd/blog.gongbushang.com/settings/environments>)
* Repository variables (`WEB_MIN_POSTS`): [https://github.com/gongbaodd/blog.gongbushang.com/settings/variables/actions](<https://github.com/gongbaodd/blog.gongbushang.com/settings/variables/actions>)
* Rulesets / branch protection: [https://github.com/gongbaodd/blog.gongbushang.com/settings/rules](<https://github.com/gongbaodd/blog.gongbushang.com/settings/rules>)
* Workflows: [`web-guards`](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/web-guards.yml>) · [`web-ci`](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/web-ci.yml>) · [`admin-ci`](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/admin-ci.yml>)
* Fine-grained PATs (`GITHUB_DISPATCH_TOKEN`): [https://github.com/settings/personal-access-tokens](<https://github.com/settings/personal-access-tokens>)

**Cloudflare**

* Workers list: [https://dash.cloudflare.com/?to=/:account/workers-and-pages](<https://dash.cloudflare.com/?to=/:account/workers-and-pages>)
* Legacy `growgen` Worker Settings: [https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen/production/settings](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen/production/settings>)
* `growgen-web-testing` Settings: [https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web-testing/production/settings](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web-testing/production/settings>)
* `growgen-web` Settings: [https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web/production/settings](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web/production/settings>)
* DNS for `growgen.xyz`: [https://dash.cloudflare.com/?to=/:account/growgen.xyz/dns](<https://dash.cloudflare.com/?to=/:account/growgen.xyz/dns>)
* API tokens (`CF_AI_TOKEN`): [https://dash.cloudflare.com/profile/api-tokens](<https://dash.cloudflare.com/profile/api-tokens>)
* Workers AI: [https://dash.cloudflare.com/?to=/:account/ai/workers-ai](<https://dash.cloudflare.com/?to=/:account/ai/workers-ai>)
* Zero Trust (`admin.growgen.xyz`): [https://one.dash.cloudflare.com/](<https://one.dash.cloudflare.com/>)

**Other services & sites**

* Cloudinary API keys: [https://console.cloudinary.com/settings/api-keys](<https://console.cloudinary.com/settings/api-keys>)
* Mixpanel project settings: [https://eu.mixpanel.com/](<https://eu.mixpanel.com/>)
* Google AdSense: [https://adsense.google.com/](<https://adsense.google.com/>)
* Sites: [next.growgen.xyz](<https://next.growgen.xyz/>) · [growgen.xyz](<https://growgen.xyz/>) · [local admin](<http://localhost:4322/_emdash/admin>) · [online admin](<https://admin.growgen.xyz/_emdash/admin>)

>>>

---

## Completed & Verified (2026-11-26)

- [X] **Repo-root** `.env` **updated** (INF-10): `SUPABASE_PRODUCTION_REF=ckpozotzgubrjbjstvjg`, pooler URL and encryption key verified; `TESTING` vars removed.
- [X] **Supabase Data API disabled** (SEC-01, [GON-193](https://linear.app/gongbaodd/issue/GON-193/sec-01-lock-down-supabase-public-rls-and-disable-postgrest-data-api)): `/rest/v1/*` returns `401` / `503 PGRST002`, zero tables exposed.
- [X] **RLS lockdown SQL applied** (SEC-01, [GON-193](https://linear.app/gongbaodd/issue/GON-193/sec-01-lock-down-supabase-public-rls-and-disable-postgrest-data-api)): `0` unprotected tables and `0` `anon`/`authenticated` grants on `ckpozotzgubrjbjstvjg`.
- [X] **Branch protection on** (SEC-11) for `master` and `feat/emdash`: ruleset `protect-deploy-branches` (`28165746`), empty bypass list, PR + `web` check required.
- [X] **GitHub environments updated**: `testing` deleted; `Production` has `DATABASE_POOLER_URL`, `CLOUDFLARE_API_TOKEN`, `CF_AI_TOKEN`, `BACKUP_AGE_RECIPIENT`.
- [X] **GitHub environment** `ci-readonly` **created** (INF-10): no reviewer/branch gates, `DATABASE_POOLER_URL` set.
- [X] **Unused Supabase project** `epewqznhtgjirbfeqfrj` **deleted** (INF-10b, [GON-208](https://linear.app/gongbaodd/issue/GON-208/inf-10b-delete-the-old-supabase-production-project-and-rename-testing)); `ckpozotzgubrjbjstvjg` renamed to `growgen-production`.
- [X] **age backup keypair** (INF-6, SEC-10): `~/growgen-backup.agekey` (`0600`) + `BACKUP_AGE_RECIPIENT` in GitHub `Production`.
- [X] **Cloudinary secrets**: `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` in GitHub repo secrets and `apps/web/.dev.vars`.
- [X] **Workers AI** (PORT-8b): `CF_ACCOUNT_ID` & `CF_AI_TOKEN` in repo-root `.env` and GitHub `Production`.
- [X] `GITHUB_DISPATCH_TOKEN` **&** `GITHUB_DISPATCH_REPO` in repo-root `.env` and `apps/web/.dev.vars`.
- [X] `WEB_MIN_POSTS` **(**`990`**) repository variable** (INF-4) verified.
- [X] [GON-209](https://linear.app/gongbaodd/issue/GON-209/owner-1-db-least-privilege-roles-target-fingerprint-and-push) **(OWNER-1)** Done: least-privilege DB roles, target fingerprint, `feat/emdash` pushed.
- [X] [GON-210](https://linear.app/gongbaodd/issue/GON-210/owner-2-seed-production-data-data-2-and-switch-nextgrowgenxyz-to) **(OWNER-2)** Done: production data seeded (DATA-2), `next.growgen.xyz` on `growgen-web`.
- [X] `next.growgen.xyz` **DNS live with noindex**: returns `200` + `x-robots-tag: noindex, nofollow` and `Disallow: /`.

---

### GON-200 — [PORT-10] Fix content regressions found by the MIG-4 parity diff
- **Status:** Done | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-200/port-10-fix-content-regressions-found-by-the-mig-4-parity-diff

The MIG-4 DOM parity diff compares every post on the legacy site with the new site. It found two small regressions in how the new site renders content.

1. **Extra code block in** `/fe/2025/09/09/tetris-ai/`**.** After "Opponent's evil choices 😈:", legacy shows three `- Move A → picks …` lines as a list. The new site shows them as a plaintext code block, which looks like an indented list being parsed as indented code. Check the post body in EmDash and the markdown rendering.
2. **Empty description becomes** `"..."`**.** For `/life/2017/02/05/the-bank-card-password-…`, legacy has `<meta name="description" content="">`, but the new site outputs `content="..."`. `postExcerpt` in `apps/web/src/lib/content.ts` adds `"..."` even when the stripped body is empty. It should return `""`.

Also re-check after the PORT-9 merge and on the `production` DB (promoted current `testing` DB `ckpozotzgubrjbjstvjg`, per `INF-10` / `GON-202`):

* The \~974 "extra visible h1" errors should drop to 0 once PORT-9 is merged.
* The \~141 image errors are expected on local, because the local DB never had the MIG-2 rewrite. Confirm they are 0 on `production`.

>>> Agent notes

* Found by: MIG-4 fix run (`fix/MIG-4`). Full report: scratchpad `mig4-report.json`.
* Verify with: `node apps/web/scripts/import/mig4/diff.mjs` against the legacy `dist`.

>>>

---

### GON-201 — Add external SaaS dashboards section to admin site
- **Status:** Done | **Labels:** Feature | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-201/add-external-saas-dashboards-section-to-admin-site

## Problem

The blog depends on many external SaaS platforms for hosting, databases, media, analytics, monetization, CI/CD, and content feeds. Remembering and navigating to each dashboard makes day-to-day maintenance harder than it needs to be.

## Goal

Add a dedicated **Services / Dashboards** section inside the EmDash admin site (`apps/admin`) so the owner can jump directly to every external SaaS dashboard from one place.

## External SaaS Dashboards to Include

Group links by category, with a short description of what each service handles (`local` + single `production` environment per `INF-10` / `GON-202`):

### Infrastructure & Hosting

* **Cloudflare** — DNS (`growgen.xyz`), Workers & Static Assets (`growgen-web`, `growgen-colorize`), Hyperdrive, KV (`SESSION`), Workers AI, Tunnel / Access, and PV Worker (`pv.growgen.xyz`).
* **Supabase** — Production Postgres database (`ckpozotzgubrjbjstvjg`, promoted from `growgen-testing`) and `derived.*` pgvector tables.
* **GitHub** — Repository, Actions (`web-ci.yml`, `web-deploy.yml`, `web-guards.yml` backups & keep-alive), and environment secrets/variables.
* **Altare** *(optional / if deployed online)* — Container host for `apps/admin`.
* **Vercel** *(legacy, removable after CUT-2)* — Legacy `growgen.xyz` deployment.

### Media & Content

* **Cloudinary** — Media library, image transforms (`f_auto,q_auto`), and free-tier credit usage.
* **Spotify for Creators ([Anchor.fm](<http://Anchor.fm>))** — Podcast RSS feed management.

### Analytics, Traffic & Monetization

* **Mixpanel** — Product analytics (EU region, opt-in consent).
* **GoatCounter** — Traffic and page-view counter (`gongbaodd.goatcounter.com`).
* **Google AdSense** — Ad units and EU Privacy & Messaging consent.
* **Google Search Console** — Indexing, sitemap, and search performance.

### Project Management

* **Linear** — Blog project board (`P-GON-6`).

## Acceptance Criteria

- [ ] A dedicated section (sidebar page and/or dashboard widget) is available inside the EmDash admin UI (`apps/admin`).
- [ ] Services are grouped cleanly by category with a clear label, short purpose note, and direct external link opening in a new tab (`target="_blank" rel="noopener noreferrer"`).
- [ ] Links point cleanly to the active `production` service dashboards (and optional local dev tools when running locally), without duplicate `testing` links (`INF-10` / `GON-202`).
- [ ] Dashboard URLs are easy to add, edit, or remove (via a single config/data file and/or EmDash plugin settings) without changing UI layout code.
- [ ] No secrets or credentials are exposed in the links or client bundle.
- [ ] Covered by basic unit tests verifying link structure / config rendering.

>>> Agent notes

### Implementation pointers

* **Where it lives:** `apps/admin` (Dockerized EmDash Node admin, `apps/admin/astro.config.mjs`).
* **Wheel-first approach:** Check EmDash's native plugin admin extension API (`definePlugin` with `admin: PluginAdminConfig` in `emdash`):
  * `admin.pages?: PluginAdminPage[]` — adds a dedicated sidebar entry (supports `path`, `label`, `icon`, `group`).
  * `admin.widgets?: PluginDashboardWidget[]` — optional quick-links card on the main admin dashboard.
  * `admin.entry?: string` — React admin UI module rendered inside `/_emdash/admin`.
  * `admin.settingsSchema?: Record<string, SettingField>` — optional editable URL overrides stored in EmDash plugin settings.
* **Existing plugin reference:** `apps/admin/src/rebuild-on-publish.ts` is already registered in `apps/admin/astro.config.mjs` (`plugins: [rebuildOnPublish()]`).
* **Note on local admin launcher:** If `apps/web` is still used locally via `pnpm admin:*`, verify whether the plugin should live in a shared module or only in `apps/admin` (see `GON-198` `SEC-07` on standardizing on `apps/admin`).
* **Keep free-tier / bundle clean:** Because this lives in `apps/admin` (Node standalone), it adds zero bytes to the `apps/web` Cloudflare Worker bundle.
* **Security:** Never hardcode secret tokens or private account secrets; only link to dashboard URLs (and keep account/project IDs configurable via env vars or plugin settings if preferred for a public repo).

>>>

---

### GON-202 — [INF-10] Collapse environments to local + production (promote current testing env)
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Priority:** Urgent | **Created:** 2026-11-25 | **Completed:** 2026-11-25
- **URL:** https://linear.app/gongbaodd/issue/GON-202/inf-10-collapse-environments-to-local-production-promote-current

## Problem

Running two separate remote environments (`testing` and `production`) uses both active Supabase Free project slots, duplicates Cloudflare Workers/Hyperdrive/KV/Cron resources, and requires maintaining two remote databases and re-importing 995 posts into a second project.

## Goal

Collapse the environment model (Decision **D4**) from three environments to **two:** `local` **and** `production`, freeing one Supabase Free slot and Cloudflare quota for other projects.

**Promote the current** `testing` **environment to become** `production` — it already has all 98 EmDash migrations, the `CMS-1` schema, `derived.*` pgvector schema, 995 imported posts (`MIG-1`), Cloudinary image rewrites, and working Cloudflare Hyperdrive + KV bindings. Retire the unused second remote Supabase project (`epewqznhtgjirbfeqfrj`) and the separate `growgen-web-testing` Worker.

## Resource Promotion Map

| Resource | Old role | New role | Notes |
| -- | -- | -- | -- |
| Supabase `ckpozotzgubrjbjstvjg` (`aws-0-ap-southeast-1`) | `growgen-testing` | `production` | Keep; optionally rename display name in Supabase Dashboard to `growgen-production` (ref stays `ckpozotzgubrjbjstvjg`). |
| Supabase `epewqznhtgjirbfeqfrj` (`aws-1-ap-southeast-1`) | `growgen-production` | **Delete** | Unused; deleting frees 1 active Supabase Free slot. |
| Cloudflare Hyperdrive `319cee5eca8a4c47a00b2091cff565f3` | `env.testing` | **Top-level** `production` | Already points at `ckpozotzgubrjbjstvjg` (caching disabled). |
| Cloudflare KV `SESSION` `55d3e3f70475477a9eef931679726407` | `env.testing` | **Top-level** `production` | Move into top-level `kv_namespaces`. |
| Cloudflare Worker `growgen-web` | Production placeholder | `production` | Delete separate `growgen-web-testing` Worker once `growgen-web` is live. |
| `EMDASH_TESTING_ENCRYPTION_KEY` | Testing secret | `EMDASH_PRODUCTION_ENCRYPTION_KEY` | **Reuse the existing key** already bound to `ckpozotzgubrjbjstvjg` (do not rotate without re-encrypting `options` / `_plugin_storage`). |

## Important Design Note: Pre-Cutover `noindex` Gate

Previously, `SITE_ENV=testing` kept `next.growgen.xyz` non-indexable (`X-Robots-Tag: noindex, nofollow`, disallow-all `robots.txt`, analytics/ads off), while `SITE_ENV=production` enabled indexing and targeted the `production` deploy environment.

With only `local` and `production`, `next.growgen.xyz` runs on the `production` Worker during `SOAK-1` before `CUT-1`. Decouple indexability / analytics / AdSense from `SITE_ENV` using an explicit fail-closed flag (for example `PUBLIC_SITE_LIVE=true` or `SITE_NOINDEX=true`, defaulting to non-indexable until `CUT-1`), so `SITE_ENV=production` still triggers `rebuild-on-publish` dispatches while `next.growgen.xyz` stays hidden from search engines.

## Acceptance Criteria

- [ ] **Wrangler config (**`apps/web/wrangler.jsonc`**):**
  * Replace top-level `0000...` placeholders with promoted Hyperdrive (`319cee5eca8a4c47a00b2091cff565f3`) and KV `SESSION` (`55d3e3f70475477a9eef931679726407`).
  * Set `"workers_dev": false` and `"preview_urls": false` at top level (`SEC-12`).
  * Remove `env.testing` and `env.admin-testing`.
  * Update `apps/web/scripts/admin/wrangler-lockdown.test.ts` and `apps/web/TEMPLATE_DIFF.md`.
- [ ] **Decouple pre-cutover** `noindex` **/ analytics flag from** `SITE_ENV`**:**
  * Update `apps/web/astro.config.mjs`, `apps/web/scripts/post-build.mjs`, `apps/web/src/pages/robots.txt.ts`, and `apps/web/src/analytics/env.ts` (+ tests) so `production` builds stay fail-closed (`noindex` + disallow-all `robots.txt` + analytics/ads off) until explicitly enabled at `CUT-1`.
- [ ] **GitHub Actions workflows:**
  * `.github/workflows/web-ci.yml`: run unit tests, typecheck, read-only `emdash migrate --check`, build, empty-build guard, and free-tier size guard (`wrangler deploy --dry-run`) against `production` on PRs — **no deploy step on PR**.
  * `.github/workflows/web-deploy.yml`: target `production` only (remove `testing` choice, fallback, and `CLOUDFLARE_ENV=testing` branch).
  * `.github/workflows/web-guards.yml`: remove `keepalive-testing` job and its cron schedule (`backup-production` + nightly `web-deploy` already keep the single production DB active).
- [ ] **Scripts, plugins & admin configs:**
  * `apps/web/src/plugins/rebuild-on-publish/dispatch.ts` (+ tests): allow `"production"` only (`local` / unset skips dispatch).
  * `apps/web/scripts/sync/{lib.mjs,pull.mjs,sync.test.ts}`: drop `testing` from `ENVS`; keep `local` ↔ `production` with `SUPABASE_PRODUCTION_REF` verification and `--yes-production` gate intact.
  * `apps/web/scripts/admin/{lib.mjs,start.mjs,check-build-env.mjs}` + root `package.json`: remove `admin:testing` and `deploy:testing:*` scripts; update local build/dry-run scripts for `production`.
  * `apps/admin/{.env.example,docker-compose.yml}`: remove `testing` examples; document `local` and `production` (`aws-0-...` pooler).
- [ ] **Docs & runbooks:**
  * Update `docs/plan/emdash/AGENT_RULES.md` (rule 7: `local` and `production`), `docs/plan/emdash-migration-plan.md` (add `INF-10`), and runbooks (`supabase.md`, `ci.md`, `backups.md`, `content-sync.md`, `admin.md`, `admin-docker.md`, `deploy-production.md`); remove `deploy-testing.md`.
- [ ] **Owner cloud & secret updates (tracked in** `GON-199`**):**
  * Update repo-root `.env` (`SUPABASE_PRODUCTION_REF=ckpozotzgubrjbjstvjg`, `SUPABASE_PRODUCTION_POOLER_URL`, `SUPABASE_PRODUCTION_DB_PASSWORD`, `EMDASH_PRODUCTION_ENCRYPTION_KEY`) and remove `*_TESTING_*` entries.
  * Update GitHub `production` environment secret `DATABASE_POOLER_URL` to `ckpozotzgubrjbjstvjg` (`aws-0-...`) and delete the GitHub `testing` environment.
  * Set `growgen-web` Worker secrets (`EMDASH_ENCRYPTION_KEY`, `EMDASH_SITE_URL`, optional `GITHUB_DISPATCH_TOKEN`), deploy `growgen-web`, and delete `growgen-web-testing`.
  * Delete unused Supabase project `growgen-production` (`epewqznhtgjirbfeqfrj`) to reclaim 1 Supabase Free slot.
- [ ] **Verification:** `pnpm --filter web exec vitest run`, `pnpm --filter web typecheck`, `pnpm --filter web build`, and `wrangler deploy --dry-run -c dist/server/wrangler.json` all pass.

>>> Agent notes

* Agent: Builder-Infra, Lead
* Decision: Updates **D4** (3 envs → 2 envs: `local` + `production`; current `testing` promoted to `production`) and supersedes remaining second-env bring-up in `INF-3` (`GON-150`).
* Files impacted (audited 2026-11-25):
  * `apps/web/wrangler.jsonc`
  * `apps/web/astro.config.mjs`
  * `apps/web/scripts/post-build.mjs`
  * `apps/web/src/pages/robots.txt.ts`
  * `apps/web/src/analytics/env.ts`
  * `apps/web/src/plugins/rebuild-on-publish/dispatch.ts` (+ tests)
  * `apps/web/scripts/admin/{lib.mjs,start.mjs,check-build-env.mjs,wrangler-lockdown.test.ts}`
  * `apps/web/scripts/sync/{lib.mjs,pull.mjs,sync.test.ts}`
  * `apps/web/TEMPLATE_DIFF.md`
  * `apps/admin/{.env.example,docker-compose.yml}`
  * `.github/workflows/{web-ci.yml,web-deploy.yml,web-guards.yml}`
  * `package.json` (root scripts)
  * `docs/plan/emdash/{AGENT_RULES.md,runbooks/*.md}`
* Reminder on PR CI security (`web-ci.yml`): since PR checks no longer have a throwaway `testing` DB, keep `DATABASE_POOLER_URL` strictly step-scoped to read-only `migrate --check` and `build` (never on forks; see `SEC-03` / `GON-195`). Consider a read-only Postgres role (`SEC-11`) for PR builds if desired.

>>>

---

### GON-203 — Wire EmDash per-entry SEO panel overrides and article metadata in apps/web
- **Status:** Done | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-203/wire-emdash-per-entry-seo-panel-overrides-and-article-metadata-in

## Problem

While `apps/web/src/layouts/Global.astro` already wires `createPublicPageContext()` and `<EmDashHead>` (providing site-wide SEO settings and default meta/OG/Twitter tags), **per-entry SEO panel overrides** (`title`, `description`, `image`, `canonical`, `noIndex`) configured in EmDash Admin (`_emdash_seo`) currently do **not** take effect on prerendered pages in `apps/web`:

1. `getEmDashCollection()` **does not load** `_emdash_seo`**:** EmDash only folds `_emdash_seo` on single-entry `getEmDashEntry()` calls, and `<EmDashHead>`'s automatic `peekSeoPanel` overlay only runs on SSR requests that called `getEmDashEntry()`. Because `apps/web/src/pages/[category]/[year]/[month]/[day]/[slug].astro` is `prerender = true` and loads posts via `getAllPosts()` (`getEmDashCollection("posts")`), `entry.data.seo` is never fetched.
2. **Wrong** `content.id` **passed to** `Global.astro`**:** `apps/web/src/layouts/BlogPost.astro` passes `content={{ collection: "posts", id: entryId }}` where `entryId` is `entry.id` (the slug), whereas EmDash keys `_emdash_seo` and `content` references by `entry.data.id` (the database ULID).
3. `<title>` **is not controlled by** `<EmDashHead>`**:** `apps/web/src/components/BaseHead.astro` renders `<title>{title}</title>` directly; `getSeoMeta()` from `"emdash/seo"` is needed so SEO-panel titles override `<title>` as well as `og:title` / `twitter:title`.
4. **Post pages emit** `website` **instead of** `article` **metadata:** `Global.astro` hardcodes `pageType: "website"` instead of passing `pageType="article"` + `articleMeta` (`publishedTime`, `modifiedTime`, `author`) for `BlogPosting` JSON-LD and `article:*` Open Graph tags.
5. **Static asset caveats (**`noIndex` **in sitemap & redirects):** Because `apps/web` serves static assets with `run_worker_first: false`, EmDash's runtime `/sitemap.xml` and redirect middleware are bypassed; `noIndex` entries are not yet excluded from `@astrojs/sitemap`.

> [!NOTE]
> **Post-migration timing:** Intentionally deferred until after the EmDash migration cutover (`CUT-1` / `CUT-2`) so head/meta tag changes (e.g. `og:type="article"` / `BlogPosting` JSON-LD) do not introduce noise into `MIG-4` legacy HTML parity diffs.

## Scope & Acceptance Criteria

- [ ] Load per-entry `_emdash_seo` metadata at build time for prerendered `posts` (via `getEmDashEntry()` or a batched build-time `_emdash_seo` query) and resolve overrides using `getSeoMeta()` from `"emdash/seo"`.
- [ ] Pass resolved `title`, `pageTitle`, `description`, `image`, `canonical`, and `noindex` into `BlogPost.astro` -> `Global.astro` without duplicating tags emitted by `<EmDashHead>`.
- [ ] Fix `BlogPost.astro` `content` prop to pass the database ULID (`{ collection: "posts", id: dbId, slug: entryId }`).
- [ ] Support `pageType="article"` and `articleMeta` (`publishedTime`, `modifiedTime`, `author`) in `Global.astro` and wire it in `BlogPost.astro` so `<EmDashHead>` emits `og:type="article"`, `article:published_time`, and `BlogPosting` JSON-LD.
- [ ] Exclude entries with `seo.noIndex === true` from `@astrojs/sitemap` generation at build time.
- [ ] *(Optional)* Evaluate enabling `"seo"` in `podcasts.supports` (`apps/web/scripts/schema/apply.mjs` + `podcast/[id].astro`) and generating `dist/client/_redirects` from `_emdash_redirects` at build time.
- [ ] Add unit / build tests verifying that Admin SEO panel overrides (`title`, `description`, `image`, `canonical`, `noIndex`) appear in the rendered post HTML.

>>> Agent notes

### Key file pointers

* `apps/web/src/layouts/Global.astro` — `createPublicPageContext()` + `<EmDashHead>`
* `apps/web/src/components/BaseHead.astro` — `<title>` and `noindex` meta tag (ensure no duplicate `<meta name="robots">` when both `BaseHead` and `EmDashHead` see `noIndex`)
* `apps/web/src/layouts/BlogPost.astro` — post layout passing `content` and SEO props to `Global.astro`
* `apps/web/src/pages/[category]/[year]/[month]/[day]/[slug].astro` — prerendered post route
* `apps/web/src/lib/content.ts` — `mapPost()` (`entry.data.id` ULID vs `entry.id` slug) and `getAllPosts()`
* `apps/web/astro.config.mjs` — `@astrojs/sitemap` filter
* EmDash internals reference: `node_modules/emdash/src/seo/index.ts` (`getSeoMeta`), `node_modules/emdash/src/loader.ts` (`foldedSeoSelect` only on `loadEntry`), `node_modules/emdash/src/page/seo-contributions.ts` (`generateBaseSeoContributions`)

>>>

---

### GON-204 — [DATA-2] Apply MIG-3 gallery/podcasts and the embedding backfill to production
- **Status:** Done | **Milestone:** E3: Content migration | **Labels:** claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to

The production database (`ckpozotzgubrjbjstvjg`, which was testing until INF-10) has the 995 posts but **no gallery images or podcast episodes yet**. It also has no Workers AI embeddings. So far MIG-3 ([GON-164](https://linear.app/gongbaodd/issue/GON-164/mig-3-import-gallery-and-podcasts-into-emdash-and-update-fetch-podcast)) and PORT-8b part 2 ([GON-175](https://linear.app/gongbaodd/issue/GON-175/port-8b-workers-ai-embeddings-appscolorize-worker-and-svg-trace)) have only run against `local`.

Without this, a production build fails its empty-data guard, or ships an empty gallery and podcast page.

## Steps (an agent runs them after the owner confirms the production write)

1. `pnpm --filter web derive:migrate` against production. This creates or updates the `derived` schema and is idempotent.
2. `node apps/web/scripts/import/mig3/import.mjs` against the production admin. The import is idempotent and keyed by slug or id.
3. `pnpm --filter web derive:seed:media` to fill the trace and colour caches for the gallery.
4. Build with `CF_ACCOUNT_ID` and `CF_AI_TOKEN` set, so derive backfills the Workers AI embeddings. That is about 1,145 items, roughly 2.2k neurons, well under the free 10k/day.
5. Check that derive reports 150 episodes and 75 gallery images, and that its "0 missing" counts are 0.

## Done when

* A production build passes the empty-data guard.
* `/podcast`, `/gallery` and `/umap` match the local build.

>>> Agent notes

* Blocked by: INF-10 ([GON-202](https://linear.app/gongbaodd/issue/GON-202/inf-10-collapse-environments-to-local-production-promote-current)) merged, and the owner's `.env` updated to the production ref ([GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) §2).
* Production write: ask the owner before each run (AGENT_RULES).
* Runbook: `docs/plan/emdash/runbooks/data.md`.

>>>

---

### GON-206 — [CHORE-1] Prune stale agent worktrees and branches
- **Status:** Done | **Priority:** Low | **Created:** 2026-11-25 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-206/chore-1-prune-stale-agent-worktrees-and-branches

More than 20 agent worktrees are left under `.claude/worktrees/`, and the Gemini swarm has its own under `~/.gemini/antigravity-cli/worktrees/`. Many of their branches (`emdash/*`, `fix/*`, `review/*`) are already merged into `feat/emdash`. Some Gemini worktrees point at refs that were moved, such as INF-9 and CMS-2. They need a `git reset --hard` before agy reuses them.

## Done when

* For each worktree: if its branch is fully merged into `feat/emdash` and it has no uncommitted changes, remove it with `git worktree remove --force`, because the submodule blocks a plain remove. Then delete the branch.
* Unmerged or dirty worktrees are listed for the owner and not deleted.
* Nothing under `src/content` and no user files are touched.

---

### GON-208 — [INF-10b] Delete the old Supabase production project and rename testing to production
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Improvement | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-208/inf-10b-delete-the-old-supabase-production-project-and-rename-testing

## Why this is still open

[GON-202](<https://linear.app/gongbaodd/issue/GON-202/inf-10-collapse-environments-to-local-production-promote-current>) (INF-10) is **Done**, but it only changed repo config, workflows, and docs. Its report says no Supabase projects were touched. The dashboard half was deferred to [GON-199](<https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns>) §2 and is still unchecked.

Checked with `supabase projects list` on 2026-11-26. Both active projects are still there, with the old names:

| Display name | Ref | Region | What INF-10 decided |
| -- | -- | -- | -- |
| `growgen-testing` (currently linked) | `ckpozotzgubrjbjstvjg` | ap-southeast-1 (`aws-0`) | **Keep.** This is production. Rename the display name to `growgen-production`. The ref does not change. |
| `growgen-production` | `epewqznhtgjirbfeqfrj` | ap-southeast-1 (`aws-1`) | **Delete.** Unused old production. Deleting it frees the second Supabase Free active slot. |

Org `giwrismyariookakffxk`. The paused project `map` (eu-west-1) must stay paused. The Free plan allows 2 active projects.

## Do this

1. Confirm nothing live still points at `epewqznhtgjirbfeqfrj`:
   * Repo-root `.env` `SUPABASE_PRODUCTION_REF` is `ckpozotzgubrjbjstvjg` (or set it before deleting).
   * GitHub `production` secret `DATABASE_POOLER_URL` uses the `aws-0` pooler for `ckpozotzgubrjbjstvjg`.
   * Hyperdrive `319cee5eca8a4c47a00b2091cff565f3` already points at `ckpozotzgubrjbjstvjg`.
2. Rename `ckpozotzgubrjbjstvjg` to `growgen-production` in [General settings](<https://supabase.com/dashboard/project/ckpozotzgubrjbjstvjg/settings/general>). Do not recreate the project.
3. Delete `epewqznhtgjirbfeqfrj` from the bottom of [its General settings](<https://supabase.com/dashboard/project/epewqznhtgjirbfeqfrj/settings/general>). Type the project name `growgen-production` only after step 2, so the name you type is the **old** project, not the one you just renamed. If the dashboard still shows the old name on `epewqznhtgjirbfeqfrj`, delete that one. The ref is the check: delete `epewqznhtgjirbfeqfrj`, never `ckpozotzgubrjbjstvjg`.
4. Run `supabase projects list` again. Expect one active project: `growgen-production` / `ckpozotzgubrjbjstvjg`. Re-run `supabase link --project-ref ckpozotzgubrjbjstvjg` so local `supabase/.temp/linked-project.json` updates its cached name from `growgen-testing` to `growgen-production`.
5. Update `docs/plan/emdash/runbooks/supabase.md` so the production row says display name `growgen-production`, and drop the "old production, to be deleted" row.
6. Check off the matching line in [GON-199](<https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns>) §2 ("Delete the unused Supabase project `epewqznhtgjirbfeqfrj`").

## Out of scope

GitHub `testing` environment, `growgen-web` deploy, and deleting `growgen-web-testing` stay on [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) §2. They are separate from these two Supabase projects.

## Done when

- [X] `supabase projects list` shows only `ckpozotzgubrjbjstvjg`, named `growgen-production`.
- [X] `epewqznhtgjirbfeqfrj` is gone.
- [X] The paused `map` project was not resumed or deleted.
- [X] `runbooks/supabase.md` matches the dashboard.
- [X] The [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) checkbox for this delete is checked.

---

### GON-209 — [OWNER-1] DB least-privilege roles, target fingerprint & push feat/emdash
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Parent:** GON-199 | **Labels:** Improvement | **Priority:** Urgent | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-209/owner-1-db-least-privilege-roles-target-fingerprint-and-push
- **Links/PRs:** [[DO NOT MERGE] GON-209 bootstrap: run web-ci on feat/emdash HEAD](https://github.com/gongbaodd/blog.gongbushang.com/pull/196)

Immediate owner tasks that unblock GitHub Actions CI, least-privilege backups, PR read-only builds, and automated migrations. Split from [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) (§2.1, §2.6, §4.1).

## Checklist

- [X] ~~**1. Fix remaining mismatch in repo-root**~~ `~~.env~~`\~\~ — done (`~~~~SUPABASE_PRODUCTION_REF=ckpozotzgubrjbjstvjg~~~~`, removed `~~~~GROWGEN_TESTING_SETUP_TOKEN~~~~`).\~\~
- [X] ~~**2. Confirm**~~ `~~GITHUB_DISPATCH_TOKEN~~` \~\~**PAT scope & expiry** — verified 2026-11-26 (expires \~\~`~~~~2027-11-26~~~~`).
- [X] **3. Create least-privilege backup role** `growgen_backup` **& save** `BACKUP_DATABASE_URL` *(note:* `BACKUP_AGE_RECIPIENT` *is already set in* `Production`*)*:

  ```bash
  set -a; . ./.env; set +a
  PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
    psql "$SUPABASE_PRODUCTION_POOLER_URL" -v ON_ERROR_STOP=1 -f supabase/roles/growgen_backup.sql
  # Expect verification row: t | t | f | f | t | f
  openssl rand -hex 32   # copy password (URL-safe hex), then set client-side so it never enters argv/logs:
  PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
    psql "$SUPABASE_PRODUCTION_POOLER_URL" -c '\password growgen_backup'
  gh secret set BACKUP_DATABASE_URL --env production
  # Paste at prompt: postgresql://growgen_backup.ckpozotzgubrjbjstvjg:<hex-password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
  ```
- [X] **4. Create read-only PR CI role** `growgen_ci_readonly`**, verify, & point** `ci-readonly` **at it** *(re-run* `growgen_ci_readonly.sql` *once more after DATA-2* `derive:migrate` *so* `derived.*` *tables are granted too)*:

  ```bash
  set -a; . ./.env; set +a
  PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
    psql "$SUPABASE_PRODUCTION_POOLER_URL" -v ON_ERROR_STOP=1 -f supabase/roles/growgen_ci_readonly.sql
  # Expect verification row: t | f | f | f | t | f | f | f | f
  openssl rand -hex 32   # copy password, then set client-side:
  PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
    psql "$SUPABASE_PRODUCTION_POOLER_URL" -c '\password growgen_ci_readonly'
  CI_READONLY_URL="postgresql://growgen_ci_readonly.ckpozotzgubrjbjstvjg:<hex-password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres"
  PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
    psql "$CI_READONLY_URL" -v ON_ERROR_STOP=1 -f supabase/roles/check_ci_readonly.sql
  # Must print: ci-readonly ok
  gh secret set DATABASE_POOLER_URL --env ci-readonly --body "$CI_READONLY_URL"
  unset CI_READONLY_URL
  ```
- [X] **5. Set** `EMDASH_TARGET_FINGERPRINT` **variable in GitHub** `Production` *(*`apply_migrations` *in* `web-deploy` *fails closed until set)*:

  ```bash
  set -a; . ./.env; set +a
  (cd apps/web && CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="$SUPABASE_PRODUCTION_POOLER_URL" \
    pnpm exec emdash migrate --from-config --status)
  # Confirm printed host is aws-0-ap-southeast-1.pooler.supabase.com, then copy "Target fingerprint":
  gh variable set EMDASH_TARGET_FINGERPRINT --env production --body "<target-fingerprint>"
  ```
- [X] **6. Push** `feat/emdash` **and check first CI runs:**

  ```bash
  git status -sb
  git push -u origin feat/emdash
  ```
  * Check [`admin-ci`](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/admin-ci.yml>) and trigger/check [`web-ci`](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/web-ci.yml>) (`gh workflow run web-ci.yml --ref feat/emdash` — confirm `migrate --check`, `Build`, `Empty-build guard`, and `URL parity` pass).

---

### GON-210 — [OWNER-2] Seed production data (DATA-2) & switch next.growgen.xyz to growgen-web Worker
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Parent:** GON-199 | **Labels:** Improvement, human | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-210/owner-2-seed-production-data-data-2-and-switch-nextgrowgenxyz-to

Populate `derived.*` + podcasts/gallery/embeddings on production (`ckpozotzgubrjbjstvjg`) and move `next.growgen.xyz` off `growgen-web-testing` onto the production `growgen-web` Cloudflare Worker. Split from [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) (§4.3, §2.3).

## 1. Seed production data — approve / run DATA-2 ([GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to))

* Confirm `.env` has `SUPABASE_PRODUCTION_REF=ckpozotzgubrjbjstvjg`, `SUPABASE_PRODUCTION_POOLER_URL`, `CF_ACCOUNT_ID`, and `CF_AI_TOKEN`.
* Either reply/approve [GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to) for an agent to execute, or run directly:
  - [X] `CLOUDFLARE_HYPERDRIVE_LOCAL_CONNECTION_STRING_HYPERDRIVE="$SUPABASE_PRODUCTION_POOLER_URL" pnpm --filter web derive:migrate` (`derived` schema + `pgvector`).
  - [X] `node apps/web/scripts/import/mig3/import.mjs --url <prod-admin-url>` (imports 150 podcast episodes + 75 gallery items; idempotent).
  - [X] `pnpm --filter web derive:seed -- --write` and `pnpm --filter web derive:seed:media -- --write` (seeds legacy hints + 75 frozen gallery SVG traces before first build).
  - [X] `pnpm deploy:production:build` (backfills \~1,145 Workers AI `@cf/qwen/qwen3-embedding-0.6b` vectors, \~2.2k of 10k free daily neurons; verify `0 missing`).
  - [X] **Re-apply RLS lockdown & CI read-only grants** now that `derived.*` tables exist:

    ```bash
    set -a; . ./.env; set +a
    PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
      psql "$SUPABASE_PRODUCTION_POOLER_URL" -v ON_ERROR_STOP=1 -f supabase/migrations/20261125020000_lockdown_public_rls.sql
    PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
      psql "$SUPABASE_PRODUCTION_POOLER_URL" -v ON_ERROR_STOP=1 -f supabase/roles/growgen_ci_readonly.sql
    ```

## 2. Move `next.growgen.xyz` to the `growgen-web` Worker

*(Follow this exact order to minimize the custom-domain switch gap; if switching before DATA-2 finishes, pass* `ALLOW_EMPTY_DATA=1` *to the build and redeploy right after DATA-2.)*

- [X] **Build & dry-run locally first** (temporarily move `apps/web/.dev.vars` aside if `check-build-env.mjs` flags a local Hyperdrive override; ensure `PUBLIC_SITE_LIVE` is unset):

  ```bash
  pnpm deploy:production:build
  pnpm deploy:production:dry-run
  ```
- [X] **Set** `growgen-web` **secrets** from `apps/web` (or in [Cloudflare `growgen-web` Settings](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web/production/settings>)):

  ```bash
  cd apps/web
  pnpm exec wrangler secret put EMDASH_ENCRYPTION_KEY -c wrangler.jsonc   # paste EMDASH_PRODUCTION_ENCRYPTION_KEY (do NOT rotate)
  pnpm exec wrangler secret put EMDASH_SITE_URL -c wrangler.jsonc         # paste: https://next.growgen.xyz
  # Optional (lets cron-scheduled posts dispatch GitHub rebuilds immediately):
  pnpm exec wrangler secret put GITHUB_DISPATCH_TOKEN -c wrangler.jsonc
  ```
- [X] **Detach** `next.growgen.xyz` **from** `growgen-web-testing`**:** open [`growgen-web-testing` → Settings → Domains & Routes](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen-web-testing/production/settings>) and remove `next.growgen.xyz`.
- [X] **Immediately deploy** `growgen-web` (`wrangler.jsonc` attaches `next.growgen.xyz` and sets `PUBLIC_SITE_LIVE: "false"`):

  ```bash
  cd apps/web && pnpm exec wrangler deploy -c dist/server/wrangler.json
  ```
- [X] **Verify live responses & CPU:**

  ```bash
  curl -sI https://next.growgen.xyz/ | grep -iE 'HTTP/|x-robots-tag'             # 200 + x-robots-tag: noindex, nofollow
  curl -fsSL https://next.growgen.xyz/robots.txt                                 # User-agent: * / Disallow: /
  curl -s -o /dev/null -w "%{http_code}\n" https://next.growgen.xyz/_emdash/admin # 404
  curl -fsSL https://next.growgen.xyz/ | grep -iE 'mixpanel|adsbygoogle' || echo "OK: no analytics/ads"
  ```

  Open [https://next.growgen.xyz/](<https://next.growgen.xyz/>) and a post in the browser, and check `cd apps/web && pnpm exec wrangler tail` for clean CPU usage. *(Rollback if needed: detach from* `growgen-web` *and re-attach to* `growgen-web-testing` *deployment* `2027c095`*.)*
- [X] **Clean up after a few good days:** delete `growgen-web-testing` in [Cloudflare Workers & Pages](<https://dash.cloudflare.com/?to=/:account/workers-and-pages>).

---

### GON-211 — [OWNER-3] Verify nightly backup-production & run .tar.age decrypt/restore drill
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Parent:** GON-199 | **Labels:** Improvement, human | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore

Verify the encrypted `pg_dump` backup workflow (which also serves as the nightly keep-alive preventing Supabase Free from pausing after 7 idle days) and rehearse a full `.tar.age` restore into local Supabase. Split from [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) (§2.5, §3.7).

## Checklist

- [X] **1. Trigger** `web-guards.yml` **manually & verify both jobs pass:**
  * *(OWNER-1 configured* `growgen_backup` *and* `BACKUP_DATABASE_URL`*. The workflow is on* `master` *since PR* [gongbaodd/blog.gongbushang.com#197](https://linear.app/gongbaodd/review/featemdash-f0157594f4a1)*.)*

  ```bash
  gh workflow run web-guards.yml --ref master
  ls 
  gh run view <run-id> --log
  ```
  * Confirm `backup-production` passes with **no "owner role" warning**, `production-db-backup` artifact is uploaded (`> 1 KB`), and `cloudinary-usage` passes.
- [X] **2. Rehearse** `.tar.age` **decrypt & restore into local Supabase:**

  ```bash
  mkdir -p /tmp/growgen-restore && chmod 700 /tmp/growgen-restore
  gh run download <run-id> -n production-db-backup -D /tmp/growgen-restore
  (umask 077; age -d -i ~/growgen-backup.agekey /tmp/growgen-restore/growgen-production-*.tar.age \
    | tar -C /tmp/growgen-restore -xf - db.dump options.csv)
  mv /tmp/growgen-restore/db.dump /tmp/growgen-restore/restore.dump
  pg_restore --version                                      # must be >= 17 (brew install libpq if needed)
  pg_restore --list /tmp/growgen-restore/restore.dump | wc -l
  pnpm db:start
  pg_restore --clean --if-exists --no-owner --no-privileges \
    -d "postgresql://postgres:postgres@127.0.0.1:54322/postgres" /tmp/growgen-restore/restore.dump
  psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -v ON_ERROR_STOP=1 \
    -c "\copy public.options from '/tmp/growgen-restore/options.csv' with (format csv, header)"
  # Verify secrets excluded (expect 0) and content restored (posts ~995+, auth_tokens 0):
  psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -tAc \
    "select count(*) from public.options where name in ('emdash:preview_secret', 'emdash:ip_salt') or name like 'plugin:%'"
  psql "postgresql://postgres:postgres@127.0.0.1:54322/postgres" -tAc \
    "select (select count(*) from public.ec_posts), (select count(*) from public.media), (select count(*) from public.auth_tokens)"
  rm -rf /tmp/growgen-restore
  ```
- [X] **3. Record the restore drill** in `docs/plan/emdash/runbooks/backups.md` (§5) *(remember: after any real production restore, plugin settings must be re-entered and API tokens re-issued)*.
- [X] **4. Confirm the first scheduled nightly run (**`03:41 UTC`**) passes.** `web-guards.yml` has been on `master` since 2026-11-26. This must pass before the soak ([GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz)) starts. ([`web-guards` runs](<https://github.com/gongbaodd/blog.gongbushang.com/actions/workflows/web-guards.yml>)).

---

### GON-212 — [OWNER-4] Docker admin, Cloudflare Access, passkeys & MIG-7 production catch-up
- **Status:** Done | **Milestone:** E2: CMS model and media | **Parent:** GON-199 | **Labels:** Improvement, human | **Priority:** Medium | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-212/owner-4-docker-admin-cloudflare-access-passkeys-and-mig-7-production
- **Links/PRs:** [feat(admin): in-container Cloudflare Tunnel for the Altare admin (GON-230)](https://github.com/gongbaodd/blog.gongbushang.com/pull/201), [Emdash/gon 212 altare](https://github.com/gongbaodd/blog.gongbushang.com/pull/199)

Set up the Dockerized `apps/admin` container (locally, and online on Altare behind Cloudflare Access at `admin.growgen.xyz`), enroll WebAuthn passkeys, and run the MIG-7 production content catch-up. Split from [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) (§2.6 Docker rebuild, §4.2, §4.4, §5).

## 1. Local Docker admin (INF-9)

- [X] **Local Supabase on the right project** (2026-11-26). `supabase/config.toml` uses `project_id = "growgen"` → container/volume `supabase_db_growgen`. An older `supabase_db_blog.gongbushang.com` container held port 54322 and the caught-up local content; it was stopped (`supabase stop --project-id blog.gongbushang.com`, volume kept) and its volume copied into `supabase_db_growgen`. Verified: 999 posts, 76 gallery items, 1 admin user.
  * If `pnpm db:start` fails with `Bind for 0.0.0.0:54322 failed: port is already allocated`, run `docker ps` — a second local Supabase project is on the port. Don't just start a fresh `growgen` DB: it comes up empty (migrations only).
- [X] `apps/admin/.env` **created** from `.env.example` (`SITE_ENV=local`, `DATABASE_URL=...host.docker.internal:54322...`, `EMDASH_SITE_URL=http://localhost:4322`).
- [X] **Image built & container up**: `docker build -f apps/admin/Dockerfile -t growgen-emdash-admin .` and `(cd apps/admin && docker compose up --build -d)` succeed; `DB IDENTITY: SITE_ENV=LOCAL -> host.docker.internal:54322/postgres`; `curl -fsS http://127.0.0.1:4322/healthz` → `{"ok":true}`.
- [X] **Set** `EMDASH_ENCRYPTION_KEY` in `apps/admin/.env` *(optional for local)*. No local key has ever existed: `pnpm admin:local` reads `EMDASH_LOCAL_ENCRYPTION_KEY` from repo-root `.env`, falling back to `EMDASH_ENCRYPTION_KEY` in `apps/web/.dev.vars`, and neither is set, so the local DB has run without one. Leave it empty (encrypted plugin settings unavailable) or generate one with `pnpm --filter web exec emdash secrets generate` and add it to both `apps/admin/.env` and repo-root `.env` as `EMDASH_LOCAL_ENCRYPTION_KEY`. Never use the production key locally.
- [X] **Register a local passkey.** The local DB already has 1 admin user but **0 passkeys** (`public.credentials`), and `emdash:setup_complete = true`, so the `SETUP_TOKEN` wizard does not apply. Instead: stop the Docker admin, run `pnpm admin:local` (dev server, dev-bypass login — local DB only), open `http://localhost:4322/_emdash/admin`, add a passkey, `pnpm admin:stop`.
- [X] **Sign in on the Docker admin** with that passkey at [http://localhost:4322/\_emdash/admin](<http://localhost:4322/_emdash/admin>) (`localhost`, **not** `127.0.0.1`, so the WebAuthn RP ID matches). Stop when done: `(cd apps/admin && docker compose down)`.

## 2. Online admin on Altare at `admin.growgen.xyz` (realigned 2026-11-26)

Goal: one container on Altare, managed from [console.altare.gg](<https://console.altare.gg>), reachable at `https://admin.growgen.xyz` behind Cloudflare Access. Altare can't serve a custom domain over HTTPS (IP:port only), so the hostname reaches the container through a **Cloudflare Tunnel run inside the admin container** (`CF_TUNNEL_TOKEN`, decided in [GON-230](https://linear.app/gongbaodd/issue/GON-230/owner-decide-how-admingrowgenxyz-reaches-the-altare-container-no-https)). The admin also checks the Access JWT itself (`CF_ACCESS_AUD`). Runbook: `docs/plan/emdash/runbooks/admin-docker.md` §3.

- [X] **Publish the image.** Merge the `admin-image` workflow, then `gh workflow run admin-image.yml --ref feat/emdash` → `ghcr.io/gongbaodd/growgen-admin:latest`. Once, make the GHCR package **public** (GitHub → Packages → growgen-admin → Package settings). The image holds no secrets.
- [X] **Cloudflare Access** (Zero Trust → Access → Applications): Self-hosted app on `admin.growgen.xyz`, Allow only the owner. Copy the team domain and AUD.
- [X] **Altare service** from image `ghcr.io/gongbaodd/growgen-admin:latest`, port `4322`, health check `/healthz`. Enter the secrets **only in Altare's env vars** (owner holds them; never in the image, repo or GitHub):

  ```ini
  SITE_ENV=production
  ADMIN_CONFIRM_PRODUCTION=yes
  HOST=0.0.0.0
  SUPABASE_PRODUCTION_REF=ckpozotzgubrjbjstvjg
  DATABASE_URL=postgresql://postgres.ckpozotzgubrjbjstvjg:<password>@aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
  EMDASH_ENCRYPTION_KEY=<exact EMDASH_PRODUCTION_ENCRYPTION_KEY>
  EMDASH_SITE_URL=https://admin.growgen.xyz
  CF_ACCESS_TEAM_DOMAIN=gongbaodd.cloudflareaccess.com
  CF_ACCESS_AUD=<access-application-aud-tag>
  CLOUDINARY_CLOUD_NAME=...
  CLOUDINARY_API_KEY=...
  CLOUDINARY_API_SECRET=...
  GITHUB_DISPATCH_TOKEN=github_pat_...
  GITHUB_DISPATCH_REPO=gongbaodd/blog.gongbushang.com
  SETUP_TOKEN=
  ```
- [X] **Tunnel** ([GON-230](https://linear.app/gongbaodd/issue/GON-230/owner-decide-how-admingrowgenxyz-reaches-the-altare-container-no-https)): create a Cloudflared tunnel in Zero Trust, add the public hostname `admin.growgen.xyz` → `http://localhost:4322` (this creates the DNS record), and set `CF_TUNNEL_TOKEN` in Altare. Don't use Altare's "Connect a domain".
- [X] **Verify:** Altare logs show `DB IDENTITY: SITE_ENV=production -> aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres`; `https://admin.growgen.xyz/_emdash/admin` prompts for Access; the raw Altare URL `/_emdash/admin` returns **403**.

## 3. Passkeys & author role ([GON-159](https://linear.app/gongbaodd/issue/GON-159/cms-3-passkey-admin-enrollment-on-production-author-role))

- [X] Enroll passkeys & configure Author role:
  1. Enroll on `https://admin.growgen.xyz/_emdash/admin` and/or local `http://localhost:4322/_emdash/admin` (**never** on `next.growgen.xyz`).
  2. **First-time DB bootstrap only:** if no admin user exists yet, set a random `SETUP_TOKEN`, visit `<EMDASH_SITE_URL>/_emdash/admin/setup?setup_token=<SETUP_TOKEN>`, register your passkey, then **unset** `SETUP_TOKEN` **and restart**; verify `<EMDASH_SITE_URL>/_emdash/admin/setup` returns `404` (after Access).
  3. **Second origin (**`localhost` **↔** `admin.growgen.xyz`**):** generate an invite/recovery link from the enrolled origin to enroll a passkey for the second RP ID.
  4. Register **at least 1 backup passkey** (hardware key or synced passkey) and configure/verify the **Author** role & byline.

## 4. Production content catch-up — MIG-7 ([GON-192](https://linear.app/gongbaodd/issue/GON-192/mig-7-migrate-new-content-updates-from-master-branch-into-emdash))

*(Local is already caught up on* `feat/emdash`*:* `999` *posts,* `76` *gallery items. Run on production after DATA-2 & admin setup.)*

- [X] Run MIG-7 catch-up against production:
  1. Read-only preflight check:

     ```bash
     set -a; . ./.env; set +a
     PGSSLMODE=verify-full PGSSLROOTCERT=apps/web/scripts/certs/prod-ca-2021.crt \
     psql "$SUPABASE_PRODUCTION_POOLER_URL" -X -v ON_ERROR_STOP=1 <<'SQL'
     begin transaction read only;
     select slug, status from ec_posts where slug = '2026-11-25-gameplay-atlas' and deleted_at is null;
     select count(*) filter (where body_md like '%sinaimg%') as sinaimg_bodies,
            count(*) filter (where body_md like '%res.cloudinary.com%') as cloudinary_bodies,
            count(*) as posts from ec_posts where deleted_at is null;
     select count(*) as gallery, count(*) filter (where slug = '11-25-beijing') as beijing
     from ec_gallery where deleted_at is null;
     rollback;
     SQL
     ```

     *(*`gameplay-atlas` *row returned →* `--base 4893092b`*, else* `--base b7d0c04`*;* `~4 | 377` *→* `--rewrite map`*.)*
  2. Create a temporary EmDash API token in production Docker admin (**Settings → API tokens**), export credentials, dry-run, and write:

     ```bash
     read -rs CF_ID; read -rs CF_SECRET; read -rs EMDASH_TOKEN; export EMDASH_TOKEN
     export EMDASH_HEADERS="$(printf 'CF-Access-Client-Id: %s\nCF-Access-Client-Secret: %s' "$CF_ID" "$CF_SECRET")"
     ADMIN="https://admin.growgen.xyz"   # or http://localhost:4322 if running prod Docker admin locally
     git submodule update --init src/content
     node apps/web/scripts/import/mig7/catchup.mjs --dry-run --rewrite map --url "$ADMIN" --base 4893092b --target 6973805
     node apps/web/scripts/import/mig7/catchup.mjs --write --rewrite map --yes-production --url "$ADMIN" --base 4893092b --target 6973805
     ```
  3. Revoke the temporary API token, `unset EMDASH_TOKEN EMDASH_HEADERS CF_ID CF_SECRET`, run `pnpm deploy:production:build && pnpm --filter web parity` (expect `0 missing`), trigger `gh workflow run web-deploy.yml --ref feat/emdash -f environment=production`, and mark [GON-192](https://linear.app/gongbaodd/issue/GON-192/mig-7-migrate-new-content-updates-from-master-branch-into-emdash) **Done**.

---

### GON-214 — [OWNER-6] Go live: switch growgen.xyz to growgen-web (CUT-1)
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Parent:** GON-183 | **Labels:** Improvement, human | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1

This is the owner's half of CUT-1. Run it after the soak ([GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz)) passes and the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) config PR is approved. Follow the CUT-1 runbook in `docs/plan/emdash/runbooks/deploy-production.md`. The list below is a summary.

## Checklist

- [X] **1. Analytics and ads variables** (these were in [GON-213](https://linear.app/gongbaodd/issue/GON-213/owner-5-pre-soak-analyticsads-vars-legacy-freeze-and-2-week-soak-on)). Set them in the GitHub `production` environment. They stay inert until step 4:

  ```bash
  gh variable set PUBLIC_MIXPANEL_TOKEN --env production --body "<token>"
  gh variable set PUBLIC_MIXPANEL_API_HOST --env production --body "https://api-eu.mixpanel.com"
  gh variable set PUBLIC_ADSENSE_ENABLED --env production --body "<true|false>"
  gh variable set PUBLIC_ADSENSE_CONSENT_READY --env production --body "<true|false>"
  gh variable set PUBLIC_ADSENSE_SLOT_ID --env production --body "<slot>"
  ```
- [X] **2. Preflight.** Turn off the EmDash **staging** option (admin → Settings). Run the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) preflight and make sure it passes.
- [X] **3. Site URL.** In `apps/web`, run `pnpm exec wrangler secret put EMDASH_SITE_URL -c wrangler.jsonc` and enter `https://growgen.xyz`. Then merge the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) config PR.
- [X] **4. Go-live flag.** Run `gh variable set PUBLIC_SITE_LIVE --env production --body "true"`. Use exactly that lowercase string.
- [X] **5. Switch the domain.** In Cloudflare, detach `growgen.xyz` from the legacy `growgen` Worker. Leave that Worker deployed so you can roll back. Then run `gh workflow run web-deploy.yml -f environment=production`, so `growgen-web` claims `growgen.xyz`.
- [X] **6. Smoke test.** Run the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight-redirect) smoke script. Check by hand: `curl -sI https://growgen.xyz/` returns 200 with no `noindex`. `/robots.txt` allows indexing and lists the sitemap. `/_emdash/admin` returns 404. Also check posts, `/podcast/`, `/gallery/`, `/umap/`, `/rss.xml`, search, and the Mixpanel consent opt-in and opt-out.
- [X] **7. [next.growgen.xyz](<http://next.growgen.xyz>).** Once step 6 passes, detach `next.growgen.xyz` from `growgen-web` and delete its DNS record. It is retired, with no redirect.
- [X] **8. Search and ads.** In Google Search Console, check `growgen.xyz` and submit `https://growgen.xyz/sitemap-index.xml`. Check that AdSense still lists `growgen.xyz` and that `ads.txt` resolves.
- [ ] Write the cutover date and time here. CUT-2 ([GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-legacy-src-retired-packages-content-submodule-and-legacy)) follows on the same day, 2026-11-30 (owner decision 2026-11-26, replacing the old 7-day wait). Once [GON-215](https://linear.app/gongbaodd/issue/GON-215/owner-7-delete-the-legacy-growgen-and-growgen-web-testing-workers) deletes the legacy `growgen` Worker, the rollback below no longer works.

> **Rollback:** Detach `growgen.xyz` from `growgen-web`. Re-attach it to the legacy `growgen` Worker. Then run `gh variable set PUBLIC_SITE_LIVE --env production --body "false"` and run `web-deploy` again.

---

### GON-215 — [OWNER-7] Delete the legacy growgen and growgen-web-testing Workers, archive the content repo (CUT-2)
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Parent:** GON-184 | **Labels:** Improvement, human | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-215/owner-7-delete-the-legacy-growgen-and-growgen-web-testing-workers

These are the owner's steps for CUT-2 ([GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule)). Do them on **2026-11-30, the same day as CUT-1** (owner decision 2026-11-26, replacing the old 7-day wait), after the go-live smoke test passes ([GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1)). The legacy `growgen` Worker is the only rollback path, so delete it last. After that, rolling back means redeploying the legacy site from git.

The old optional CWV benchmark (QA-3) is dropped: [GON-180](https://linear.app/gongbaodd/issue/GON-180/qa-3-lighthouse-and-core-web-vitals-parity-check) is Done.

## Checklist

- [X] Confirm `growgen.xyz` is healthy after go-live: smoke test passed, a publish rebuild works, and `robots.txt` allows indexing.
- [X] Approve the [GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule) PR.
- [X] In Cloudflare Workers & Pages, delete the legacy `growgen` Worker and the unused `growgen-web-testing` Worker. Remove any Git integration still connected to the legacy Worker.
- [X] Archive `gongbaodd/gongbaodd.github.io` (the `astro` content repo) as read-only on GitHub.
- [X] Confirm that `next.growgen.xyz` no longer resolves. It was retired in [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1) step 7.

---

### GON-216 — Add GITHUB_DISPATCH_TOKEN expiration reminder to admin service dashboards
- **Status:** Done | **Milestone:** E1: Environments and infrastructure | **Labels:** Feature | **Priority:** Medium | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-216/add-github-dispatch-token-expiration-reminder-to-admin-service

## Problem

`GITHUB_DISPATCH_TOKEN` (the fine-grained GitHub PAT used by `apps/admin` to trigger `repository_dispatch` rebuilds on publish) has an explicit expiration date (**currently** `2027-11-26` per `SEC-08` / [GON-198](https://linear.app/gongbaodd/issue/GON-198/sec-0615-pre-cutover-security-hardening-admin-access-jwt-tls-ca)). When it expires, publishing posts in EmDash silently stops triggering GitHub Actions deploys (falling back only to the nightly schedule) unless the owner remembers to rotate it beforehand.

## Goal

Extend the **Service dashboards** admin plugin (`apps/admin/src/dashboards/`, added in [GON-201](https://linear.app/gongbaodd/issue/GON-201/add-external-saas-dashboards-section-to-admin-site)) so the EmDash admin displays the `GITHUB_DISPATCH_TOKEN` expiration date and warns clearly before (and after) it expires.

## Requirements & Acceptance Criteria

- [ ] **Expiration source (no secret leakage):**
  * Support runtime env var `GITHUB_DISPATCH_TOKEN_EXPIRES_AT` (`YYYY-MM-DD`, currently `2027-11-26`) documented in `apps/admin/.env.example` (required by `pnpm --filter admin check:secrets`).
  * *(Optional enhancement)* Also read/cache GitHub's `github-authentication-token-expiration` HTTP response header when `rebuild-on-publish` calls the GitHub API (or on a one-time startup check in `production`), using `GITHUB_DISPATCH_TOKEN_EXPIRES_AT` as fallback/override. Never expose `GITHUB_DISPATCH_TOKEN` itself in any Block Kit payload or bundle.
- [ ] **Reminder states & thresholds:**
  * **Healthy (**`> 30` **days remaining):** Show a quiet status line on `/dashboards` (e.g. `GITHUB_DISPATCH_TOKEN: expires 2027-11-26 (N days left)`) with a link to [GitHub Fine-grained PATs](<https://github.com/settings/personal-access-tokens>); keep the main dashboard widget compact/uncluttered (or show a subtle context line).
  * **Expiring soon (**`1–30` **days remaining):** Render a prominent warning block at the top of **both** the main admin dashboard widget (`dashboardWidget`) and `/dashboards` (`dashboardPage`), e.g. `⚠️ GITHUB_DISPATCH_TOKEN expires on YYYY-MM-DD (in N days)` with a **Rotate token** button linking to `https://github.com/settings/personal-access-tokens`.
  * **Expired (**`≤ 0` **days remaining):** Render an urgent alert block on **both** widget and page explaining that publish-triggered rebuilds will fail until `GITHUB_DISPATCH_TOKEN` (and `GITHUB_DISPATCH_TOKEN_EXPIRES_AT`) is rotated.
  * **Unset / malformed date:** Render a gentle notice on `/dashboards` when `SITE_ENV=production` and `GITHUB_DISPATCH_TOKEN_EXPIRES_AT` is missing or invalid.
- [ ] **Clean up stale Vercel link in** `links.ts`**:** While editing `apps/admin/src/dashboards/links.ts`, remove the obsolete `"Vercel (legacy)"` link (legacy `growgen.xyz` runs on the Cloudflare `growgen` Worker, not Vercel).
- [ ] **Tests & guards:**
  * Unit tests in `apps/admin/src/dashboards/dashboards.test.ts` covering healthy (`> 30d`), warning (`≤ 30d`, boundary `30d` & `1d`), expired (`0d` & past date), and unset/malformed states using an injected `now` clock.
  * `pnpm --filter admin test`, `pnpm --filter admin typecheck`, and `pnpm --filter admin check:secrets` pass.

>>> Agent notes

* **Where it lives:** `apps/admin/src/dashboards/{plugin.ts,blocks.ts,links.ts,dashboards.test.ts}` and `apps/admin/.env.example` (+ `apps/admin/docker-compose.yml` passthrough for `GITHUB_DISPATCH_TOKEN_EXPIRES_AT`).
* **Block Kit only:** Keep using EmDash Block Kit (`blocks.ts` — `header`, `section`, `context`, `actions`, `divider`) so zero client-side React bundle weight is added.
* **Current owner token expiry:** `2027-11-26` (set 2026-11-26; fine-grained PAT scoped to `gongbaodd/blog.gongbushang.com` with `Contents: Read and write`).
* **Remember** `SEC-02`**:** Read `env.GITHUB_DISPATCH_TOKEN_EXPIRES_AT` via `process.env` (never `import.meta.env?.X`), and add `GITHUB_DISPATCH_TOKEN_EXPIRES_AT=2027-11-26` (or commented example) in `apps/admin/.env.example`.

>>>

---

### GON-217 — [OWNER-5a] Pause legacy growgen auto-build, then merge feat/emdash → master
- **Status:** Done | **Parent:** GON-213 | **Labels:** human | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-217/owner-5a-pause-legacy-growgen-auto-build-then-merge-featemdash-master

This is the only owner step blocking the CI backup checks in [GON-211](https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore). `web-guards.yml` exists only on `feat/emdash`. GitHub can't dispatch or schedule it until it's on the default branch `master` (`gh workflow run web-guards.yml` returns 404 today).

## Steps

- [X] In [legacy `growgen` Worker → Settings → Build](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen/production/settings>), pause or disconnect auto-builds from `master`. That way the merge doesn't rebuild the live site.
- [X] Open the PR `feat/emdash` → `master` and merge it (217+ commits). An agent can open the PR and review it if you ask.
- [X] Tell the agent once it's merged. The agent then runs `gh workflow run web-guards.yml`, checks the `production-db-backup` artifact, and finishes [GON-211](https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore) items 1 and 4.

Why it's yours: it changes the default branch that feeds the live [growgen.xyz](<http://growgen.xyz>) build.

---

### GON-218 — [OWNER-4a] Sign in to production admin on localhost, add backup passkey, issue temporary import API token
- **Status:** Done | **Parent:** GON-212 | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-218/owner-4a-sign-in-to-production-admin-on-localhost-add-backup-passkey

This is the only step left that needs you (passkey biometrics) before agents can run the production MIG-3 import ([GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to)) and the MIG-7 catch-up ([GON-192](https://linear.app/gongbaodd/issue/GON-192/mig-7-migrate-new-content-updates-from-master-branch-into-emdash)). Everything else is prepared.

## What's ready

* `apps/admin/.env.production` is created. It's gitignored, mode 600, `EMDASH_SITE_URL=http://localhost:4322`, and `GITHUB_DISPATCH_TOKEN` is left blank so publishing doesn't trigger rebuilds.
* Production already has your admin user with one passkey ("Setup passkey", 2026-11-24), so you don't need the setup wizard.
* The Docker image can't serve production on localhost: compose binds 0.0.0.0, which requires Cloudflare Access. So you run it host-native on loopback.

## Steps

```bash
cd /Volumes/MacData/github/blog.gongbushang.com
pnpm admin:stop            # frees port 4322 (an astro dev holds it)
pnpm --filter admin build
(cd apps/admin && set -a && . ./.env.production && set +a && HOST=127.0.0.1 node scripts/start.mjs)
# expect: DB IDENTITY: SITE_ENV=PRODUCTION ... and "Cloudflare Access not required (loopback)"
```

- [X] Open `http://localhost:4322/_emdash/admin` (use `localhost`, not `127.0.0.1`) and sign in with your existing passkey.
  * If the passkey was enrolled on another RP ID and sign-in fails, stop and comment here. Recovery needs a production DB write, and an agent will prepare it for your approval.
- [X] Add a **backup passkey** (hardware key or synced).
- [X] **Settings → API tokens:** create a temporary token. Give it to the agent in chat; don't save it to a file.
- [X] Leave the server running until the agent says the imports are finished. Then revoke the token and press Ctrl-C.

## Also decide

- [X] Production has a second admin user, "Dev Admin" (`@emdash.local`), that has never logged in. It looks like a dev-bypass leftover. Should an agent disable it?

---

### GON-219 — [CI-1] Decide whether PR CI should depend on live production data
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug, claude-opus-5.5 | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-219/ci-1-decide-whether-pr-ci-should-depend-on-live-production-data
- **Links/PRs:** [ci(GON-219): don't let production data imports turn PR CI red](https://github.com/gongbaodd/blog.gongbushang.com/pull/209), [PR #197 feat/emdash → master](https://github.com/gongbaodd/blog.gongbushang.com/pull/197), [PR #198 owner-ticket batch → feat/emdash](https://github.com/gongbaodd/blog.gongbushang.com/pull/198)

The `web` job on PR #197 (`feat/emdash` → `master`) failed on 2026-11-26 at 15:18 UTC. `web` is a required check, so neither #197 nor [gongbaodd/blog.gongbushang.com#198](https://linear.app/gongbaodd/review/owner-ticket-batch-docker-admin-fix-data-2-embed-fix-token-expiry-e9578550cf04) can merge until it passes.

## What happened

Unit tests (488 passed), typecheck, and `emdash migrate --check` (no pending migrations) all passed. The build then failed in `scripts/derive/index.ts`:

```
[derive] 995 posts read from aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres
[derive] ERROR: 48 podcast episode(s) and 0 gallery image(s) ... (wrong database, or the MIG-3 import has not run ...). Set ALLOW_EMPTY_DATA=1 to build without them.
```

## Cause

CI builds read the live production database with `DERIVE_READONLY=1`. The job ran while the production MIG-3 import ([GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to)) was in progress. agy was still writing podcasts (150 by 15:31) and hadn't written gallery items yet. The guard is doing its job.

## To do

- [X] Re-run `web` after [GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to) finished. It passed, and [gongbaodd/blog.gongbushang.com#197](https://linear.app/gongbaodd/review/featemdash-f0157594f4a1) merged on 2026-11-26.
- [X] Don't set `ALLOW_EMPTY_DATA` in CI.
- [ ] Decide whether PR CI should keep depending on live production data. Today any production data change can turn PRs red. One option is to gate only the deploy workflow on the data guard.

---

### GON-221 — [SEC-16] Research: keep secrets out of agent transcripts (no plaintext .env reads)
- **Status:** Done | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-221/sec-16-research-keep-secrets-out-of-agent-transcripts-no-plaintext-env

On 2026-11-26 an agent working on [GON-212](https://linear.app/gongbaodd/issue/GON-212/owner-4-docker-admin-cloudflare-access-passkeys-and-mig-7-production) ran a debugging `grep`. It printed `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` (from `apps/web/.dev.vars`) and `GITHUB_DISPATCH_TOKEN` (from the root `.env`) into the session transcript. Agents (Claude subagents and agy) read plaintext `.env`, `.dev.vars` and `apps/admin/.env.production`. Nothing stops a secret from reaching tool output, and from there logs, Linear, or a model provider.

## Research questions

* **Secret managers that inject at run time** without writing plaintext files, so agents see only references:
  * 1Password CLI (`op run`, `op://` references)
  * Bitwarden Secrets Manager
  * Doppler or Infisical, free tiers only
  * `dotenvx`: an encrypted `.env` that is decrypted only inside the child process
* **Harness guardrails:**
  * Claude Code permission deny rules for reading `.env*` and `.dev.vars`
  * a PreToolUse hook that blocks `cat`/`grep`/`sed` on secret files
  * a PostToolUse hook that redacts known secret values from output
  * the agy equivalents
* **Tooling changes:**
  * Scripts take secrets only through env or stdin and never echo them.
  * `check:secrets`-style canary scans run on agent logs.
* **Rotation plan** for the three exposed credentials (Cloudinary key and secret, GitHub dispatch PAT), and for future exposures.

## Deliverable

A short recommendation that fits the free-plans-only rule, a migration plan for `.env`, `.dev.vars` and `apps/admin/.env*`, and follow-up tickets.

---

### GON-222 — [SEC-17] Disable the unused "Dev Admin" (@emdash.local) user in production
- **Status:** Done | **Parent:** GON-212 | **Labels:** Bug, human | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-222/sec-17-disable-the-unused-dev-admin-emdashlocal-user-in-production

A read-only check on 2026-11-26 found two admin-role users in production:

* the owner, with one passkey ("Setup passkey", 2026-11-24)
* **"Dev Admin"** at `@emdash.local`. It has never logged in and looks like a dev-bypass leftover that was copied in when the testing environment was promoted to production ([GON-202](https://linear.app/gongbaodd/issue/GON-202/inf-10-collapse-environments-to-local-production-promote-current)/208).

The owner decided on 2026-11-26 to disable it.

## Steps

- [ ] Disable the user through EmDash rather than deleting it. Prefer the admin UI or API (migration `009_user_disabled` adds the flag), so audit references stay intact. If you have to use SQL, do one targeted `UPDATE` in a transaction, matched by id, and confirm it touched exactly 1 row.
- [ ] Verify it has no credentials, sessions or API tokens. Revoke any you find.
- [ ] Find out where it came from: dev-bypass seeding in `apps/web` (`middleware-dev-bypass`) or the testing → production promotion. Make sure no seed or launcher can recreate it against production.
- [ ] Re-run the read-only user/role query and record the result here.

---

### GON-223 — [CHORE-2] Docker: postgres:17 containers stuck in "Created" / `docker run` hangs on the Mac
- **Status:** Done | **Labels:** claude-opus-5.5 | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-223/chore-2-docker-postgres17-containers-stuck-in-created-docker-run-hangs

During the [GON-211](https://linear.app/gongbaodd/issue/GON-211/owner-3-verify-nightly-backup-production-and-run-tarage-decryptrestore)/212 agent runs on 2026-11-26, `docker run postgres:17` hung on this Mac. An agent saw four containers stuck in "Created" (`elegant_liskov`, `heuristic_gates`, `interesting_chebyshev`, `amazing_cerf`), and its attempt to remove them was denied.

## Current state (checked 15:30 UTC)

* The owner's `docker rm` returned "No such container" for all four.
* `docker ps -a --filter status=created` is empty on the active context `desktop-linux` (Docker Desktop).
* So the containers are gone. Docker Desktop probably restarted or garbage-collected them, or they were created under the `default` context (`/var/run/docker.sock`) rather than `desktop-linux`.

## To do

- [ ] Run `docker --context default ps -a`, to rule out leftovers on the other context.
- [ ] Reproduce `docker run --rm postgres:17 psql --version` from the Bash tool. Find out whether it hangs on pulling, on a credential-helper or Keychain prompt (Keychain locked), or on the context mismatch.
- [ ] Fix the cause, or document a workaround in `docs/plan/emdash/runbooks/`. For example: `brew install libpq` for host `psql`/`pg_restore` 17, so the drills don't need Docker.
- [ ] Close this if nothing reproduces.

---

### GON-224 — Post page: blog card in left sidebar renders incorrectly
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug, claude-opus-5.5 | **Priority:** Medium | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-224/post-page-blog-card-in-left-sidebar-renders-incorrectly
- **Links/PRs:** [Fixes GON-224 from gongbaodd/emdash/GON-224-sidebar-card](https://github.com/gongbaodd/blog.gongbushang.com/commit/a4da61e86e24e1e421926d41a71bad4682ad11ca), [test(web): cover the post sidebar BlogMenu cover card, add @ alias to…](https://github.com/gongbaodd/blog.gongbushang.com/pull/204)

On [next.growgen.xyz](<http://next.growgen.xyz>), the blog card in the left sidebar of a post page does not render correctly.

## Expected

The left sidebar card shows the post's cover card the same way the legacy site does (cover image, title, meta), at the sidebar width.

## Acceptance

* The card renders correctly on a post page at desktop width (lg and up) and on mobile.
* Compare with the legacy site's post page. Attach before and after screenshots to the PR.

>>> Agent notes

* Layout: `apps/web/src/layouts/BlogPost.astro`, around lines 74–82. `<BlogMenu post={clientPost} … slot="menuNode" client:load />` inside `GridWithMenu` (menuCol lg: 2).
* `clientPost` is described as "the same shape the listings use" for the sidebar cover card. Check that the shape matches what the card expects (cover URL, Cloudinary transform, dimensions), and check the CSS at the narrow lg:2 column width.
* Reproduce on any post URL on [next.growgen.xyz](<http://next.growgen.xyz>) first and capture the broken state, since the exact symptom is not written down yet.

>>>

---

### GON-225 — Post page: hide the h1 in the markdown body so every post has the same layout
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Bug, claude-opus-5.5 | **Priority:** Medium | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-225/post-page-hide-the-h1-in-the-markdown-body-so-every-post-has-the-same
- **Links/PRs:** [fix(web): hide the markdown body h1 on post pages (GON-225)](https://github.com/gongbaodd/blog.gongbushang.com/pull/200)

Some posts start with their own `# Heading` in the markdown body. The post page already renders the post title as an `<h1>`, so these posts show the title twice, have two `h1` elements, and look different from posts without one.

## Expected

The page title `h1` always renders, the same on every post. Any `h1` in the markdown body is hidden, so every post page has the same layout.

## Acceptance

* A post with an `h1` in its body shows only the page title and has one `h1` in the served HTML.
* A post without an `h1` in its body is unchanged.
* The hidden body `h1` does not appear in the table of contents or the side menu headings.
* The SEO `<title>` and meta tags are unchanged.
* A test covers both cases.

>>> Agent notes

* Page title: `apps/web/src/components/BlogContent.tsx:58` (`<h1>{title}</h1>`). Keep it as is.
* Remove body `h1` nodes on the server, in the markdown render step (for example a small rehype plugin, or a filter where the post HTML is produced), so the served HTML has one `h1` and nothing flickers. Use CSS (`.content h1 { display: none }`) only as a fallback.
* Filter depth-1 entries out of `headings` passed to `BlogPost.astro` / `BlogMenu`, so the TOC matches.
* Do not edit the source markdown; the change is render-only.
* Check whether `PodcastEpisodeContent.tsx` needs the same treatment.

>>>

---

### GON-226 — Store social media links in EmDash and render them in the footer
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** Feature, claude-sonnet-5.5 | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-226/store-social-media-links-in-emdash-and-render-them-in-the-footer
- **Links/PRs:** [Social links from EmDash menu (GON-226)](https://github.com/gongbaodd/blog.gongbushang.com/pull/212)

The social media links are hard-coded in two places, the footer and the /contact "Follow me" list, and the two lists differ. Move them into EmDash so they can be edited in the admin.

## Expected

* One list of social links lives in EmDash. Each row has a label, URL, icon key, and sort order.
* Seed it with the links currently in the footer.
* The footer and /contact both read from it.

## Acceptance

* Editing a link in the admin changes the footer and /contact after the next build or revalidation.
* The served HTML still has plain anchors (crawlable), and the links match the current footer.
* If the data is missing, the page still renders and shows no broken icons.

>>> Agent notes

* Footer: `apps/web/src/footer/MantineFooter.tsx` (`id="socials"`, about lines 129–280: email, GitHub, X, Instagram, Facebook, LinkedIn, [itch.io](<http://itch.io>), Threads, Spotify, YouTube, Jike, Xiaohongshu, Bilibili, V2EX).
* /contact: `apps/web/src/follow/Follow.astro` has a separate, shorter list. Make it read from the same source.
* Footer icons are keyed per network. Keep an icon map in code keyed by `icon` and store only the key in EmDash.
* Before building, run scout to check whether EmDash already has a site settings, menu, or social links feature. See `.agents/skills/emdash/SKILL.md`. Add the collection or setting to the seed.
* Trim the Xiaohongshu URL's tracking parameters (share_id, apptime, and others) when seeding.

>>>

---

### GON-227 — Port the original 404 page to apps/web (currently a bare placeholder)
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** claude-sonnet-5.5, Bug | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-227/port-the-original-404-page-to-appsweb-currently-a-bare-placeholder
- **Links/PRs:** [fix(web): port legacy 404 page (GON-227)](https://github.com/gongbaodd/blog.gongbushang.com/pull/211)

## Problem

The 404 page in `apps/web` is a bare placeholder ("Page not found" + one line + "Go home"). It does not match the 404 page of the legacy site, so visitors who hit a missing URL on the new site see a different page than before.

## Expected

`apps/web` serves the same 404 design and content as the legacy site: the `NotFoundPage` component, with the same Header, Footer and layout.

## Where

* Legacy: `src/pages/404.astro` (uses `src/components/NotFoundPage`, `MantineMain`, `Global`, `Header`, `Footer`).
* New: `apps/web/src/pages/404.astro` (placeholder, `prerender = true`, `noindex`).

## Notes for the builder

* Keep the static prerender and `noindex`. The Worker serves `dist/client/404.html` through `not_found_handling: "404-page"`, so the page must stay static.
* Mantine must be wrapped in the EmDash-side provider. Check that `NotFoundPage` renders in the Worker bundle and does not pull in `cloudflare:workers` or the Node-only deps.
* Keep the HTTP status 404 for the served file.

>>> Agent notes

* Found while checking the 404 page in the EmDash migration. No existing issue covered it.
* Suggested label: `claude-sonnet-5.5` (well-specified port of an existing component).
* Verify with `pnpm --filter web build` and a parity check of the 404 HTML against the legacy page.

>>>

---

### GON-228 — [INF-11] Add Claude Code GitHub Actions (@claude mentions and PR review)
- **Status:** Done | **Labels:** claude-opus-5.5, Feature | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27 | **Project:** *(none — Blog repo PR #215)*
- **URL:** https://linear.app/gongbaodd/issue/GON-228/inf-11-add-claude-code-github-actions-claude-mentions-and-pr-review
- **Links/PRs:** [ci: add Claude Code GitHub Action for @claude mentions (GON-228)](https://github.com/gongbaodd/blog.gongbushang.com/pull/215)

## Goal

Let the owner call Claude Code from GitHub. A comment with `@claude` on an issue or PR starts Claude Code in GitHub Actions. It can answer, review a PR, or push a fix to a branch.

## Scope

* Add `.github/workflows/claude.yml` using `anthropics/claude-code-action`, pinned to a full commit SHA.
* Trigger on `issue_comment`, `pull_request_review_comment`, `pull_request_review` and `issues`, but only when the body contains `@claude`.
* Only run for the repo owner (check `author_association` is `OWNER`). Never run for forks or outside users.
* Optional: a second job that reviews PRs to `feat/emdash` and `master` on request, not on every push.
* Claude reads `CLAUDE.md` and `AGENTS.md`, so it follows the repo rules.
* Document the workflow, its secret and its trigger rules in `docs/plan/emdash/runbooks/ci.md`.

## Security rules

* The workflow gets only `CLAUDE_CODE_OAUTH_TOKEN`. It must not use the `ci-readonly` or `production` environments, so it never sees `DATABASE_POOLER_URL`, Cloudflare, Supabase, Cloudinary or other deploy secrets.
* Least-privilege `permissions:` (`contents: write`, `pull-requests: write`, `issues: write`, `id-token: write` only as the action needs).
* Claude must not push to `feat/emdash` or `master` (both protected). It works on its own branch and opens a PR.
* Limit allowed tools; no `--dangerously-skip-permissions`.

## Free tier

Every hosted service must stay free. GitHub Actions minutes are free for this public repo. Use the owner's Claude subscription through `CLAUDE_CODE_OAUTH_TOKEN`, not a paid API key. Set `--max-turns` and a job `timeout-minutes` to limit usage.

## Done when

* An owner `@claude` comment on a test issue gets a reply from the action.
* A comment from a non-owner account does not start the job.
* The job log shows no environment secrets other than the Claude token.

>>> Agent notes

* Existing workflows: `admin-ci.yml`, `admin-image.yml`, `e2e.yml`, `sync-content.yml`, `web-ci.yml`, `web-deploy.yml`, `web-guards.yml`. None use Claude today.
* `web-guards.yml` may check workflow files; make sure the new workflow passes it.
* Owner setup (GitHub App install and the secret) is in the blocking `human` sub-issue.
* Branch: `emdash/gon-XXX-claude-actions`, PR into `feat/emdash` (the "web" check is required).

>>>

---

### GON-230 — [OWNER] Decide how admin.growgen.xyz reaches the Altare container (no HTTPS by name on Altare)
- **Status:** Done | **Parent:** GON-212 | **Labels:** human, Improvement | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-230/owner-decide-how-admingrowgenxyz-reaches-the-altare-container-no-https
- **Links/PRs:** [feat(admin): one-time sign-in link to enroll a passkey on admin.growgen.xyz (GON-233)](https://github.com/gongbaodd/blog.gongbushang.com/pull/210), [feat(admin): one-time sign-in link for passkey enrollment on admin.growgen.xyz (GON-230)](https://github.com/gongbaodd/blog.gongbushang.com/pull/202), [feat(admin): in-container Cloudflare Tunnel for the Altare admin (GON-230)](https://github.com/gongbaodd/blog.gongbushang.com/pull/201)

## Problem

The admin image runs on Altare. Connecting `admin.growgen.xyz` in Altare's "Connect a domain" dialog fails with:

> This port can't be reached by name, so HTTPS isn't available for it.

Altare only gives the container an IP and port (`172.31.29.204:26153`). It can't serve our domain over HTTPS.

The admin needs HTTPS on a real hostname:

* **Passkeys** only work over HTTPS (or on `localhost`), and they are tied to the hostname they were enrolled on.
* **Cloudflare Access** protects a hostname, not an IP and port.

A proxied Cloudflare DNS record can't point at port 26153 either, because Cloudflare's proxy only forwards to a few standard ports.

## Options

**A. Cloudflare Tunnel inside the container (recommended)**

* The admin image also contains `cloudflared`, pinned to 2026.11.2 by digest.
* When `CF_TUNNEL_TOKEN` is set, `start.mjs` starts `cloudflared`. It connects out to Cloudflare, which serves `admin.growgen.xyz` with HTTPS and Access.
* Altare's port and domain limits no longer matter. Nothing has to be reachable on the raw IP and port.
* Still one container. The origin still checks the Access JWT.
* `cloudflared` receives only the tunnel token. It does not get the database URL, the encryption key or the other secrets, and the token is never logged.
* Cost: one more secret to hold (the tunnel token), and one more process in the container.

**B. Move [growgen.xyz](<http://growgen.xyz>) DNS to Altare ("Move the domain to Altare")**

* Not recommended. The zone would leave Cloudflare, which breaks Cloudflare Access and the public site on Cloudflare Workers.

**C. Host the admin somewhere that serves a custom domain over HTTPS**

* Give up on Altare for the admin and use another free container host. The runbook already covers custom-domain hosts.

**D. No online admin**

* Keep editing through the local Docker admin only (§1 of [GON-212](https://linear.app/gongbaodd/issue/GON-212/owner-4-docker-admin-cloudflare-access-passkeys-and-mig-7-production), already working).

## If A is chosen: owner steps

- [ ] In Zero Trust, go to **Networks → Tunnels → Create a tunnel → Cloudflared**. Name it e.g. `growgen-admin` and copy the token.
- [ ] Add a public hostname to the tunnel: `admin.growgen.xyz` → `http://localhost:4322`. Cloudflare creates the DNS record.
- [ ] In Altare, set `CF_TUNNEL_TOKEN` to the token. Keep the other [GON-212](https://linear.app/gongbaodd/issue/GON-212/owner-4-docker-admin-cloudflare-access-passkeys-and-mig-7-production) §2 variables, and keep `HOST=0.0.0.0`.
- [ ] Redeploy with the new image. The logs should show `Cloudflare Tunnel: cloudflared started`.
- [ ] Check that `https://admin.growgen.xyz/_emdash/admin` asks for the Access login.

>>> Agent notes

Prototype is on local branch `emdash/gon-212-tunnel`, commit `7202d231`. It is not pushed.

Changes:

* `apps/admin/Dockerfile`: copies `cloudflared` from `cloudflare/cloudflared:2026.11.2@sha256:55c7e3e8…3af6`.
* `apps/admin/scripts/start.mjs`: if `CF_TUNNEL_TOKEN` is set, deletes it from the process env and spawns `cloudflared tunnel --no-autoupdate run`, passing the token as `TUNNEL_TOKEN` in the child env only. `DATABASE_URL`, `EMDASH_ENCRYPTION_KEY`, `CLOUDINARY_API_SECRET`, `GITHUB_DISPATCH_TOKEN` and `SETUP_TOKEN` are stripped from the child env. If `cloudflared` exits, the process exits so the host restarts the container.
* `apps/admin/.env.example` and `docker-compose.yml`: add `CF_TUNNEL_TOKEN`.

Verified:

* `pnpm --filter admin check:secrets` passes (26 canaries, no hits).
* `pnpm --filter admin test`: 60 passed.
* Local run with a fake `cloudflared`: `/healthz` returns ok; the child got `TUNNEL_TOKEN` and no `DATABASE_URL` or `CF_TUNNEL_TOKEN`; the token never appears in the logs.

Not done yet:

* A real tunnel test.
* Runbook `admin-docker.md` §3: the "Sidecar caveat" and the tunnel-fallback wording need updating.
* A PR into `feat/emdash`. Merging it republishes the image.

>>>

---

### GON-231 — [CHORE-2] Retire feat/emdash and prune merged branches and worktrees
- **Status:** Done | **Milestone:** E5: Quality, soak, cutover | **Labels:** claude-opus-5.5, Improvement | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-231/chore-2-retire-featemdash-and-prune-merged-branches-and-worktrees
- **Links/PRs:** [GON-231: ci runbook ruleset step targets master only](https://github.com/gongbaodd/blog.gongbushang.com/pull/207), [GON-231: point CI and agent docs at master](https://github.com/gongbaodd/blog.gongbushang.com/pull/206)

`feat/emdash` was merged into `master` in PR [gongbaodd/blog.gongbushang.com#197](https://linear.app/gongbaodd/review/featemdash-f0157594f4a1) ([GON-217](https://linear.app/gongbaodd/issue/GON-217/owner-5a-pause-legacy-growgen-auto-build-then-merge-featemdash-master)). Feature work now goes straight to `master`. Most local branches, remote branches and agent worktrees are now stale. This ticket lists what to clean up, and what to keep.

Inventory taken 2026-11-26 after `git fetch --prune`. There are no open PRs.

## 1. Point CI and docs at master (do this before deleting feat/emdash)

* `.github/workflows/admin-image.yml:61`: the `latest` image tag is only set when `github.ref == 'refs/heads/feat/emdash'`. Switch it to `master`, or `latest` will stop updating.
* `.github/workflows/web-ci.yml:13`, `admin-ci.yml:19`, `admin-image.yml:11`: remove `feat/emdash` from `branches:`. Also update the comment at `web-ci.yml:22`.
* `docs/plan/emdash/AGENT_RULES.md:15` says to cut branches "from `feat/emdash`". Change it to `master`. Update `.agents/skills/emdash/SKILL.md` the same way if it says this too.
* Claude memory `feat-emdash-protected.md`: rewrite it for `master`.
* Past reports under `docs/plan/emdash/reports/*` mention `feat/emdash`. These are history, so leave them as they are.

## 2. GitHub branch protection (owner)

`feat/emdash` and `master` are both protected. The rulesets are `growgen` and `protect-deploy-branches`. Make sure the required `web` check is on `master`, then remove `feat/emdash` from the rules. This sub-step needs the `human` label.

## 3. Remote branches to delete

All of these are already in `master`:

* `feat/emdash` (after steps 1 and 2)
* `emdash/GON-224-sidebar-card`, `emdash/GON-225-hide-body-h1`, `emdash/gon-212-altare`, `emdash/gon-212-tunnel`, `emdash/gitguardian-fixtures`, `emdash/owner-batch-2026-11-26`
* `supabase` (last commit 2026-11-23), `adsense-reject-fix` (2026-10-31)

## 4. Keep for now (work not in master)

* `emdash/gon-230-signin-link` (local and remote): one commit, the one-time sign-in link for passkey enrollment (68 lines). It has no PR. Decide whether to open a PR or drop it.
* `emdash/GON-221-secrets-research` (local only): a 189-line research doc. [GON-221](https://linear.app/gongbaodd/issue/GON-221/sec-16-research-keep-secrets-out-of-agent-transcripts-no-plaintext-env) is In Review. Merge or push it first.
* `emdash/gon-207-interactive-bio` (local only): the [GON-207](https://linear.app/gongbaodd/issue/GON-207/research-interactive-front-page-description-persona-tags-cards) prototype (`bioFacets.ts`, `BioFacetVariations.tsx`, tests, research doc). None of its 5 files are in master. [GON-207](https://linear.app/gongbaodd/issue/GON-207/research-interactive-front-page-description-persona-tags-cards) is In Review. Push it, or open a PR, before deleting.
* `podcast` (2 commits, 2026-02) and `renovate/configure` (2024, also on remote): old. Ask the owner, or delete them.

## 5. Local branches to delete (all already in master)

* `feat/emdash`. Also fast-forward local `master`, which is 244 commits behind.
* `emdash/CMS-1`, `DOCS-185`, `GON-224-sidebar-card`, `GON-225-hide-body-h1`, `INF-5-content-sync`, `MIG-4-diff`, `MIG-7-fixes`, `PORT-8b-colorize`, `PORT-8b-embed`, `SEO-203`, `gon-212-altare`, `gon-212-tunnel`, `gon-216`, `gitguardian-fixtures` (after its PR merges)
* All 26 `worktree-agent-*` branches. None of them has a commit that isn't in master.

Four branches are **not** in master, but their work is obsolete. They need `git branch -D`:

* `emdash/DATA-1`: an earlier approach (1,222 generated files). [GON-176](https://linear.app/gongbaodd/issue/GON-176/data-1-build-guard-and-generated-data-relocation-path) shipped a different one.
* `emdash/SEC-hardening-198`: an early agy draft. Later [GON-198](https://linear.app/gongbaodd/issue/GON-198/sec-0615-pre-cutover-security-hardening-admin-access-jwt-tls-ca) commits replaced it.
* `fix/PORT-8b-colorize`: `apps/colorize` was dropped by owner decision on 2026-11-25.
* `legacy/GON-205-optout-race`: [GON-205](https://linear.app/gongbaodd/issue/GON-205/legacy-1-fix-the-analytics-opt-out-race-on-live-growgenxyz-master) was cancelled.

## 6. Worktrees to remove

* 13 under `.claude/worktrees/`. The only uncommitted files in them are untracked `node_modules`, `apps/` or `apps/web/.emdash/` copies. `ext-gon205` holds the [GON-205](https://linear.app/gongbaodd/issue/GON-205/legacy-1-fix-the-analytics-opt-out-race-on-live-growgenxyz-master) branch.
* 5 Antigravity worktrees under `~/.gemini/antigravity-cli/worktrees/` (SEC-Hardening, Colorize, INF-5, MIG-4, Workers-AI-Embedder). Four of them have uncommitted edits to `docs/plan/emdash-migration-plan.md` and `runbooks/data.md`, about 50 lines each. Compare these with master before deleting. They are probably stale status updates.

Then run `git worktree prune`.

## Done when

* `git branch` shows only `master`, plus any branch kept on purpose under step 4.
* `git worktree list` shows only the main checkout.
* CI runs on `master` and `admin-image` tags `latest` from `master`.

>>> Agent notes

Check used: `git cherry origin/master <b>`. For branches that show `+`, I compared each file the commit adds or changes with `origin/master` (blob hash, or missing). Corrected 2026-11-26: the first version of this ticket called five branches "identical in master". That was wrong. Only the branches with zero unique commits are safe to delete without looking.

Install or resolve the lockfile only in the main checkout (see memory `worktree-install-prunes-lockfile`). Removing worktrees doesn't change this.

>>>

---

### GON-232 — [OWNER] Move branch protection from feat/emdash to master
- **Status:** Done | **Parent:** GON-231 | **Labels:** human, Improvement | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-232/owner-move-branch-protection-from-featemdash-to-master

This is part of [GON-231](https://linear.app/gongbaodd/issue/GON-231/chore-2-retire-featemdash-and-prune-merged-branches-and-worktrees). The GitHub rulesets `growgen` and `protect-deploy-branches` protect both `feat/emdash` and `master`.

1. Make sure `master` requires the `web` check, plus any other check `feat/emdash` required.
2. Remove `feat/emdash` from the rulesets, so that branch can be deleted.

Do this after the [GON-231](https://linear.app/gongbaodd/issue/GON-231/chore-2-retire-featemdash-and-prune-merged-branches-and-worktrees) CI change, which points the workflows at `master`, has merged.

---

### GON-234 — [INF-4 owner] Fix web-guards secrets and test a real admin publish
- **Status:** Done | **Parent:** GON-151 | **Labels:** human, Improvement | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-234/inf-4-owner-fix-web-guards-secrets-and-test-a-real-admin-publish

`web-guards` failed on its first run from `master` (run 45900010506). Both jobs failed on secrets, not on code. `web-deploy` is green for the manual and dispatch triggers.

## To do

- [X] **Backup recipient.** `BACKUP_AGE_RECIPIENT` on the `production` environment is not a well-formed `age1…` public key. Set only the public line: `age-keygen -y ~/growgen-backup.agekey | gh secret set BACKUP_AGE_RECIPIENT --env production`. If you pasted the whole key file before, the private key was in the secret. Rotate the key pair in that case.
- [X] **Cloudinary key.** `GET /v1_1/dmq8ipket/usage` returned HTTP 403. Use an API key that has Admin API (usage) access for cloud `dmq8ipket`, and reset the repository secrets `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY` and `CLOUDINARY_API_SECRET`.
- [X] Re-run: `gh workflow run web-guards.yml --ref master`. After PR [fix(ci): diagnosable web-guards secret failures (GON-151)](https://linear.app/gongbaodd/review/fixci-diagnosable-web-guards-secret-failures-gon-151-33a3703e3984) merges, a failure log names the exact Cloudinary reason.
- Moved to [GON-235](https://linear.app/gongbaodd/issue/GON-235/inf-4-owner-test-that-an-admin-publish-rebuilds-nextgrowgenxyz): publish a small draft change in the admin and check that it rebuilds the site.

Runbook: `docs/plan/emdash/runbooks/ci.md`, section "First runs from master".

---

### GON-235 — [INF-4 owner] Test that an admin publish rebuilds next.growgen.xyz
- **Status:** Done | **Labels:** human, Improvement | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-235/inf-4-owner-test-that-an-admin-publish-rebuilds-nextgrowgenxyz

An `emdash-publish` event sent by hand already starts `web-deploy` and deploys (run 45900557524). That proves the workflow side. This ticket tests the admin's own publish, from the `rebuild-on-publish` plugin through to GitHub.

## To do

- [X] Publish a small draft change in the admin.
- [X] Check that a `repository_dispatch` run of `web-deploy` starts (`gh run list --workflow web-deploy.yml --limit 3`) and passes.
- [X] Check that the change shows on `next.growgen.xyz`.

If no run starts, check the Worker's `SITE_ENV` (it must be `production`) and the `GITHUB_DISPATCH_TOKEN` Worker secret. Runbook: `docs/plan/emdash/runbooks/ci.md`, section "Which environment a CMS publish rebuilds".

---

### GON-236 — [OWNER] Remove legacy GitHub environments and secrets
- **Status:** Done | **Labels:** human, Improvement | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-236/owner-remove-legacy-github-environments-and-secrets

Audit of GitHub Actions environments, secrets, and variables on `gongbaodd/blog.gongbushang.com` (checked 2026-11-27 against all 7 workflows on `master`).

None of the legacy items below are used by current workflows or the legacy `src/` site. They can be removed now without waiting for cutover.

## Remove (legacy and unused)

| Type | Name | Scope | Created / Updated | Why it is legacy |
| -- | -- | -- | -- | -- |
| Environment | `github-pages` | Repository | 2025-07-20 | GitHub Pages is disabled on this repo (HTTP 404). Holds 0 secrets and 0 variables (only a `master` branch policy). Not referenced by any workflow. |
| Environment | `Preview` | Repository | 2023-11-15 | Legacy Vercel preview deployment environment (last `vercel[bot]` deployment 2025-08-26). Holds 0 secrets and 0 variables. Not referenced by any workflow. |
| Secret | `PAGES_TOKEN` | Repository | 2021-03-14 / 2022-05-30 | Legacy GitHub Pages PAT. Zero references in `.github/workflows/` or the repository codebase. |

## Not legacy, but worth reviewing

* `Production` **environment casing (KEEP — do not delete):** Originally created 2023-11-04 for Vercel, now reused by `web-deploy.yml` and `web-guards.yml` (GitHub matches `production` case-insensitively). It holds active production secrets and variables.
* `CF_ACCOUNT_ID` **variable in** `Production` **(created 2026-11-26):** Set for PORT-8b Workers AI embeddings, but not yet referenced by any workflow. `web-ci.yml` and `web-deploy.yml` already hardcode `CLOUDFLARE_ACCOUNT_ID`, which `apps/web/scripts/derive/embed-workers-ai.ts` also accepts. Keep if you plan to wire `${{ vars.CF_ACCOUNT_ID }}`, or delete as redundant.
* `CF_AI_TOKEN` **secret in** `Production` **(created 2026-11-26):** Set for PORT-8b Workers AI embeddings (`docs/plan/emdash/runbooks/ci.md`), not yet wired into `web-deploy.yml`. Keep until wired or explicitly dropped.

## Keep (active inventory)

| Scope | Kind | Name | Used by |
| -- | -- | -- | -- |
| Repository | Secret | `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | `web-guards.yml` (`cloudinary-usage`) |
| Repository | Variable | `WEB_MIN_POSTS` (`990`) | `web-ci.yml`, `web-deploy.yml` (empty-build guard) |
| `ci-readonly` | Environment | `ci-readonly` | `web-ci.yml` (`web`) |
| `ci-readonly` | Secret | `DATABASE_POOLER_URL` | `web-ci.yml` (`migrate --check`, read-only build) |
| `Production` | Environment | `Production` | `web-deploy.yml` (`deploy`), `web-guards.yml` (`backup-production`) |
| `Production` | Secret | `DATABASE_POOLER_URL` | `web-deploy.yml`, `web-guards.yml` fallback |
| `Production` | Secret | `CLOUDFLARE_API_TOKEN` | `web-deploy.yml` (`Deploy`) |
| `Production` | Secret | `BACKUP_AGE_RECIPIENT` | `web-guards.yml` (`backup-production`) |
| `Production` | Secret | `BACKUP_DATABASE_URL` | `web-guards.yml` (`backup-production`) |
| `Production` | Variable | `EMDASH_TARGET_FINGERPRINT` | `web-deploy.yml` (`Apply migrations`) |

*(Dependabot secrets: 0. Codespaces secrets: 0.)*

## To do

- [ ] Delete the `github-pages` environment (`gh api -X DELETE repos/gongbaodd/blog.gongbushang.com/environments/github-pages` or in [Environments settings](<https://github.com/gongbaodd/blog.gongbushang.com/settings/environments>)).
- [ ] Delete the `Preview` environment (`gh api -X DELETE repos/gongbaodd/blog.gongbushang.com/environments/Preview` or in [Environments settings](<https://github.com/gongbaodd/blog.gongbushang.com/settings/environments>)).
- [ ] Delete the `PAGES_TOKEN` repository secret (`gh secret delete PAGES_TOKEN -R gongbaodd/blog.gongbushang.com` or in [Actions secrets](<https://github.com/gongbaodd/blog.gongbushang.com/settings/secrets/actions>)).
- [ ] Check [Personal Access Tokens](<https://github.com/settings/tokens>) and revoke the underlying `PAGES_TOKEN` PAT if it still exists.
- [ ] Decide whether to keep or remove the unwired `CF_ACCOUNT_ID` variable in `Production` (`gh variable delete CF_ACCOUNT_ID --env Production -R gongbaodd/blog.gongbushang.com` if removing).
- [ ] Verify only `Production` and `ci-readonly` environments remain, and `web-ci` / `web-deploy` / `web-guards` stay green.

>>> Agent notes

Audited on 2026-11-27 via `gh api` against `gongbaodd/blog.gongbushang.com`:

* `repos/gongbaodd/blog.gongbushang.com/environments` (4 total: `ci-readonly`, `github-pages`, `Preview`, `Production`)
* `repos/gongbaodd/blog.gongbushang.com/actions/secrets` (4 total) and `/actions/variables` (1 total)
* Per-environment `/secrets` and `/variables` for all 4 environments
* `dependabot/secrets` (0) and `codespaces/secrets` (0)
* `repos/gongbaodd/blog.gongbushang.com/pages` (404 Not Found)
* All 7 workflows on `master`: `admin-ci.yml`, `admin-image.yml`, `e2e.yml`, `sync-content.yml`, `web-ci.yml`, `web-deploy.yml`, `web-guards.yml`, plus open PR [gongbaodd/blog.gongbushang.com#206](https://linear.app/gongbaodd/review/gon-231-point-ci-and-agent-docs-at-master-2e339ca7588a) (`emdash/gon-231-ci-master`) and `docs/plan/emdash/runbooks/ci.md`.

>>>

---

### GON-238 — [CUT-1 review] Review the GON-183 cutover PR and runbook
- **Status:** Done | **Parent:** GON-183 | **Labels:** agy-neon-4, Improvement | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-238/cut-1-review-review-the-gon-183-cutover-pr-and-runbook

Review the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight) draft PR (branch `emdash/GON-183-cutover-prep`) and the rewritten CUT-1 section of `docs/plan/emdash/runbooks/deploy-production.md`.

Look for:

* Runbook steps in the wrong order, missing a rollback note, or unsafe for a Cloudflare custom-domain switch.
* Any place that still builds an absolute URL from a host other than `growgen.xyz`.
* Bugs or false passes in `apps/web/scripts/cutover/preflight.mjs` and `smoke.mjs`.
* Anything that could write to production (the scripts must be read-only).

Post findings as a comment starting with `**[agy-neon-4]**`.

---

### GON-239 — [QA-2] GoatCounter script loads on the pre-live production site (next.growgen.xyz)
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Priority:** High | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-239/qa-2-goatcounter-script-loads-on-the-pre-live-production-site
- **Links/PRs:** [fix(web): drop GoatCounter from apps/web (GON-239)](https://github.com/gongbaodd/blog.gongbushang.com/pull/216)

Found by the QA-2 pre-soak gate ([GON-179](https://linear.app/gongbaodd/issue/GON-179/qa-2-pre-soak-gate-e2e-publish-rebuild-and-worker-cpu-on), report in PR [gongbaodd/blog.gongbushang.com#214](https://linear.app/gongbaodd/review/docsqa-qa-2-pre-soak-results-gon-179-64710e10fc19)).

`apps/web/src/footer/Footer.astro:231` loads GoatCounter (`//gc.zgo.at/count.js`, `data-goatcounter="https://gongbaodd.goatcounter.com/count"`) on every page, including the noindex soak site. The EmDash rule is no analytics until `PUBLIC_SITE_LIVE=true`. Mixpanel and AdSense are correctly absent.

## Owner decision needed

* **Keep GoatCounter**, which is cookie-less and was on the legacy site. Then gate it behind `PUBLIC_SITE_LIVE` like the other scripts, and update the rule and skill to name it.
* **Or drop it**, since Mixpanel replaces it.

## Done when

The soak site's HTML has no GoatCounter script, and the live build's behaviour matches the owner's choice.

---

### GON-240 — [QA-2] /tag/c%23/ and /api/tag/c%23/0.ndjson return 404 on the Worker
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Priority:** Low | **Created:** 2026-11-26 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-240/qa-2-tagcpercent23-and-apitagcpercent230ndjson-return-404-on-the
- **Links/PRs:** [fix(web): c# tag slug is c-sharp, old URLs 301 (GON-240)](https://github.com/gongbaodd/blog.gongbushang.com/pull/217)

Found by the QA-2 pre-soak gate ([GON-179](https://linear.app/gongbaodd/issue/GON-179/qa-2-pre-soak-gate-e2e-publish-rebuild-and-worker-cpu-on), PR [gongbaodd/blog.gongbushang.com#214](https://linear.app/gongbaodd/review/docsqa-qa-2-pre-soak-results-gon-179-64710e10fc19)), and also by the [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight) smoke script (PR [gongbaodd/blog.gongbushang.com#213](https://linear.app/gongbaodd/review/featcutover-growgenxyz-route-preflightsmoke-scripts-cut-1-runbook-gon-a34420a2b652)).

The build writes the C# tag to a directory literally named `c%23`. The Worker's asset handler decodes the request path to `c#`, so `/tag/c%23/` and `/api/tag/c%23/0.ndjson` return 404. The file-based `pnpm --filter web parity` doesn't catch this, because the files exist in `dist/client`.

**Not a regression.** The [GON-183](https://linear.app/gongbaodd/issue/GON-183/cut-1-prepare-the-growgenxyz-cutover-config-pr-preflight) smoke script found legacy `growgen.xyz` behaves the same. PR [gongbaodd/blog.gongbushang.com#213](https://linear.app/gongbaodd/review/featcutover-growgenxyz-route-preflightsmoke-scripts-cut-1-runbook-gon-a34420a2b652) allow-lists these two URLs and `/404.html` (which redirects with 307 to `/404`). So this doesn't block the soak or the cutover.

## Fix options

* Slug the tag to something filesystem-safe, such as `csharp`, and add a redirect from the old URL.
* Or write the directory decoded.

Then remove the allow-list entries from the smoke script.

---

### GON-241 — [SEARCH-1] Improve minisearch: Chinese tokenizer, prefix/fuzzy match, cached index
- **Status:** Done | **Labels:** claude-sonnet-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-241/search-1-improve-minisearch-chinese-tokenizer-prefixfuzzy-match-cached
- **Links/PRs:** [feat(web): CJK-aware minisearch (GON-241)](https://github.com/gongbaodd/blog.gongbushang.com/pull/218)

The owner chose to improve the site's existing minisearch before trying any hosted search ([GON-189](https://linear.app/gongbaodd/issue/GON-189/bl-search-evaluate-cloudflare-ai-search-requires-d1) is in the Backlog).

Today minisearch runs with default options. It splits on spaces and punctuation, so a Chinese sentence becomes one long token and Chinese search mostly doesn't work. There is no prefix or fuzzy match. The index is rebuilt every time Spotlight opens.

## Done when

* Chinese queries find posts by words inside a sentence, for example `游戏` finds posts with `游戏` in the title or body.
* English search still works, with prefix and light fuzzy matching. Title matches rank higher.
* The index is built once per page load, not every time Spotlight opens.
* Unit tests cover the tokenizer (Chinese, English, mixed) and the search options.
* `pnpm --filter web test` and `DERIVE_READONLY=1 pnpm --filter web build` pass. No new hosted service.

>>> Agent notes

* Code: `apps/web/src/stores/search.ts` (`loadPostsToIndex()` re-fetches `all.json` and `pv.growgen.xyz/pv`).
* Tokenizer: `Intl.Segmenter("zh", {granularity: "word"})`, with a fallback to CJK unigrams and bigrams; ASCII split on words. Use the same tokenizer for indexing and queries.
* `searchOptions: { prefix: true, fuzzy: 0.2, boost: { title: 3 } }`.
* See the [GON-189](https://linear.app/gongbaodd/issue/GON-189/bl-search-evaluate-cloudflare-ai-search-requires-d1) research comment for context.

>>>

---

### GON-243 — [CI-3] Build and deploy apps/web when web code lands on master
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Priority:** High | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-243/ci-3-build-and-deploy-appsweb-when-web-code-lands-on-master
- **Links/PRs:** [ci(web): deploy apps/web on push to master (GON-243)](https://github.com/gongbaodd/blog.gongbushang.com/pull/221)

## Problem

A push to `master` does not build or deploy the EmDash site ([next.growgen.xyz](<http://next.growgen.xyz>)).

* `web-ci.yml` runs only on `pull_request` and `workflow_dispatch`.
* `web-deploy.yml` runs only on `repository_dispatch` (admin publish), the nightly cron (02:17 UTC) and `workflow_dispatch`.

So a merged web fix reaches production only after the next admin publish or the nightly rebuild. Nothing checks that `master` itself still builds after a merge.

Example: PR [gongbaodd/blog.gongbushang.com#217](https://linear.app/gongbaodd/review/fixweb-c-tag-slug-is-c-sharp-old-urls-301-gon-240-688eb3cf23ec) ([GON-240](https://linear.app/gongbaodd/issue/GON-240/qa-2-tagcpercent23-and-apitagcpercent230ndjson-return-404-on-the)) merged at 2026-11-27 05:46 UTC. Only `admin-ci` and `admin-image` ran on that push. Neither `web-ci` nor `web-deploy` ran.

## Fix

Add a `push: branches: [master]` trigger to `web-deploy.yml`, filtered to web paths (`apps/web/**`, `supabase/**`, `pnpm-lock.yaml`, `pnpm-workspace.yaml`, `package.json`, `packages/shiki-plantuml`). Map the `push` event to `production` in the `target` job.

## Done when

* A merge that touches `apps/web` starts a `web-deploy` run on `master` and deploys to production.
* A merge that touches only legacy or admin files does not.
* `push` never applies migrations. `apply_migrations` stays manual only.
* `docs/plan/emdash/runbooks/ci.md` lists the new trigger.

>>> Agent notes

* `target` job case statement: add `push) want=production ;;`.
* Keep the `concurrency` group, so a publish dispatch and a push do not deploy at once.
* Check that `PUBLIC_SITE_LIVE` gating still holds on the push path.
* Related: [GON-219](https://linear.app/gongbaodd/issue/GON-219/ci-1-decide-whether-pr-ci-should-depend-on-live-production-data) (PR CI reading production data), [GON-151](https://linear.app/gongbaodd/issue/GON-151/inf-4-verify-web-deploy-and-web-guards-run-green-from-master) (web-deploy green from master).

>>>

---

### GON-246 — [CI-4] Guard against required checks that never report on a PR
- **Status:** Done | **Labels:** claude-opus-5.5, Improvement | **Priority:** High | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-246/ci-4-guard-against-required-checks-that-never-report-on-a-pr
- **Links/PRs:** [ci: guard required checks against workflow-level filters (GON-246)](https://github.com/gongbaodd/blog.gongbushang.com/pull/222), [PR #219: always report the required web check](https://github.com/gongbaodd/blog.gongbushang.com/pull/219)

## Problem

On 2026-11-27, PRs [gongbaodd/blog.gongbushang.com#207](https://linear.app/gongbaodd/review/gon-231-ci-runbook-ruleset-step-targets-master-only-1f01555d0c47), [gongbaodd/blog.gongbushang.com#208](https://linear.app/gongbaodd/review/ci-stop-legacy-sync-content-triggers-gon-166-b14f39e594bc), [gongbaodd/blog.gongbushang.com#214](https://linear.app/gongbaodd/review/docsqa-qa-2-pre-soak-results-gon-179-64710e10fc19) and [gongbaodd/blog.gongbushang.com#215](https://linear.app/gongbaodd/review/ci-add-claude-code-github-action-for-claude-mentions-gon-228-4f6c95478a7e) were stuck. `web` is the required check on master, but `web-ci.yml` had a workflow-level `paths:` filter. A PR that changes nothing in those paths never starts the workflow, so `web` waits forever. Nothing told anyone; the PRs just sat there.

PR [gongbaodd/blog.gongbushang.com#219](https://linear.app/gongbaodd/review/ci-always-report-the-required-web-check-fca3d1cdfb9a) fixes this one case: web-ci now runs on every PR, and a `changes` job skips the build when nothing relevant changed. A skipped job passes a required check.

This issue makes sure it can't happen again silently.

## Goal

1. **Static guard.** A CI check fails if any workflow that produces a required check (from the master ruleset) has a workflow-level `paths:`, `paths-ignore:` or `branches:` filter that can exclude a PR to master. It also fails if a required check name no longer matches any job name.
2. **Stuck-PR alarm.** Something reports an open, non-draft PR where a required check has been missing for more than \~1 hour after the last push. A scheduled workflow is fine; it must stay on the GitHub Actions free tier.
3. **Docs.** `docs/plan/emdash/runbooks/ci.md` explains the rule and how to add a new required check safely.

## Done when

* A PR that adds a workflow-level `paths:` filter to `web-ci.yml` fails the guard.
* Renaming the `web` job without updating the ruleset fails the guard.
* A test PR with a missing required check is reported by the alarm.

>>> Agent notes

* Required checks live in ruleset `protect-deploy-branches` (id 28165746): `gh api repos/gongbaodd/blog.gongbushang.com/rulesets/28165746 --jq '.rules[]|select(.type=="required_status_checks")'`. Reading rulesets may need a token beyond the default `GITHUB_TOKEN`; if so, keep a checked-in list of required check names and have the guard compare it with the ruleset when a token is available.
* Static guard can be a small node or bash+yq script under `scripts/` run from a cheap job in web-ci (no secrets, no DB). It must run on every PR, never path-filtered itself.
* Alarm idea: scheduled workflow, `gh pr list --json number,isDraft,statusCheckRollup,updatedAt`, flag PRs missing any required context; post a PR comment or open/update one GitHub issue. Don't spam: one comment per PR per head SHA.
* [GON-243](https://linear.app/gongbaodd/issue/GON-243/ci-3-build-and-deploy-appsweb-when-web-code-lands-on-master) will add push-to-master triggers to web workflows; make sure the guard looks only at `pull_request` triggers.
* Pattern from [gongbaodd/blog.gongbushang.com#219](https://linear.app/gongbaodd/review/ci-always-report-the-required-web-check-fca3d1cdfb9a): `changes` job + `needs: changes` + job-level `if:`; never a workflow-level filter on a required-check workflow.

>>>

---

### GON-247 — [ADMIN] Content preview in apps/admin does not work
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-247/admin-content-preview-in-appsadmin-does-not-work
- **Links/PRs:** [fix(admin): serve EmDash draft preview routes (GON-250, GON-247)](https://github.com/gongbaodd/blog.gongbushang.com/pull/224)

The owner reports that preview in the EmDash admin (`apps/admin`) does not work.

## Goal

Find out why preview fails, and fix it or file follow-ups.

## To check

* Reproduce on local (`pnpm admin:local`) and on production admin. Note what happens: error, blank page, wrong URL, 404, or Cloudflare Access block.
* Check how EmDash builds preview URLs and whether it needs a site URL or preview secret. `apps/admin/astro.config.mjs` and `apps/admin/src` have no preview config today.
* Check whether `apps/web` has a route that serves draft or preview content. The public site reads the `derived` schema, so drafts may never reach it.
* Check whether Cloudflare Access or the noindex gate (`PUBLIC_SITE_LIVE`) blocks the preview request.

## Done when

* The root cause is written in a comment.
* Preview works on local and production, or a follow-up issue covers the fix. If the fix needs dashboard or secret changes, add a `human` sub-issue.

>>> Agent notes

* Run `scout` first: EmDash may have a built-in preview feature or package.
* `grep -i preview apps/admin` only matches `previewUrl` in `emdash-env.d.ts` (media field) and the `astro preview` script.

>>>

---

### GON-248 — [CHORE-3] Add a cleanup subagent that removes local worktrees and branches after a job is done
- **Status:** Done | **Labels:** claude-opus-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-248/chore-3-add-a-cleanup-subagent-that-removes-local-worktrees-and
- **Links/PRs:** [chore: add worktree/branch cleanup script and agent (GON-248)](https://github.com/gongbaodd/blog.gongbushang.com/pull/223)

## Problem

Agent worktrees and branches pile up after each story. We have pruned them by hand twice ([GON-206](https://linear.app/gongbaodd/issue/GON-206/chore-1-prune-stale-agent-worktrees-and-branches), [GON-231](https://linear.app/gongbaodd/issue/GON-231/chore-2-retire-featemdash-and-prune-merged-branches-and-worktrees)). Today there are 11 agent worktrees under `.claude/worktrees/` and 23 local branches, most for PRs that are already merged.

## Goal

Add a project subagent that cleans up after a job is done, so the lead can call it at the end of every story instead of opening a new chore ticket.

## What it does

1. Lists local worktrees (`git worktree list`) and local branches.
2. For each one, checks whether the job is done: its PR is merged or closed (`gh pr list --state all --head <branch>`), or the branch is fully merged into `master`.
3. Removes only done ones: `git worktree remove`, then `git branch -d` (or `-D` only when the PR was squash-merged and `gh` confirms it merged).
4. Runs `git worktree prune` and `git fetch --prune`.
5. Reports what it removed and what it kept, with the reason.

## Safety rules

* Never touch the main checkout, `master`, or the current branch.
* Skip any worktree with uncommitted changes, untracked files, or unpushed commits. Report it instead.
* Skip branches with an open PR, or with no PR and unmerged commits.
* Before removing a worktree, check it for a copied `.env` and report it (see the worktree `.env` memory note).
* Local only. Never delete remote branches.
* Never run `pnpm install` or touch the lockfile.

## Acceptance

* `.claude/agents/<name>.md` exists with a clear description so the lead knows when to call it.
* A dry-run mode lists what would be removed without removing anything.
* The lead's workflow (emdash skill or archivist step) says to call it after each merged story.
* Tried once on the current pile: the merged worktrees above are removed, anything unsafe is reported and kept.

>>> Agent notes

* Existing agents live in `.claude/agents/` (archivist, builder-core, builder-infra, migrator, scout, tester). Tools needed: Read, Bash.
* Could be a script (`packages/scripts/prune-worktrees.sh`) the subagent wraps, so the owner can also run it by hand.
* Worktrees named `agent-*` are created by the Agent tool with `isolation: "worktree"`; `qa2-GON-179` was made by hand. Treat both the same.

>>>

---

### GON-249 — [ADM] Markdown field widget for body_md (CodeMirror 6 spike)
- **Status:** Done | **Labels:** claude-opus-5.5, Feature | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-249/adm-markdown-field-widget-for-body-md-codemirror-6-spike
- **Links/PRs:** [feat(admin): full screen mode for the Markdown editor (GON-249)](https://github.com/gongbaodd/blog.gongbushang.com/pull/238), [fix(schema): set-body-widget fails clearly when Access redirects (GON-249)](https://github.com/gongbaodd/blog.gongbushang.com/pull/237), [feat(admin): CodeMirror 6 Markdown widget for body_md (GON-249)](https://github.com/gongbaodd/blog.gongbushang.com/pull/236)

Give the admin a code-style editor for post bodies. Posts stay raw Markdown in `body_md`, so nothing is lost. Follow-up to [GON-186](https://linear.app/gongbaodd/issue/GON-186/bl-pt-evaluate-emdash-portable-text-for-post-bodies), which rejected Portable Text.

## What

* A **CodeMirror 6** editor on `body_md` in `apps/admin`, added as an EmDash 1.6 native plugin field widget.
* A split preview that matches the public post: KaTeX, Mermaid, PlantUML and `{.class}` attributes.
* Image insert through the EmDash media library, which already uses the Cloudinary provider.

## Resource budget (Altare container: 1 GB RAM, 50% CPU, 6 GB disk)

* **The editor runs in the browser.** The container only serves its static JS bundle, so it adds no RAM or CPU on the server.
* **The preview must render in the browser too.** Rendering it on the server (Shiki + KaTeX in Node) would add memory and a CPU spike on every keystroke. That is the one part that could push past 1 GB. Load only the Shiki languages the corpus uses.
* **Disk:** the image is built in GitHub Actions and pulled from GHCR, so nothing is built on Altare. Expect the image to grow by tens of MB, against about 615 MB now and 6 GB available.
* **Scaling:** not expected. Measure it in the spike before changing the Altare plan.

## Done when

* The widget renders for `body_md` in the `apps/admin` Docker build. The spike settles which key EmDash 1.6.0 reads: the `fields` export (docs) or `fieldWidgets` (installed types). `pnpm --filter admin check:secrets` passes.
* Opening and saving all 995 posts (992 `.md`, 3 `.mdx`) leaves `body_md` byte-identical.
* The preview matches the public post on a sample set that includes the 3 MDX posts.
* Image insert goes through the EmDash media library, with no new paid tier.
* Bundle size and the container's idle and peak RAM, measured locally under a 1 GB limit, are recorded. No CDN loader.
* Desktop is the supported target. Read-only on mobile is acceptable.

>>> Agent notes

* Research: `docs/plan/emdash/research/gon-186-online-editor.md`. Rejected: [vscode.dev](<http://vscode.dev>) or [github.dev](<http://github.dev>) (a second source of truth), code-server (needs an always-on host), Monaco (heavier, poor on touch).
* Preview pipeline: `apps/web/src/lib/markdown.ts` `renderMarkdown`, plus the client-side Mermaid script. Precedent for the admin importing from apps/web: `apps/admin/src/cloudinary-media.ts`. The Dockerfile copies the shared web modules one by one, so add any new ones there.
* Measure RAM with `docker run --memory=1g --cpus=0.5`.
* Estimate: 1-day spike, then 2–3 days for the widget, preview, upload and tests.

>>>

---

### GON-250 — [ADMIN] Add draft preview route to apps/admin (fix for GON-247)
- **Status:** Done | **Labels:** claude-opus-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-250/admin-add-draft-preview-route-to-appsadmin-fix-for-gon-247
- **Links/PRs:** [fix(admin): serve EmDash draft preview routes (GON-250, GON-247)](https://github.com/gongbaodd/blog.gongbushang.com/pull/224)

Fix for [GON-247](https://linear.app/gongbaodd/issue/GON-247/admin-content-preview-in-appsadmin-does-not-work): the EmDash preview button opens a relative URL on the admin origin, and `apps/admin` has no route for it, so it 404s.

## Plan

* Add `apps/admin/src/pages/posts/[slug].astro` and `podcast/[slug].astro` (`prerender = false`). Match the collection `urlPattern` values in `apps/web/scripts/schema/apply.mjs` (`/posts/{slug}`, `/podcast/{slug}`). Gallery uses `/{slug}`: either change that pattern to `/gallery/{slug}` or skip gallery preview.
* In each route call `verifyPreviewToken({ url, secret })` from `emdash` (secret from the DB-stored preview secret; `emdash` resolves it itself via `resolveSecretsCached`, no env var needed). Check `contentId` equals `<collection>:<id>`. Return 403 on failure.
* Load the draft with `getEmDashEntry(collection, slug)` (preview/draft aware when `_preview` is present) and render title, cover and body.
* Body is markdown. Rendering needs `@astrojs/markdown-remark` (already used by `apps/web/src/lib/markdown.ts`) as a dependency of `apps/admin`. That needs a lockfile change, so do it in a session that may run `pnpm install`. A no-dependency fallback is an escaped `<pre>` view.
* Keep `check:secrets` green, add a vitest for the token check, add a smoke step against local Supabase.
* Note: the real public URLs are `/<category>/<yyyy>/<mm>/<dd>/<slug>/`. A pixel-exact preview on `apps/web` is not possible because it is prerendered from published content.

---

### GON-251 — [QA-3] apps/web build times out: getSocialLinks queries the DB on every prerendered page
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Priority:** Urgent | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-251/qa-3-appsweb-build-times-out-getsociallinks-queries-the-db-on-every
- **Links/PRs:** [fix(web): fetch the social menu once per build (GON-251)](https://github.com/gongbaodd/blog.gongbushang.com/pull/225)

## Problem

Since [GON-226](https://linear.app/gongbaodd/issue/GON-226/store-social-media-links-in-emdash-and-render-them-in-the-footer) (PR [gongbaodd/blog.gongbushang.com#212](https://linear.app/gongbaodd/review/social-links-from-emdash-menu-gon-226-a9b36a188f2c)), every full `apps/web` build takes about 1.1 s per prerendered page. On PR [gongbaodd/blog.gongbushang.com#221](https://linear.app/gongbaodd/review/ciweb-deploy-appsweb-on-push-to-master-gon-243-1fae6786fbcc) ([GON-243](https://linear.app/gongbaodd/issue/GON-243/ci-3-build-and-deploy-appsweb-when-web-code-lands-on-master)), the `web` check hit the 30-minute job timeout twice in the Build step. Before [gongbaodd/blog.gongbushang.com#212](https://linear.app/gongbaodd/review/social-links-from-emdash-menu-gon-226-a9b36a188f2c), a full build took about 4 minutes.

`getSocialLinks()` in `apps/web/src/lib/social-links.ts` calls `getMenu("social")` from `emdash`. That is one database round-trip, and it runs every time `Footer.astro` and `Follow.astro` render, so it happens on every page.

This affects every web PR, the nightly `web-deploy`, and the push-to-master deploy from [GON-243](https://linear.app/gongbaodd/issue/GON-243/ci-3-build-and-deploy-appsweb-when-web-code-lands-on-master).

## Fix

Fetch the menu once per build: keep a module-level promise in `getSocialLinks` and add a reset hook for tests.

## Done when

* The `web` check on a PR that touches `apps/web` finishes well under the timeout, back to about 4–5 minutes.
* The social-links tests pass.

---

### GON-252 — [ADM] Admin: support Google OAuth sign-in
- **Status:** Done | **Labels:** Feature, agy-neon-4 | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-252/adm-admin-support-google-oauth-sign-in
- **Links/PRs:** [feat(admin): Sign in with Google with an email allow-list (GON-252)](https://github.com/gongbaodd/blog.gongbushang.com/pull/245)

## Goal

Let the owner sign in to the EmDash admin (`apps/admin`) with a Google account, alongside the current passkey login.

## Scope

* Add a "Sign in with Google" option to the admin login.
* Only allow-listed Google accounts can sign in. Every other account is refused.
* Passkey login keeps working.
* The Cloudflare Access check (`apps/admin/src/access.ts`) stays in front of the admin in production. Google sign-in does not replace it.
* Works in `local` and `production`.

## Done when

* The owner can sign in with Google on local and on the production admin.
* A Google account that is not on the allow-list gets an error and no session.
* The client secret is read from env at runtime, never baked into the image (`pnpm --filter admin check:secrets` passes).
* Tests cover the allow-list and the refused-account path.
* The setup steps are written up in the admin runbook.

## Owner part

The owner must create the Google Cloud OAuth client and set the secrets. That part is a separate `human` sub-issue that blocks this one.

>>> Agent notes

* Run `scout` first. Check whether EmDash 1.5 already has an auth provider or plugin for OAuth/OIDC (Google) before writing custom code. Also look at the `@emdash-cms` registry.
* Alternative if EmDash has nothing: add Google as an identity provider in the Cloudflare Access application. That gives Google login at the edge with no app code. It does not give an EmDash session, so passkeys would still be needed. Write down which option was chosen and why.
* Redirect URIs needed: the local admin origin (port 4322) and the production admin origin. The passkey RP ID comes from `EMDASH_SITE_URL` / `SITE_URL` (`apps/admin/astro.config.mjs`); use the same origin for the callback.
* Suggested env names: `GOOGLE_OAUTH_CLIENT_ID`, `GOOGLE_OAUTH_CLIENT_SECRET`, `ADMIN_ALLOWED_EMAILS`. Check that the Google `email_verified` claim is true.
* Free tier only. Google OAuth for a test-mode app with one user costs nothing.
* Security-sensitive: get a review sub-issue (`agy-neon-4`, or a different Claude model if agy is rate-limited).

>>>

---

### GON-253 — [ADM-a] Owner: create the Google OAuth client for the admin and set its secrets
- **Status:** Done | **Parent:** GON-252 | **Labels:** human, Feature | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-253/adm-a-owner-create-the-google-oauth-client-for-the-admin-and-set-its

Owner steps for [GON-252](https://linear.app/gongbaodd/issue/GON-252/adm-admin-support-google-oauth-sign-in). Agents must not do these.

1. In Google Cloud Console, create an OAuth consent screen (External, Testing mode) and add your own Google account as a test user.
2. Create an OAuth client ID of type "Web application".
3. Add the redirect URIs that [GON-252](https://linear.app/gongbaodd/issue/GON-252/adm-admin-support-google-oauth-sign-in) lists (local admin on port 4322 and the production admin origin).
4. Put `EMDASH_OAUTH_GOOGLE_CLIENT_ID`, `EMDASH_OAUTH_GOOGLE_CLIENT_SECRET` and `ADMIN_ALLOWED_EMAILS` in the repo-root `.env` (local) and in the production admin's runtime env. Do not commit them.
5. Comment here when done.

If [GON-252](https://linear.app/gongbaodd/issue/GON-252/adm-admin-support-google-oauth-sign-in) picks the Cloudflare Access option instead, the step is different: add Google as a login method in Cloudflare Zero Trust. [GON-252](https://linear.app/gongbaodd/issue/GON-252/adm-admin-support-google-oauth-sign-in) will say which one.

---

### GON-254 — [CUT-2a] Delete the legacy src/ site, its root config, e2e suite and legacy workflows
- **Status:** Done | **Parent:** GON-184 | **Labels:** claude-opus-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-254/cut-2a-delete-the-legacy-src-site-its-root-config-e2e-suite-and-legacy
- **Links/PRs:** [chore(cut-2a): delete legacy src/ site, root config, e2e and legacy workflows (GON-254)](https://github.com/gongbaodd/blog.gongbushang.com/pull/226)

The legacy site no longer builds or deploys (auto-build paused in [GON-217](https://linear.app/gongbaodd/issue/GON-217/owner-5a-pause-legacy-growgen-auto-build-then-merge-featemdash-master)). The owner wants the repo cleaned now, without waiting for CUT-1. Deleting files does not touch the deployed `growgen` Worker, so `growgen.xyz` keeps serving until [GON-214](https://linear.app/gongbaodd/issue/GON-214/owner-6-go-live-switch-growgenxyz-to-growgen-web-cut-1). Rollback stays possible from git history.

## Scope (one PR)

- [ ] Delete `src/` and the `src/content` submodule (`git rm`, `.gitmodules` entry). Keep the `packages/shiki-plantuml` submodule.
- [ ] Delete root files that only serve `src/`: `astro.config.mjs`, `postcss.config.mjs`, `tailwind.config.cjs`, `vercel.json`, `.vercelignore`, root `wrangler.json` (the legacy `growgen` Worker config), `jsrepo.json`, `vitest.config.ts` / `vitest.setup.ts` if only legacy tests use them.
- [ ] Delete the legacy e2e suite: `e2e/`, `cucumber.mjs`, `.github/workflows/e2e.yml`, and `scripts/hydration-check.mjs` / `scripts/audit-thin-pages.mjs` if nothing in `apps/` uses them.
- [ ] Delete `.github/workflows/sync-content.yml` (also closes the SEC-05 injection note).
- [ ] Root `package.json`: drop legacy scripts (`dev`, `start`, `build`, `preview`, `astro`, `clone`, `content:prepare`, `gallery:prepare`, `test:e2e*`, `check:hydration`, `resume:pdfs` if unused) and the dependencies only they need. Fix `workspaces` to match `pnpm-workspace.yaml`. Run `pnpm install` in the main checkout only.
- [ ] Remove `src/`-only entries from the root `tsconfig.json`.

## Done when

`pnpm --filter web build`, `pnpm --filter web test`, `pnpm --filter web parity`, `pnpm --filter admin check:secrets` and all PR checks pass.

>>> Agent notes

* `packages/consts/config.js` points generated paths at `src/content/generated/`. Confirm `apps/web` no longer reads them before removing the submodule (`grep -rn "src/content" apps packages`).
* Workers note: the legacy `growgen` Worker itself is deleted by the owner in [GON-215](https://linear.app/gongbaodd/issue/GON-215/owner-7-delete-the-legacy-growgen-and-growgen-web-testing-workers), after CUT-1. Do not delete it from here.
* Lockfile: install only in the main checkout (worktree installs prune it).
* Packages are handled separately in CUT-2b.

>>>

---

### GON-255 — [CUT-2b] Delete legacy-only packages/* and stray leftover folders
- **Status:** Done | **Parent:** GON-184 | **Labels:** claude-sonnet-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-255/cut-2b-delete-legacy-only-packages-and-stray-leftover-folders
- **Links/PRs:** [chore(cut-2b): re-land legacy package deletion on master (GON-255)](https://github.com/gongbaodd/blog.gongbushang.com/pull/230), [chore(cut-2b): delete legacy-only packages and stray folders (GON-255)](https://github.com/gongbaodd/blog.gongbushang.com/pull/227)

After CUT-2a, many `packages/*` have no consumer left. Delete every package that `apps/web` and `apps/admin` do not import, plus leftover folders that are not tracked code.

## Scope

- [ ] For each package, check its consumers (`grep -rn "packages/<name>" apps packages --exclude-dir=node_modules`). Delete it only if nothing outside itself and `src/` uses it.
- [ ] Known leftovers with no source (only `node_modules`): `packages/pv-counter`, `packages/llm`. Delete the folders.
- [ ] Stray root folders: `future/`, `tmp/`, `dist/`, `e2e-results/`, `target/` (build output). Delete them and make sure `.gitignore` covers the build ones.
- [ ] Update workspace members: `Cargo.toml` and `pyproject.toml` must list only packages that still exist. Keep `umap`, `rag-umap`, `fetch-podcast`, `shiki-plantuml` unless the grep shows they are unused.
- [ ] Run `pnpm install` in the main checkout only.

## Done when

The same checks as CUT-2a pass, and `cargo metadata` / `uv sync` still resolve.

>>> Agent notes

At the time of writing, `apps/` references these packages: `utils`, `metadata-embedding`, `resume`, `post-embedding`, `image`, `content-prepare`, `image-metadata`, `embedding`, `particle-hero`, `layouts`, `hero`, `fetch-podcast`, `consts`, `ads`, `umap`, `shadcn`, `components`, `shiki-plantuml`. Some hits may be comments or docs, so check each one. [GON-184](https://linear.app/gongbaodd/issue/GON-184/cut-2-retire-the-legacy-src-site-its-packages-the-content-submodule)'s original list (`embedding`, `post-embedding`, `depth-estimation`, `image-metadata`, `prepare-gallery`, `content-prepare`) may conflict with this; the grep wins. A package that `apps/web` still needs but only partly uses can stay; moving it is CUT-2c.

>>>

---

### GON-256 — [CUT-2c] Reorganize the folder structure around apps/ (move or merge surviving packages)
- **Status:** Done | **Parent:** GON-184 | **Labels:** claude-opus-5.5, Improvement | **Priority:** Low | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-256/cut-2c-reorganize-the-folder-structure-around-apps-move-or-merge
- **Links/PRs:** [chore(cut-2c): reorganize the layout around apps/ (GON-256)](https://github.com/gongbaodd/blog.gongbushang.com/pull/231)

After CUT-2a and CUT-2b, the repo only holds the EmDash apps and the packages they use. Make the layout match that.

## Scope

- [ ] Write a short target layout first (post it as a comment for the owner to approve before moving anything). Starting proposal:
  * `apps/web`, `apps/admin` (and `apps/colorize` if it is still its own Worker).
  * `packages/`: only code shared by two or more apps, or real libraries (`shiki-plantuml`, `umap`, `rag-umap`).
  * Code used by only one app moves into that app (for example `apps/web/src/...`).
  * Root keeps only workspace config: `package.json`, `pnpm-workspace.yaml`, `Cargo.toml`, `pyproject.toml`, `supabase/`, `docs/`, `.github/`, `.agents/`.
- [ ] Move or merge packages per the approved layout. Remove the `@/packages/...` path alias if nothing needs it.
- [ ] Update `apps/web` / `apps/admin` imports, tsconfig paths, Dockerfile `COPY` lines and CI path filters (`web-ci.yml`, `admin-ci.yml`, `admin-image.yml`).

## Done when

All app builds, tests, the admin Docker image build and PR checks pass. Docs updates are [GON-185](https://linear.app/gongbaodd/issue/GON-185/cut-3-drop-legacy-sections-from-claudemd-agentsmd-and-skills-final).

>>> Agent notes

* `apps/admin` Docker builds copy workspace packages; check `.dockerignore` and the Dockerfile after every move.
* Keep moves in separate commits from edits so review stays readable (`git mv`).

>>>

---

### GON-258 — [CUT-2a review] Review PR #226 (delete legacy src/ site)
- **Status:** Done | **Parent:** GON-254 | **Labels:** claude-sonnet-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-258/cut-2a-review-review-pr-226-delete-legacy-src-site

Review of [GON-254](https://linear.app/gongbaodd/issue/GON-254/cut-2a-delete-the-legacy-src-site-its-root-config-e2e-suite-and-legacy), built by claude-opus-5.5. Reviewer is a different model (claude-sonnet-5.5).

PR: [gongbaodd/blog.gongbushang.com#226](https://linear.app/gongbaodd/review/chorecut-2a-delete-legacy-src-site-root-config-e2e-and-legacy-449c81bd92ad)

Check:

* Nothing deleted is still used by `apps/`, `supabase/` or the kept workflows.
* The root `package.json` and lockfile changes drop only dependencies that nothing references.
* The required "web" check still runs.
* No secrets appear in the diff.

Post the findings as a comment here.

---

### GON-259 — [CUT-2d] Delete or re-point apps/web scripts that read the removed src/content
- **Status:** Done | **Parent:** GON-184 | **Labels:** claude-sonnet-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-259/cut-2d-delete-or-re-point-appsweb-scripts-that-read-the-removed
- **Links/PRs:** [chore(cut-2d): drop scripts that read the removed src/content (GON-259)](https://github.com/gongbaodd/blog.gongbushang.com/pull/228)

After [GON-254](https://linear.app/gongbaodd/issue/GON-254/cut-2a-delete-the-legacy-src-site-its-root-config-e2e-suite-and-legacy) removed the `src/content` submodule, some `apps/web` scripts still read it. These scripts are opt-in or one-shot. The default build and derive never run them.

Affected (from the [GON-258](https://linear.app/gongbaodd/issue/GON-258/cut-2a-review-review-pr-226-delete-legacy-src-site) review):

* `apps/web/scripts/derive/index.ts:16,67`: the `DERIVE_PARITY_LEGACY=1` path
* `apps/web/scripts/derive/seed-from-legacy.ts:23`
* `apps/web/scripts/derive/seed-media.ts:21`
* `apps/web/scripts/dev/seed-sample-posts.mjs:24`
* `apps/web/scripts/import/mig0` to `mig7`: one-off migration scripts, already run

## To do

* Check that no workflow, runbook or package script still runs these, and that `DERIVE_PARITY_LEGACY` is not part of the CUT-1 preflight.
* Delete the migration scripts and legacy-parity paths that are no longer used. Re-point any that local dev still needs, such as sample seeding, at the EmDash database.
* Update the runbooks that mention them.

## Done when

`grep -rn "src/content" apps` returns nothing, or only intended history. Web build, test and parity pass.

---

### GON-261 — [CUT-2b review] Review PR #227 (delete legacy-only packages)
- **Status:** Done | **Parent:** GON-255 | **Labels:** claude-opus-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-261/cut-2b-review-review-pr-227-delete-legacy-only-packages

Review of [GON-255](https://linear.app/gongbaodd/issue/GON-255/cut-2b-delete-legacy-only-packages-and-stray-leftover-folders), built by claude-sonnet-5.5. Reviewer is a different model (claude-opus-5.5).

PR: [gongbaodd/blog.gongbushang.com#227](https://linear.app/gongbaodd/review/chorecut-2b-delete-legacy-only-packages-and-stray-folders-gon-255-42ab34945f6b) (stacked on [gongbaodd/blog.gongbushang.com#226](https://linear.app/gongbaodd/review/chorecut-2a-delete-legacy-src-site-root-config-e2e-and-legacy-449c81bd92ad))

The reviewer posts findings as a comment here.

---

### GON-262 — [CUT-2d review] Review PR #228 (drop scripts reading src/content)
- **Status:** Done | **Parent:** GON-259 | **Labels:** claude-opus-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-262/cut-2d-review-review-pr-228-drop-scripts-reading-srccontent

Review of [GON-259](https://linear.app/gongbaodd/issue/GON-259/cut-2d-delete-or-re-point-appsweb-scripts-that-read-the-removed), built by claude-sonnet-5.5. Reviewer is claude-opus-5.5.

PR: [gongbaodd/blog.gongbushang.com#228](https://linear.app/gongbaodd/review/chorecut-2d-drop-scripts-that-read-the-removed-srccontent-gon-259-7ae420731be8) (stacked on [gongbaodd/blog.gongbushang.com#227](https://linear.app/gongbaodd/review/chorecut-2b-delete-legacy-only-packages-and-stray-folders-gon-255-42ab34945f6b) → [gongbaodd/blog.gongbushang.com#226](https://linear.app/gongbaodd/review/chorecut-2a-delete-legacy-src-site-root-config-e2e-and-legacy-449c81bd92ad))

The same reviewer also re-reviews the fix commits on [gongbaodd/blog.gongbushang.com#227](https://linear.app/gongbaodd/review/chorecut-2b-delete-legacy-only-packages-and-stray-folders-gon-255-42ab34945f6b) ([GON-261](https://linear.app/gongbaodd/issue/GON-261/cut-2b-review-review-pr-227-delete-legacy-only-packages) follow-up). The reviewer posts findings as a comment here.

---

### GON-263 — [DATA-3] Re-key production post embeddings to Workers AI after the local provider was retired
- **Status:** Done | **Labels:** claude-opus-5.5, Improvement | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-263/data-3-re-key-production-post-embeddings-to-workers-ai-after-the-local

[GON-255](https://linear.app/gongbaodd/issue/GON-255/cut-2b-delete-legacy-only-packages-and-stray-leftover-folders) retired derive's `local` (LM Studio) embedding provider. Derive now keys embeddings to the Workers AI model only. The `web-deploy` workflow has no Workers AI credentials, so it cannot embed.

If production still holds embeddings made with LM Studio, every deploy logs the whole corpus as "kept from a previous model" and "model switch incomplete". The site output is unchanged: the old vectors are reused and the UMAP layout stays stable. The warnings are noise, though, and they hide real gaps.

## To do

* Check which model the production `derived` embedding rows are keyed to (read-only query).
* If any row is keyed to LM Studio, choose one of these. Each needs the owner's go-ahead:
  * Run `pnpm --filter web derive` once with Workers AI credentials against production. This re-embeds and moves the UMAP layout.
  * Or add `CF_ACCOUNT_ID` / `CF_AI_TOKEN` to the `production` GitHub environment, so `web-deploy` can embed by itself. Check free-tier Workers AI neurons for 995 posts first.

## Done when

A deploy build logs no "model switch incomplete" warning.

---

### GON-264 — [CHORE-4] Clean redundant local files left after CUT-2 (ignored build output, legacy caches, stale worktrees)
- **Status:** Done | **Parent:** GON-184 | **Labels:** claude-sonnet-5.5, Improvement | **Priority:** Low | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-264/chore-4-clean-redundant-local-files-left-after-cut-2-ignored-build
- **Links/PRs:** [chore: add pnpm clean for regenerable build output (GON-264)](https://github.com/gongbaodd/blog.gongbushang.com/pull/232)

CUT-2 removed the legacy `src/` site and several packages, but the main checkout still holds a lot of git-ignored files on disk that nothing uses any more. They waste about 8 GB and make it hard to tell what is live.

This is local-only cleanup. No commits are needed except an optional `pnpm clean` script.

## What to remove

Measured on 2026-11-27 in the main checkout:

| Path | Size | Why it is redundant |
| -- | -- | -- |
| `.claude/worktrees/*` (15 worktrees) | 6.8 GB | Agent worktrees for finished stories ([GON-166](https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-disable-sync-contentyml-and-run-the), 179, 183, 219, 226–228, 233, 239–243, 246, 248, 250). |
| `apps/web/dist/`, `apps/web/dist-e2e/` | 775 MB | Build output. Rebuilt by `pnpm --filter web build`. |
| `apps/web/.wrangler/` | 305 MB | Local wrangler state and cache. |
| `apps/admin/dist/` | 39 MB | Build output. |
| `.astro/` (repo root) | 15 MB | Type cache of the deleted legacy `src/` site. |
| `apps/web/.dev.vars.testing`, `apps/web/.dev.vars.off` | small | The `testing` environment was dropped. Only `local` and `production` exist. |
| `packages/*/node_modules/` for packages that no longer exist, and any orphan `node_modules` | varies | Left behind when packages were deleted. |
| `.DS_Store` files | small | macOS noise. |

## What must stay

* Every `.env` file (`.env`, `apps/web/.env`, `apps/admin/.env`, `apps/admin/.env.production`). Do not delete, move or print them.
* `target/` while the Cargo workspace (`packages/umap`, `packages/rag-umap`) still exists. [GON-256](https://linear.app/gongbaodd/issue/GON-256/cut-2c-reorganize-the-folder-structure-around-apps-move-or-merge) may move it, so check first.
* `supabase/.branches`, `supabase/.temp` (local Supabase state).
* Any worktree whose branch has an open PR or unpushed commits.

## Acceptance criteria

* Stale worktrees and their local branches are removed with the `cleanup` subagent ([GON-248](https://linear.app/gongbaodd/issue/GON-248/chore-3-add-a-cleanup-subagent-that-removes-local-worktrees-and)), not by hand. Its report lists what it removed and kept.
* The paths in the table above are gone, except anything the checks above say to keep.
* `pnpm install`, `pnpm --filter web build` (with `DERIVE_READONLY=1`), `pnpm --filter web test` and `pnpm --filter admin build` still pass after the cleanup.
* A comment on this issue lists what was removed and the disk space freed.
* Optional: add a root `pnpm clean` script that removes only regenerable build output (`dist`, `dist-e2e`, `.astro`, `.wrangler`), so this does not pile up again.

## Notes

Do this after [GON-256](https://linear.app/gongbaodd/issue/GON-256/cut-2c-reorganize-the-folder-structure-around-apps-move-or-merge) (folder reorganisation) merges. That PR may move packages and leave more orphan folders behind.

>>> Agent notes

* Inventory command: `git status --ignored --porcelain` and `git worktree list`.
* Before any `rm -rf`, print the target list and check each path is git-ignored and not tracked (`git ls-files <path>` is empty).
* Check `.dev.vars.*` contents only to confirm they hold no values that are missing from `.env`; never echo secrets into logs or comments.
* Worktree installs prune the lockfile: run `pnpm install` only in the main checkout.
* Sign comments with `**[claude-sonnet-5.5]**`.

>>>

---

### GON-265 — [ADM] Admin: add button to sync latest Spotify podcast episodes from RSS
- **Status:** Done | **Labels:** Feature, human | **Priority:** Medium | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-265/adm-admin-add-button-to-sync-latest-spotify-podcast-episodes-from-rss
- **Links/PRs:** [feat(admin): add Spotify podcast RSS sync button (GON-265)](https://github.com/gongbaodd/blog.gongbushang.com/pull/229)

## Context

Currently, pulling newly published Spotify podcast episodes into the EmDash `podcasts` collection requires running the CLI manually (`pnpm fetch:podcast -- --emdash <admin-url>` with `EMDASH_TOKEN` and Cloudflare Access `EMDASH_HEADERS`). `apps/admin` only links out to Spotify for Creators via the `service-dashboards` plugin (`apps/admin/src/dashboards/links.ts`).

## Goal

Add a button in `apps/admin` so the owner can pull the latest podcast episodes directly from the Spotify/Anchor RSS feed into the database with one click from the admin UI.

## Scope & Requirements

* **Admin UI surface:** Add a button/action in `apps/admin` (for example via an EmDash native Block Kit plugin page/widget following the pattern in `apps/admin/src/dashboards/plugin.ts`, or an authenticated admin endpoint/page).
* **RSS fetch & idempotent insert-only sync:**
  * Fetch the podcast RSS feed (`https://anchor.fm/s/f483db10/podcast/rss` by default, optionally overridable via a runtime env var such as `PODCAST_RSS_URL`).
  * Match existing episodes in the `podcasts` collection by `legacy_id` across all statuses (drafts included) and **never overwrite** existing entries so manual admin edits survive.
  * Skip and report any episode whose RSS `pubDate` cannot be parsed (never write `pub_date: null`).
  * Publish newly created episodes so the public site picks them up on the next build. Ensure `rebuild-on-publish` doesn't spam multiple GitHub `repository_dispatch` calls if several new episodes are imported in one run (or document/debounce the dispatch).
  * Note: reuse or port the parsing/mapping rules from `packages/fetch-podcast/src/fetch-podcast.ts` and `packages/fetch-podcast/src/emdash.ts` (check whether `packages/fetch-podcast` is still present or moved/retired after [GON-256](https://linear.app/gongbaodd/issue/GON-256/cut-2c-reorganize-the-folder-structure-around-apps-move-or-merge)).
* **UI feedback:** Show a clear result summary after clicking the button: newly created episodes, count already present, skipped episodes (with reasons), and any channel metadata drift warnings against `apps/web/src/lib/podcast-channel.ts`.
* **Optional dry-run / preview:** Consider a "Check for new episodes" preview step before importing.
* **Security &** `apps/admin` **guardrails:**
  * Strictly gated behind Cloudflare Access (`apps/admin/src/outer.ts`) and EmDash admin auth.
  * Do not allow user-supplied arbitrary URLs from the browser (prevent SSRF — only fetch the configured RSS feed URL).
  * Add any new runtime env var to `apps/admin/.env.example` and ensure `pnpm --filter admin check:secrets` passes.

## Acceptance Criteria

- [ ] Clicking the sync button in `apps/admin` fetches the Spotify RSS feed and creates + publishes any missing episodes in the `podcasts` collection.
- [ ] Re-clicking when no new episodes exist is a safe no-op (existing episodes are untouched).
- [ ] UI displays counts/titles of created, existing, and skipped episodes, plus any channel drift warnings or fetch errors.
- [ ] Unit tests cover RSS parsing, idempotency, unparseable dates, channel drift, and auth/error handling.
- [ ] `pnpm --filter admin typecheck`, `test`, `check:secrets`, `build`, and `smoke` pass.

---

### GON-266 — [DATA-4] web-deploy cannot embed new posts or episodes (no Workers AI credentials)
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-266/data-4-web-deploy-cannot-embed-new-posts-or-episodes-no-workers-ai
- **Links/PRs:** [fix(ci): pass the Workers AI token to the web-deploy build (GON-266)](https://github.com/gongbaodd/blog.gongbushang.com/pull/234)

The `web-deploy` workflow runs derive without `CF_ACCOUNT_ID` / `CF_AI_TOKEN`. Derive therefore cannot embed anything new. Every post or podcast episode added after cutover gets no embedding. It is left out of related posts and `/umap` until someone runs derive by hand with credentials.

It already happens: podcast episode `ep-e3t44bk` has no embedding. `web-deploy` run 46016229798 (master, 2026-11-27) logged:

```
[derive] WARNING: Cloudflare Workers AI credentials not configured (set CF_ACCOUNT_ID and CF_AI_TOKEN); 1 episode(s) not embedded.
[derive] podcast: 151 episodes, embeddings: 150 cached, 0 embedded, 1 missing, ...
```

Found while closing [GON-263](https://linear.app/gongbaodd/issue/GON-263/data-3-re-key-production-post-embeddings-to-workers-ai-after-the-local).

## To do

* Check that the Workers AI free tier covers what deploys need. Normally only new items are embedded, since cached rows are reused.
* Create a Cloudflare API token scoped to Workers AI only. Add `CF_ACCOUNT_ID` and `CF_AI_TOKEN` to the `production` GitHub environment. Owner step.
* Pass both to the derive step in `web-deploy`, if the workflow does not already.
* Re-run `web-deploy`. That embeds `ep-e3t44bk`.

## Done when

A deploy build logs `0 missing` for posts and podcast, and no "credentials not configured" warning.

---

### GON-267 — [DATA-5] web-deploy does not build the UMAP binary, so /umap never updates for new posts
- **Status:** Done | **Labels:** claude-opus-5.5, Bug | **Created:** 2026-11-27 | **Completed:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-267/data-5-web-deploy-does-not-build-the-umap-binary-so-umap-never-updates
- **Links/PRs:** [fix(ci): build or restore the UMAP binary in web-deploy (GON-267)](https://github.com/gongbaodd/blog.gongbushang.com/pull/235)

`web-deploy` never runs `pnpm umap:build`. Derive cannot find the Rust UMAP binary, so it reuses the previous layout. A new or edited post gets an embedding and shows up in related posts ([GON-266](https://linear.app/gongbaodd/issue/GON-266/data-4-web-deploy-cannot-embed-new-posts-or-episodes-no-workers-ai)), but the `/umap` layout is not recomputed. It updates only when someone rebuilds locally.

Seen in `web-deploy` run 46022075421 (master, 2026-11-27):

```
[derive] WARNING: UMAP not recomputed (UMAP binary not found at .../target/release/umap. Run `pnpm umap:build` first.); reusing the previous layout
```

## To do

* In `web-deploy`, set up the Rust toolchain and run `pnpm umap:build` before the Build step. Use a pinned action, as the other steps do.
* Cache `~/.cargo` and `target/`, keyed on `Cargo.lock`, so the cost is paid only when the Rust code changes. Check the cold and warm build times. Actions minutes on this public repo are free; the plan must stay on the free tier.
* Leave `web-ci` alone. It builds with `DERIVE_READONLY=1` and does not need a new layout.

## Done when

A deploy log has no "UMAP not recomputed" warning, and adding a post moves the `/umap` layout without a local build.

>>> Agent notes

* Derive looks for the binary at `target/release/umap` (override `UMAP_BIN`; see `apps/web/scripts/derive/derive.test.ts:141`).
* Cargo workspace: root `Cargo.toml`, members `packages/umap` and `packages/rag-umap`. Only `packages/umap` is needed, so `cargo build --release -p umap` may be faster than the full `umap:build`.
* The UMAP layout is not incremental: any change to the post embeddings moves every point (`docs/plan/emdash/runbooks/data.md`).

>>>

---

### GON-268 — Derive does not extract bgColor/titleColor for posts and podcasts
- **Status:** Done | **Milestone:** deslopify | **Labels:** claude-opus-5.5, Bug | **Priority:** High | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-268/derive-does-not-extract-bgcolortitlecolor-for-posts-and-podcasts
- **Links/PRs:** [fix(derive): keep cache-filled podcast colour sets in the output (GON-268)](https://github.com/gongbaodd/blog.gongbushang.com/pull/239)

## Problem

Since the EmDash migration, posts and podcast episodes come out of derive without a colour set (`bgColor` and `titleColor`). Cards and pages then fall back to the default colours instead of the colours taken from the cover image.

Reported by the owner on 2026-11-28. It affects both posts and podcasts.

## Expected

Every post or episode with a fetchable cover image gets `colorSet: { bgColor, titleColor }` in `apps/web/src/generated/legacy-data.json`, as the legacy site did.

## Done when

* The root cause is found and fixed.
* A production build gives posts and episodes with covers a `colorSet`.
* A test covers the failing path.
* Any colours that were missed get backfilled into `derived.cover_colors`, by a normal (not read-only) derive run.

>>> Agent notes

How colours flow today:

* Posts: `resolveColors` (`apps/web/scripts/derive/enrich.ts`) collects `p.cover.url`, extracts with `getPaletteColorSet` (`scripts/derive/lib/palette/get-palette.ts`, sharp + node-vibrant), caches in `derived.cover_colors` (`cache.ts` `loadColors`/`upsertColor`). `assemble` in `outputs.ts:39` joins with `colors.get(p.cover.url)`.
* Podcasts: `media.ts:129` uses the CMS `color_set` only when it has `bgColor`; otherwise `index.ts:120-121` passes episode cover URLs as `extraUrls` and fills from the same cache.
* Gallery uses its own path (`resolveTraces`, `derived.gallery_traces`) and is not reported as broken.

Places to check first (unverified):

1. `enrich.ts:19` skips non-`http(s)` cover URLs. If migrated `cover.url` values are relative, Cloudinary public IDs or EmDash media refs, nothing is extracted and the join key never matches.
2. Key mismatch: the URL stored in the cache vs the one `outputs.ts` looks up (query strings, transformations, `p.cover.url` vs another field).
3. `DERIVE_READONLY=1` forces `DERIVE_SKIP_COLORS=1` (`index.ts:33-35`). If the deploy build runs read-only or with skip colours, new covers are never extracted. Check the web-deploy workflow env.
4. Silent failures: `[derive] WARNING: cover colors failed for ...` in the deploy logs (sharp/Vibrant on the CI runner, fetch errors).
5. Cache rows with empty `bg_color`/`title_color` count as hits (`cache.has(u)`) and are never retried. `pruneColors` keeps them.
6. CMS `color_set` (`schema/apply.mjs:70,89`) may hold a string or a differently shaped object after import, so `r.color_set?.bgColor` is false.

Locally, `src/generated/legacy-data.json` has 597 `bgColor` keys, so compare against a production-data run to see which records lose them.

>>>

---

### GON-269 — Post editor: one slug input; URL date from first publish date; drop unused legacy_id, legacy_date, content and excerpt
- **Status:** Done | **Milestone:** deslopify | **Labels:** claude-opus-5.5, Bug | **Priority:** High | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-269/post-editor-one-slug-input-url-date-from-first-publish-date-drop
- **Links/PRs:** [fix(posts): admin image copy, category check on publish, explicit status, derive id rules (GON-269)](https://github.com/gongbaodd/blog.gongbushang.com/pull/241), [feat(posts): one slug input, hidden legacy fields, URL from publish date (GON-269)](https://github.com/gongbaodd/blog.gongbushang.com/pull/240)

## Problem

The admin post form does not match how the site builds post URLs.

* **Legacy ID** and **Legacy date** look optional, but a post without `legacy_id` is silently dropped from the site. It gets no page, and it is missing from listings, RSS, the sitemap and `/api`. No error is raised.
* A new author has to type `YYYY/MM/DD/<slug>` by hand into a field called "Legacy ID".
* **Content** (Portable Text) and **Excerpt** come from the EmDash starter seed. The site ignores both: it renders `body_md` and computes the excerpt from it (`postExcerpt`, first 120 chars).
* The collection `urlPattern` is `/posts/{slug}`, but no such route exists, so the admin's "view" link is a 404.

## Wanted

1. The post form shows **one slug input**, the EmDash entry slug. It rejects `/` and anything else that is not a valid single path segment.
2. The URL is `/<category>/<YYYY>/<MM>/<DD>/<slug>/`, where the date is the **first publish date** of the entry, in YYYY/MM/DD.
3. The **Legacy ID**, **Legacy date**, **Content** and **Excerpt** fields no longer show in the post editor.
4. Existing URLs do not change. `pnpm --filter web parity` passes against `tests/legacy-urls.txt`.
5. The admin "view" link opens the real post URL.

## Acceptance

* A new post with only title, slug, category and body is published and appears at `/<category>/<first-publish YYYY/MM/DD>/<slug>/` after a build.
* A slug containing `/` cannot be saved.
* A published post with no category fails the build with a clear message, as it does today.
* Re-publishing, unpublishing and editing an existing post do not change its URL date.
* URL parity passes. Tests cover the new URL rule.

>>> Agent notes

**Current code**

* `apps/web/src/lib/content.ts:311` `mapPost`: returns `undefined` when `legacy_id` is empty (silent drop). URL comes from `postPath(legacyId, category)`. Date comes from `parsePostDate(d.legacy_date, legacyId)`.
* `apps/web/src/lib/legacy-url.ts`: `postParams`, `postPath`, `parsePostPath` are all keyed by `legacy_id`.
* `apps/web/scripts/schema/apply.mjs:36-50`: posts collection. `legacy_id`, `legacy_date` are fields; `content`, `excerpt`, `title`, `featured_image` come from the starter seed. `urlPattern: "/posts/{slug}"`.
* `apps/web/src/pages/[category]/[year]/[month]/[day]/[slug].astro`: the route.
* Derive (`scripts/derive/posts.ts`, `cache.ts`, `embed.ts`, `outputs.ts`, `media.ts`) and `scripts/seo/*` also key on `legacy_id`. Check each one.

**Do not break the 995 imported posts.** Their CMS `publishedAt` is the import time (see the comment in the post page: "the CMS published_at is the import time"), so their URL date must keep coming from the stored legacy value. Options:

* Keep `legacy_id`/`legacy_date` in the DB but hide them in the admin, and use them only when set. New posts use slug + first publish date.
* Or backfill a stable `url_date` (or a first-published field) from `legacy_id` for imported posts, then drop `legacy_id` from the URL code.

Pick one in the plan. Keep the URL key unique: two posts with the same category, date and slug must fail the build.

**Open questions for the plan**

* Is EmDash `publishedAt` stable across unpublish/republish and scheduled publishing? If not, store the first publish date ourselves (admin hook on first publish) instead of reading `publishedAt`.
* Imported legacy slugs: some may differ from the EmDash entry slug. Check before switching the URL to the entry slug.
* What happens when a slug is renamed after publishing: the URL moves. Add a redirect, lock the slug after first publish, or warn in the editor.
* Hiding `content`/`excerpt`: hide them in the admin, or remove the fields? Removing needs a migration, and `apply.mjs` never alters existing fields (set-body-widget.mjs is the precedent for changing an existing DB).
* Can EmDash hide fields or validate the slug per collection, or does it need an admin plugin? Run the scout first.
* Timezone of the URL date (UTC vs Asia/Shanghai). The imported dates are timezone-free.

>>>

---

### GON-270 — Retire /<category>/<date>/<slug>/ post URLs in favor of /<date>/<slug>/ and fix admin preview/view URLs
- **Status:** Done | **Milestone:** deslopify | **Labels:** Improvement, agy-neon-4 | **Priority:** Medium | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-270/retire-categorydateslug-post-urls-in-favor-of-dateslug-and-fix-admin
- **Links/PRs:** [feat(web): post URLs drop the category segment (GON-270)](https://github.com/gongbaodd/blog.gongbushang.com/pull/246)

## Problem

EmDash's URL pattern system only supports `{slug}`, `{id}`, and publish-date tokens (`{year}`, `{month}`, `{day}`, ...); it has no taxonomy (`{category}`) token. Keeping `/<category>/<YYYY>/<MM>/<DD>/<slug>/` forces custom category routing in `apps/web`, causes EmDash's collection `urlPattern` (`/posts/{slug}`) to disagree with real post URLs (breaking Admin "View" links), and previously required making `category` singular and mandatory just to form URLs.

Checking all 995 legacy post URLs in `apps/web/tests/legacy-urls.txt` shows **0 collisions** on `<YYYY>/<MM>/<DD>/<slug>` across all 9 categories (`book`, `fe`, `life`, `movie`, `music`, `plan`, `sport`, `tech`, `tv`).

## Wanted

Retire `/<category>/<YYYY>/<MM>/<DD>/<slug>/` and move all posts (existing and new) to `/<YYYY>/<MM>/<DD>/<slug>/`:

1. **Unified post route & helpers (**`apps/web`**,** `derive`**)**: Move the post route to `src/pages/[year]/[month]/[day]/[slug].astro` and update URL/API/derive/RSS/SEO helpers to emit `/<YYYY>/<MM>/<DD>/<slug>/`.
2. **301 redirects**: Redirect all old `/<category>/<YYYY>/<MM>/<DD>/<slug>/` paths (all 9 categories) to `/<YYYY>/<MM>/<DD>/<slug>/` via `apps/web/public/_redirects` and parity redirect rules.
3. **EmDash** `urlPattern` **& Admin Preview/View**:
   * Set the `posts` collection `urlPattern` to `/{year}/{month}/{day}/{slug}` (in `scripts/schema/apply.mjs` and existing DBs) and backfill `published_at` (and evaluate entry `slug` alignment for the 995 imported entries) so EmDash's "View" link resolves to `/<YYYY>/<MM>/<DD>/<slug>/`.
   * Keep Draft Preview working in `apps/admin`: EmDash's `POST /_emdash/api/content/{collection}/{id}/preview-url` does not pass `date` to `interpolateUrlPattern()`, so set `EMDASH_PREVIEW_PATH_PATTERN=/posts/{slug}` in `apps/admin` (routing previews to `apps/admin/src/pages/posts/[slug].astro`) or implement date-aware preview routing.
4. **Drop singular/required-category URL constraint**: Update `apps/admin/src/post-fields/plugin.ts` (`content:beforePublish`) and `apps/web/src/lib/content.ts` (`mapPost`) so category is no longer required/singular for URL construction (decide whether listings/UI still want a fallback category or optional category).
5. **Preserve view counts & internal links**: Handle `ViewCount` (`pv.growgen.xyz`, keyed by `pathname` / `post.href`) so existing posts do not lose their displayed view counts, and update hardcoded post URLs in `apps/web/src/resume/data.ts`.

## Acceptance

* All existing and new published posts build at `/<YYYY>/<MM>/<DD>/<slug>/` with 0 duplicate URLs.
* Visiting `/<category>/<YYYY>/<MM>/<DD>/<slug>/` returns a 301 redirect to `/<YYYY>/<MM>/<DD>/<slug>/`.
* Draft Preview in `apps/admin` opens cleanly without `/{year}/{month}/{day}/...` un-interpolated tokens or 404s, and Admin "View" links for posts point to `/<YYYY>/<MM>/<DD>/<slug>/`.
* `pnpm --filter web parity` (with updated redirect/post rules), `pnpm --filter web test`, `pnpm --filter admin test`, and `pnpm --filter admin check:secrets` pass.
* Existing post view counts (`ViewCount`) are preserved or migrated.

>>> Agent notes

Supersedes the earlier `GON-270` scope ("Make post category required and singular in admin editor"), which was only needed while `<category>` was the first URL segment.

**Codebase touchpoints**

* **Routes & URL helpers (**`apps/web`**)**:
  * Move `apps/web/src/pages/[category]/[year]/[month]/[day]/[slug].astro` → `apps/web/src/pages/[year]/[month]/[day]/[slug].astro`. Check `public/2025/08/18/record.gif` and existing routes (`[filter].astro`, `year/[filter].astro`) for zero conflicts.
  * `apps/web/src/lib/legacy-url.ts` (`postPath`, `parsePostPath`, `postParams`).
  * `apps/web/src/lib/content.ts` (`mapPost`: category no longer required for URL construction if fallback/optional is desired).
  * `apps/web/src/lib/listing-core.ts` (`toClientPost` line 155 hardcodes `` href: `/${entry.data.category}/${entry.id}`  ``).
  * `apps/web/src/lib/post-id.ts` (added in `GON-269`: check `POST_URL_TZ` `Europe/Tallinn` vs EmDash's UTC `interpolateUrlPattern` in `emdash/src/i18n/resolve.ts` so date boundaries match).
  * `apps/web/src/pages/rss.xml.ts`.
* **Derive & SEO (**`apps/web/scripts/`**)**:
  * `apps/web/scripts/derive/lib/content/data-field.ts` (line 111 hardcodes `` href: `/${frontmatter.category}/${slug}`  ``).
  * `apps/web/scripts/derive/posts.ts` (line 71 throws if `!category`).
  * `apps/web/scripts/seo/noindex-list.mjs` (line 33 regex) and `apps/web/scripts/post-build.mjs` (line 81 regex).
* **Hardcoded links & ViewCount**:
  * `apps/web/src/resume/data.ts` (lines \~264–334 have \~7 hardcoded `https://growgen.xyz/<cat>/<YYYY>/<MM>/<DD>/<slug>` links).
  * `apps/web/src/components/ViewCount.tsx`, `apps/web/src/card/PostCard.tsx`, `apps/web/src/footer/Footer.astro` (`$pvMap` keys on pathname; migrate `pv.growgen.xyz` paths or pass legacy path fallback).
* **Admin & Schema (**`apps/admin`**,** `apps/web/scripts/schema/`**)**:
  * `apps/web/scripts/schema/apply.mjs` (`urlPattern: "/{year}/{month}/{day}/{slug}"`) + `PUT /schema/collections/posts` on existing DBs.
  * `apps/admin/src/post-fields/plugin.ts` (added in `GON-269`: remove/adjust `NO_CATEGORY` check in `checkPostForPublish`).
  * **Preview pitfall**: `emdash/src/astro/routes/api/content/[collection]/[id]/preview-url.ts` (line 122) calls `interpolateUrlPattern` **without** `date`, leaving `{year}/{month}/{day}` literal. Set `EMDASH_PREVIEW_PATH_PATTERN=/posts/{slug}` in `apps/admin` (matching `apps/admin/src/pages/posts/[slug].astro`) so draft previews work regardless of publish date.
  * **Imported DB data**: MIG-1 imported entries with `slug = YYYY-MM-DD-<slug>` and `published_at = import time`. Backfill `published_at` from `legacy_date`/`legacy_id` (and decide whether to normalize imported `slug` values to the tail of `legacy_id` — which also affects `GON-271`).
* **Redirects, Parity & Docs**:
  * `apps/web/public/_redirects`: add 301 rules for the 9 categories (`book`, `fe`, `life`, `movie`, `music`, `plan`, `sport`, `tech`, `tv`). Verify Cloudflare Workers Assets `_redirects` placeholder syntax (`/:year/:month/:day/:slug`).
  * `apps/web/tests/built-paths.ts` (`POST_RE`), `apps/web/tests/parity.ts`, `apps/web/tests/legacy-redirects.txt`, `apps/web/src/lib/legacy-url.test.ts`, `apps/web/src/lib/content.test.ts`, `apps/web/scripts/derive/derive.test.ts`.
  * Update the "URLs never change" rule in `AGENTS.md`, `.agents/skills/emdash/SKILL.md`, and `docs/plan/emdash/AGENT_RULES.md`.

>>>

---

### GON-271 — Publish hook rejects imported posts whose entry slug has capitals, although their URL ignores the slug
- **Status:** Done | **Milestone:** deslopify | **Labels:** Bug, agy-neon-4 | **Priority:** High | **Created:** 2026-11-28 | **Completed:** 2026-12-03
- **URL:** https://linear.app/gongbaodd/issue/GON-271/publish-hook-rejects-imported-posts-whose-entry-slug-has-capitals
- **Links/PRs:** [fix(admin): skip publish slug check for imported posts with legacy_id (GON-271)](https://github.com/gongbaodd/blog.gongbushang.com/pull/248)

## Problem

The `content:beforePublish` hook added in [GON-269](https://linear.app/gongbaodd/issue/GON-269/post-editor-one-slug-input-url-date-from-first-publish-date-drop) checks the entry slug of every post against `^[a-z0-9][a-z0-9-]*$`. Posts that have a `legacy_id` don't use the entry slug in their URL, because the URL comes from `legacy_id`. So the hook can block publishing a post whose URL is fine.

One production post is affected today. "LeetCode 46. Permutations" has the slug `LeetCode-46-Permutations` and the `legacy_id` `2026/11/28/leetcode`. Once the new admin image is deployed, publishing an edit to it will be blocked. The other 996 posts pass; this was checked through the production admin API on 2026-11-28.

The site build is not affected. `newPostId` in `apps/web/src/lib/post-id.ts` only checks slugs of posts without a `legacy_id`.

## Wanted

* The publish hook checks the slug only for posts without a `legacy_id`, which matches the web build.
* The category check still applies to every post.
* The error message names the post.

## Acceptance

* A test covers a post with a `legacy_id` and a capitalised slug: publishing is allowed.
* A test covers a post without a `legacy_id` and a capitalised slug: publishing is blocked.
* Admin tests and typecheck pass.

>>> Agent notes

* Hook: `apps/admin/src/post-fields/plugin.ts`, `checkPostSlugForPublish` (around line 26). It reads `event.content.slug`. Check whether `event.content` carries `legacy_id` (in data or at the top level) in EmDash 1.6.0. If it doesn't, read the entry through the plugin context.
* Shared rule: `POST_SLUG_RE` and `isValidPostSlug` in `apps/web/src/lib/post-id.ts`, which `apps/admin/Dockerfile` copies into the image.
* Optional: decide whether new slugs should be lowercased automatically instead of rejected.

>>>

---

### GON-272 — [CHORE-5] Make agy the default agent in the Linear rules (Claude cancelled from December)
- **Status:** Done | **Milestone:** deslopify | **Labels:** claude-opus-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-272/chore-5-make-agy-the-default-agent-in-the-linear-rules-claude
- **Links/PRs:** [PR #242: make agy the default agent](https://github.com/gongbaodd/blog.gongbushang.com/pull/242)

## Problem

The owner is cancelling Claude from December 2026, and all open Claude work went to agy on 2026-11-28. The repo's Linear rules still say `claude-opus-5.5` is the default label and should be used when unsure, so agy would keep filing tickets for Claude.

## Wanted

* `.agents/skills/linear/SKILL.md`: `agy-neon-4` is the default for building and anything unclear. `agy-hydrogen-4` does research and reviews `agy-neon-4`'s work (and the other way round). The Claude labels stay in the table, marked retired, because closed issues still carry them.
* `AGENTS.md`: the Linear summary lists the agy labels first and uses an agy label in the comment-signature example.
* Historical docs (`docs/plan/emdash/retro`, `reports`) stay as they are.

---

### GON-273 — [ADM] Admin shows whether it runs the latest admin image
- **Status:** Done | **Milestone:** deslopify | **Labels:** Feature, claude-opus-5.5 | **Priority:** Medium | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-273/adm-admin-shows-whether-it-runs-the-latest-admin-image
- **Links/PRs:** [feat(admin): show running build and whether a newer admin image exists (GON-273)](https://github.com/gongbaodd/blog.gongbushang.com/pull/243)

## Problem

`admin-image.yml` pushes `ghcr.io/gongbaodd/growgen-admin:latest` and `sha-<short>` on every admin change to `master`. Altare redeploys from the latest image on its own (that's why [GON-244](https://linear.app/gongbaodd/issue/GON-244/inf-12-redeploy-the-altare-admin-automatically-when-a-new-image-is) was cancelled), but nobody can tell from the admin whether that has happened. Today, the only way to check is to compare the workflow run with the Altare console by hand.

## Wanted

The admin shows which image it runs and whether that is the latest one:

* The image knows its own build: the commit SHA (and build time) is baked into the image at build time.
* The admin shows the running build somewhere visible to a signed-in user, for example a footer or a settings/about page.
* The admin compares it with the latest published `sha-` tag on GHCR, or with the `master` commit of the last successful `admin-image` run. It shows either "Up to date" or "A newer admin image is available (sha-xxxxxxx), redeploy on Altare".
* If the latest version can't be fetched (rate limit, network), it says so instead of claiming it is up to date.

## Acceptance

* After an admin merge to `master`, until Altare redeploys, the admin says a newer image is available. After the redeploy, it says it is up to date.
* A local build without a baked SHA shows "dev build" and doesn't error.
* `/healthz` keeps its minimal body `{"ok":true}` (SEC-08). The build SHA isn't exposed to anyone who is not signed in (keep it behind Cloudflare Access).
* No new paid service; GHCR and the GitHub API are used without auth or with a read-only token (free plans only).
* Admin tests and `pnpm --filter admin smoke` pass.

>>> Agent notes

* Build: add a `build-args` entry (for example `BUILD_SHA=${{ github.sha }}`) to the `docker/build-push-action` step in `.github/workflows/admin-image.yml`, and an `ARG`/`ENV` in `apps/admin/Dockerfile`. `docker/metadata-action` already sets the OCI `org.opencontainers.image.revision` label, but the running app can't read its own labels, so it still needs an env var.
* Latest version: `GET https://api.github.com/repos/gongbaodd/blog.gongbushang.com/actions/workflows/admin-image.yml/runs?branch=master&status=success&per_page=1` gives `head_sha`. Or list GHCR tags for `growgen-admin` (the package is public, an anonymous token works). Cache the result for a few minutes on the server, because the unauthenticated GitHub API allows 60 requests an hour per IP.
* A docs-only commit to `master` doesn't build a new image, so compare with the last image build, not the `master` head.
* UI: check what EmDash 1.6.0 allows for admin extension (plugin `admin` entry, dashboard widget, or a small page). `apps/admin/src/post-fields/` is an example of an admin plugin entry.
* Middleware order: `/healthz` and the Access gate are in `apps/admin/astro.config.mjs` (around line 49). Any new endpoint goes behind the Access gate.
* Background: [GON-244](https://linear.app/gongbaodd/issue/GON-244/inf-12-redeploy-the-altare-admin-automatically-when-a-new-image-is) agent notes described this banner as the fallback for automatic redeploy.

>>>

---

### GON-274 — Admin exits on a temporary DNS failure at startup instead of retrying the database check
- **Status:** Done | **Milestone:** deslopify | **Labels:** claude-opus-5.5, Bug | **Priority:** High | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-274/admin-exits-on-a-temporary-dns-failure-at-startup-instead-of-retrying
- **Links/PRs:** [fix(admin): retry the startup DB check on temporary network errors (GON-274)](https://github.com/gongbaodd/blog.gongbushang.com/pull/244)

## Problem

On 2026-11-28, after the [GON-273](https://linear.app/gongbaodd/issue/GON-273/adm-admin-shows-whether-it-runs-the-latest-admin-image) image was deployed, the admin on Altare exited at startup:

```
[admin] could not connect to aws-0-ap-southeast-1.pooler.supabase.com:5432/postgres: getaddrinfo EAI_AGAIN aws-0-ap-southeast-1.pooler.supabase.com
[altare] The app exited with code 1.
[Altare Daemon]: Aborting automatic restart, crash detection is disabled for this instance.
```

`EAI_AGAIN` is a temporary DNS failure inside the container. The pooler was reachable from elsewhere at the same time. `apps/admin/scripts/start.mjs` tries the database check once and exits, so a short network blip at boot takes the admin down until someone restarts it.

## Wanted

* The startup database check retries temporary network errors (`EAI_AGAIN`, `ENOTFOUND`, `ETIMEDOUT`, `ECONNREFUSED`, `ECONNRESET`, connection timeouts) a few times with backoff, logging each attempt.
* Permanent errors (wrong password, missing database, TLS errors) still exit at once.
* Secrets are never logged.

## Acceptance

* Unit tests cover: a temporary error then success, temporary errors until the attempts run out, and a permanent error that doesn't retry.
* Tested locally against an unresolvable host and against local Supabase.
* Owner: turn on crash detection for the admin in Altare as a second safety net.

---

### GON-275 — [ADM-r] Security review of Google sign-in for the admin (GON-252, PR #245)
- **Status:** Done | **Milestone:** deslopify | **Parent:** GON-252 | **Labels:** agy-hydrogen-4, Improvement | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-275/adm-r-security-review-of-google-sign-in-for-the-admin-gon-252-pr-245

Review PR [gongbaodd/blog.gongbushang.com#245](https://linear.app/gongbaodd/review/featadmin-sign-in-with-google-with-an-email-allow-list-gon-252-112957f06358) ([gongbaodd/blog.gongbushang.com#245](https://linear.app/gongbaodd/review/featadmin-sign-in-with-google-with-an-email-allow-list-gon-252-112957f06358)) before it leaves draft. It adds Google sign-in to the EmDash admin, using EmDash 1.6.0's built-in provider and our own `ADMIN_ALLOWED_EMAILS` allow-list.

Post the findings as a comment here. Don't edit the parent.

## Focus

* Can an account that isn't on the allow-list, or has an unverified email, end up with a usable session?
* Is the path check in `apps/admin/src/outer.ts` complete? The first version could be bypassed with a trailing slash, a percent-encoded path or HEAD. That's fixed in commit 4a7fb602.
* Is a user row left behind after a refused sign-in, including when EmDash itself returns an error?
* Do passkey login and the Cloudflare Access check (`access.ts`) still work as before?

An internal Claude tester pass has already run. Its findings were fixed in 4a7fb602.

---

### GON-276 — Post editor: slug field accepts any characters; the error only appears on publish
- **Status:** Done | **Milestone:** deslopify | **Labels:** agy-neon-4, Bug | **Created:** 2026-11-28 | **Completed:** 2026-12-03
- **URL:** https://linear.app/gongbaodd/issue/GON-276/post-editor-slug-field-accepts-any-characters-the-error-only-appears
- **Links/PRs:** [feat(admin): validate post slug inline and on draft save (GON-276)](https://github.com/gongbaodd/blog.gongbushang.com/pull/252)

## Problem

The slug input in the posts editor (apps/admin) does not check its characters. You can type spaces, capitals, `/` or other symbols, and save the draft without any warning.

The only check runs when you publish: the `post-fields` plugin's `content:beforePublish` hook blocks the publish and shows an error. So you find out late, after the draft is saved with a bad slug.

For posts created in the admin, the slug is the last part of the URL (`/<category>/YYYY/MM/DD/<slug>/`). It must be one path segment of lowercase letters, digits and hyphens (`POST_SLUG_RE` in `apps/web/src/lib/post-id.ts`).

## Expected

While typing in the slug field, the editor shows an inline error when the slug does not match the rule. Saving a draft with an invalid slug is blocked, or at least warned about. The message says which characters are allowed.

Duplicate slugs are already caught: the database has a unique constraint on `(slug, locale)` and the admin shows a slug conflict error. This ticket only covers allowed characters.

## Notes

* Use the same rule as the publish hook and the build (`POST_SLUG_RE` / `isValidPostSlug`). Don't write a second regex.
* [GON-271](https://linear.app/gongbaodd/issue/GON-271/publish-hook-rejects-imported-posts-whose-entry-slug-has-capitals) may change the rule for imported posts, which have capitals in their slug. Keep the editor check in step with whatever [GON-271](https://linear.app/gongbaodd/issue/GON-271/publish-hook-rejects-imported-posts-whose-entry-slug-has-capitals) decides, so an imported post doesn't get an error for a slug that publishes fine.

>>> Agent notes

* Publish hook: `apps/admin/src/post-fields/plugin.ts` (`checkPostSlugForPublish`).
* [GON-269](https://linear.app/gongbaodd/issue/GON-269/post-editor-one-slug-input-url-date-from-first-publish-date-drop) scout (`docs/plan/emdash/research/gon-269-scout.md`, Q2): EmDash 1.6.0 core does not validate the entry slug (`slug: z.string().nullish()`), the admin slug input has no `pattern`, and `content:beforeSave` cannot see the slug. A save-time server check therefore isn't available through hooks. Look for an admin-side option first: an editor extension or field-widget hook on the slug input, or a client-side check in the plugin's `adminEntry` (`apps/admin/src/post-fields/admin.tsx`).
* If EmDash offers no way to hook into the built-in slug input, report that on the ticket, propose an alternative (for example a small widget that shows the problem next to the field), and ask the owner before patching emdash.

>>>

---

### GON-277 — Gallery editor: show only Title, Image URL and Doc path; hide the legacy fields
- **Status:** Done | **Milestone:** deslopify | **Labels:** agy-neon-4, Bug | **Created:** 2026-11-28 | **Completed:** 2026-12-03
- **URL:** https://linear.app/gongbaodd/issue/GON-277/gallery-editor-show-only-title-image-url-and-doc-path-hide-the-legacy
- **Links/PRs:** [feat(admin): hide legacy gallery fields and validate gallery publish (GON-277)](https://github.com/gongbaodd/blog.gongbushang.com/pull/250)

## Problem

The gallery editor in the admin shows 8 fields. A new gallery image only needs 3 of them. The others are leftovers from the old `gallery.json` import, so the owner can't tell which ones to fill.

Fields a new image needs:

* **Title** (required)
* **Image URL (Cloudinary)**: an image without it is skipped by the build.
* **Doc path**: the post or podcast the image belongs to. The hero picks the image whose Doc path date is closest to today, so without it the image never shows on the hero or the Time Machine card.

Fields a new image does not need:

* **Legacy ID**: only imported images have one. An empty one falls back to the entry slug.
* **File key** and **Content hash**: nothing reads them any more.
* **Added at**: only breaks ties between two images with the same date.
* **Colour set**: the build extracts it from the image.

## Wanted

The gallery editor shows only Title, Image URL and Doc path. The other 5 fields are hidden, not deleted: imported images keep their values, and saving an image keeps them unchanged.

## Acceptance

* The gallery editor in the admin shows Title, Image URL and Doc path, and nothing else.
* An imported gallery image saved in the admin keeps its Legacy ID, File key, Content hash, Added at and Colour set.
* A new image with only the 3 fields, once published, appears in the build output and can be picked for the hero.
* Publishing a gallery image with no Image URL or no Doc path is blocked with a clear message. Today it publishes and then silently never shows.
* `pnpm --filter admin test` and `pnpm --filter web test` pass.

>>> Agent notes

Same approach as the posts fix in [GON-269](https://linear.app/gongbaodd/issue/GON-269/post-editor-one-slug-input-url-date-from-first-publish-date-drop):

* `apps/admin/src/post-fields/plugin.ts` registers the `post-fields:hidden` widget. Its `fieldTypes` is only `string`, `text` and `portableText`. `added_at` is `datetime` and `color_set` is `json`, so add those types, or check EmDash 1.6.0 for another way to hide them.
* `apps/web/scripts/schema/apply.mjs` (gallery collection, around line 78): set `widget: "post-fields:hidden"` on `legacy_id`, `file`, `hash`, `added_at`, `color_set` for fresh databases.
* `apps/web/scripts/schema/set-hidden-widgets.mjs` only covers `posts`. Extend it to `gallery` for existing databases, production included (run it after the admin is deployed).
* Publish check: add a `gallery` case to the `content:beforePublish` hook: block when `image_url` is empty, or when `doc` does not match `^/\d{4}/\d{2}/\d{2}/[^/]+` or `^/podcast/.+`. That is the same rule as `galleryDocDate` in `apps/web/src/lib/listing.ts:233`.
* Derive reads `coalesce(legacy_id, slug, id)` (`apps/web/scripts/derive/media.ts:66`), so new images without a Legacy ID already build.
* A better Doc path input (search and pick) is a separate improvement ticket. Don't build it here.

>>>

---

### GON-278 — Gallery editor: pick Doc path from a searchable list of posts and podcasts
- **Status:** Done | **Milestone:** deslopify | **Labels:** agy-neon-4, Improvement | **Created:** 2026-11-28 | **Completed:** 2026-12-04
- **URL:** https://linear.app/gongbaodd/issue/GON-278/gallery-editor-pick-doc-path-from-a-searchable-list-of-posts-and
- **Links/PRs:** [feat(admin): gallery Doc path searchable picker (GON-278)](https://github.com/gongbaodd/blog.gongbushang.com/pull/253)

## Problem

A gallery image's **Doc path** is a plain text field. The owner has to type the post's path by hand, and the format isn't obvious:

* It is the post URL **without the category**: the post `/life/2026/11/28/my-trip/` needs the Doc path `/2026/11/28/my-trip`.
* For a post made in the admin, the date is the publish date in Estonian time, which the editor doesn't show.
* A podcast needs `/podcast/<episode id>`.

A wrong value is accepted. The image then silently never shows on the hero or the Time Machine card.

## Wanted

Replace the text input with a search box and a list of options:

* Typing searches published posts and podcast episodes by title (and slug).
* Each option shows the title, the date and whether it is a post or a podcast.
* Picking an option stores the correct Doc path. The owner never types a path.
* An existing value shows as the matching post or episode. A value that matches nothing is shown as a warning and kept, not erased.

## Acceptance

* In the gallery editor, Doc path is a search box with an option list of published posts and podcast episodes.
* Picking a post stores `/YYYY/MM/DD/<slug>`, and picking an episode stores `/podcast/<id>`: the same values the build reads today.
* Opening an imported gallery image shows its current post or episode, and saving it without changes keeps the value.
* A new image whose Doc path was picked from the list shows on the hero on a build when its date is closest to today.
* `pnpm --filter admin test` passes.

>>> Agent notes

* Do this after or together with [GON-277](https://linear.app/gongbaodd/issue/GON-277/gallery-editor-show-only-title-image-url-and-doc-path-hide-the-legacy), which hides the other gallery fields and adds the gallery publish check.
* Build it as a field widget in an admin plugin, like `post-fields:hidden` in `apps/admin/src/post-fields/plugin.ts` and `admin.tsx`, and set the widget on `gallery.doc` in `apps/web/scripts/schema/apply.mjs` plus the existing-DB step (`set-hidden-widgets.mjs` or a sibling). Check EmDash 1.6.0 first for a built-in reference or relation field, or a registry plugin, that can do this (scout).
* Stored value has to stay the build's format: the post id with a leading `/` (`resolvePostId` in `apps/web/src/lib/post-id.ts`: `legacy_id`, else `YYYY/MM/DD/<slug>` from `published_at` in Europe/Tallinn) or `/podcast/<id>` (`coalesce(legacy_id, slug, id)` in `apps/web/scripts/derive/media.ts`). Reuse `resolvePostId`, don't re-implement the date rule. The reader is `galleryDocDate` in `apps/web/src/lib/listing.ts:233`.
* [GON-270](https://linear.app/gongbaodd/issue/GON-270/retire-categorydateslug-post-urls-in-favor-of-dateslug-and-fix-admin) (drop the category from post URLs) keeps the post ids, so the stored value doesn't change. If [GON-270](https://linear.app/gongbaodd/issue/GON-270/retire-categorydateslug-post-urls-in-favor-of-dateslug-and-fix-admin) changes the id date from Tallinn to UTC, this widget and existing Doc paths have to follow.
* Needs a content list/search API the widget can call from the admin (EmDash content API on the same admin origin). No extra hosted service: free tier only.

>>>

---

### GON-279 — [ADMIN] Draft preview always returns 403: apps/admin has no live.config.ts, so getEmDashEntry fails
- **Status:** Done | **Milestone:** deslopify | **Labels:** agy-neon-4, Bug | **Priority:** High | **Created:** 2026-11-28 | **Completed:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-279/admin-draft-preview-always-returns-403-appsadmin-has-no-liveconfigts
- **Links/PRs:** [fix(admin): draft preview loads the entry (GON-279)](https://github.com/gongbaodd/blog.gongbushang.com/pull/247)

The admin "Preview" button always shows `Forbidden: missing, expired or mismatched preview token.` The token is fine. The page cannot load the entry.

## Cause

`apps/admin` has no `src/live.config.ts`. `apps/web` has one:

```ts
import { defineLiveCollection } from "astro:content";
import { emdashLoader } from "emdash/runtime";
export const collections = { _emdash: defineLiveCollection({ loader: emdashLoader() }) };
```

`getEmDashEntry()` calls `getLiveEntry("_emdash", …)`. Without that collection, every call returns this error:

`LiveCollectionError: Collection "_emdash" is not a live collection.`

`loadPreview()` in `apps/admin/src/preview.ts` gets `entry` undefined and returns `forbidden()`. The error is swallowed, so the 403 message points at the token when the real problem is the lookup.

## Evidence (local Docker admin, 2026-11-28)

A token signed with the DB `emdash:preview_secret`, against a patched copy of the built admin with logging added:

* `verifyPreview` → `{"valid":true,"payload":{"cid":"posts:01M8997MJKBB9NMWRTEDGPHMPD",…}}`
* request context → `preview = {"collection":"posts","id":"01M8997MJKBB9NMWRTEDGPHMPD"}`
* `getEmDashEntry("posts", "2026-11-25-gameplay-atlas")` → `LiveCollectionError` (above), entry undefined → 403

It fails the same way for a published post. So token, secret and middleware order are all fine.

## Why tests missed it

* `src/preview.test.ts` only tests `generatePreviewToken` / `verifyPreviewToken`.
* `scripts/smoke.mjs` only checks the 403 **without** a token.

Nothing renders a preview with a valid token.

## Fix

1. Add `apps/admin/src/live.config.ts` (same as `apps/web`'s). Check that the Docker build includes it.
2. In `loadPreview`, when `getEmDashEntry` returns an `error`, log it and return 500, not the token 403.
3. Smoke test: mint a token from the local DB secret, fetch a draft's preview URL, expect 200 with the draft title. Do the same for a published post with a pending draft revision.
4. ~~Check the post route too.~~ Already done by [GON-270](https://linear.app/gongbaodd/issue/GON-270/retire-categorydateslug-post-urls-in-favor-of-dateslug-and-fix-admin) ([gongbaodd/blog.gongbushang.com#246](https://linear.app/gongbaodd/review/featweb-post-urls-drop-the-category-segment-gon-270-d5f65e045c4c)): `EMDASH_PREVIEW_PATH_PATTERN=/{collection}/{id}`, served by `posts/[slug].astro` and `podcasts/[slug].astro`. Original note: [GON-270](https://linear.app/gongbaodd/issue/GON-270/retire-categorydateslug-post-urls-in-favor-of-dateslug-and-fix-admin) changed the `posts` urlPattern to `/{year}/{month}/{day}/{slug}`, but the admin only has `src/pages/posts/[slug].astro` (and `podcast/[slug].astro`). So the preview URL EmDash builds for posts (`/2026/11/25/<slug>?_preview=…`) has no matching admin route. Add a `[year]/[month]/[day]/[slug].astro` route (or a catch-all) that calls `loadPreview("posts", slug)`.

## Done when

The Preview button in the admin opens the draft for a post and for a podcast, locally and in production. An invalid or missing token still returns 403.

>>> Agent notes

* EmDash 1.6.0: `dist/query-*.mjs` `resolveEmDashEntry` → `getLiveEntry(COLLECTION_NAME, …)`; `dist/astro/middleware/request-context.mjs` `verifyPreview`.
* Repro: `node -e` with `generatePreviewToken({ contentId: "posts:<id>", secret })` (the secret is the JSON-string value of `options.emdash:preview_secret`), then `curl http://localhost:4322/posts/<slug>?_preview=<token>`.
* Skip trashed rows (`deleted_at` set) when you pick a test draft.

>>>

---

### GON-280 — [ADMIN] Duplicating an imported post copies hidden legacy_id/legacy_date and breaks web deploy on publish
- **Status:** Done | **Milestone:** deslopify | **Labels:** agy-neon-4, Bug | **Priority:** High | **Created:** 2026-12-03 | **Completed:** 2026-12-03
- **URL:** https://linear.app/gongbaodd/issue/GON-280/admin-duplicating-an-imported-post-copies-hidden-legacy-idlegacy-date
- **Links/PRs:** [fix(admin): clear legacy fields on duplicate and guard post ID collisions (GON-280)](https://github.com/gongbaodd/blog.gongbushang.com/pull/251)

## Problem

Duplicating an imported post in the EmDash admin copies its `legacy_id` (and `legacy_date`) verbatim onto the new draft. Because `legacy_id` is hidden in the post editor ([GON-269](https://linear.app/gongbaodd/issue/GON-269/post-editor-one-slug-input-url-date-from-first-publish-date-drop)), the author cannot see or clear it even after changing the title and slug. Publishing the duplicated post succeeds in the admin, then breaks the `web` build and deploy with a duplicate post ID / URL error.

Even if the original post were unpublished or deleted, the copy would silently keep the original's old URL (`/<legacy_id>/`), `legacy_date`, and view-count path (`viewPath`) instead of receiving a fresh `/<YYYY>/<MM>/<DD>/<slug>/` URL.

## Cause (verified in EmDash 1.6.0 + `apps/web` + `apps/admin`)

1. **EmDash** `duplicate` **copies every custom field verbatim and runs no plugin hooks.**
   * `ContentRepository.duplicate()` (`emdash/src/database/repositories/content.ts:699-737`) copies `const newData = { ...original.data }`, appends `" (Copy)"` to `title`, generates a new unique `slug`, and inserts a new draft row with the same `legacy_id` and `legacy_date`.
   * `handleContentDuplicate` (`emdash/src/api/handlers/content.ts:1901` and `emdash-runtime.ts:5161`) does not invoke `content:beforeSave` or any other plugin hook.
2. **EmDash does not enforce** `unique: true` **on custom fields.**
   * `apps/web/scripts/schema/apply.mjs` defines `legacy_id` with `{ unique: true, indexed: true }` on `posts`, `podcasts`, and `gallery`.
   * `SchemaRegistry` (`emdash/src/schema/registry.ts:1916-1931`, `2050-2082`, `2093-2131`) persists `unique = 1` in `_emdash_fields` metadata only; it never creates a Postgres `UNIQUE` constraint/index on the column and `ContentRepository` never checks `field.unique`.
3. **Hidden fields preserve the copied values across edits.**
   * `posts.legacy_id` and `posts.legacy_date` use `widget: "post-fields:hidden"` (`apps/admin/src/post-fields/admin.tsx`), which renders nothing while keeping the values in form state and saving them back unchanged.
4. **Publishing succeeds, then both build stages fail.**
   * `post-fields`'s `content:beforePublish` hook (`apps/admin/src/post-fields/plugin.ts`) only validates `event.content.slug`; it does not check for duplicate `legacy_id` / resolved post IDs.
   * During `pnpm --filter web build`:
     * `derive` (`apps/web/scripts/derive/posts.ts:49-54`): `resolvePostRows()` prefers `legacy_id` over `slug`/`published_at`, so both published posts resolve to the same `legacy_id` and `assertUniquePostUrls(..., "id")` throws `duplicate post id: ...`.
     * `astro build` (`apps/web/src/lib/content.ts:321-322, 472`): `mapPost()` likewise prefers `d.legacy_id` over `newPostId(entry.id, d.publishedAt)`, failing `getAllPosts()`'s `assertUniquePostUrls(..., "id")` (and `src/pages/[year]/[month]/[day]/[slug].astro` would otherwise emit two identical routes).

Note: `podcasts` and `gallery` also declare `legacy_id` with `unique: true` and suffer the same field-copy behavior on duplicate (though `apps/web/scripts/derive/media.ts` currently warns and skips duplicates rather than failing the build).

## Wanted

1. Duplicating a post in the admin creates a fresh draft with `legacy_id` and `legacy_date` cleared (`null`), so it behaves as a new admin-created post dated on publish and keyed by its own slug (`/<YYYY>/<MM>/<DD>/<slug>/`).
2. Duplicating entries in `podcasts` / `gallery` also clears `legacy_id` (if applicable) so they cannot collide with existing legacy keys either.
3. Publishing a post whose resolved post ID / URL (from `legacy_id` or `YYYY/MM/DD/<slug>`) collides with another published post is blocked in the admin (`content:beforePublish`) with a clear error message, as defense in depth for any already-duplicated drafts.
4. Check existing rows in production (and local) for any duplicate `legacy_id` values and clean up any affected drafts/duplicates if present.

## Acceptance

* Duplicating an imported post (one with `legacy_id` and `legacy_date`) produces a draft with `legacy_id: null` and `legacy_date: null`, both in the DB and in the HTTP response returned to the admin editor.
* Publishing the duplicated post (with a valid slug) succeeds and `pnpm --filter web build` (both `derive` and `astro build`) passes with distinct post URLs.
* Publishing a post that still has a duplicate `legacy_id` (e.g. a pre-existing duplicated draft) is rejected by `content:beforePublish` with a clear message naming the conflict.
* Unit / integration tests in `apps/admin` cover duplicate cleanup and publish collision rejection; `pnpm --filter admin test`, `typecheck`, and `check:secrets` pass.

>>> Agent notes

* **Clearing on duplicate:** Because EmDash 1.6.0's `handleContentDuplicate` runs no plugin hooks, intercept successful `POST /_emdash/api/content/:collection/:id/duplicate` responses in `apps/admin` middleware (e.g. `src/outer.ts` or `src/middleware.ts`), clear `legacy_id` (and `legacy_date` for `posts`) on the newly created row using `locals.emdash.db`, and return the updated JSON payload so the editor never holds the stale hidden values in form state.
* **Avoid a bare DB** `UNIQUE` **index as the only fix:** Adding a Postgres unique index on `ec_posts.legacy_id` without intercepting duplicate first would cause EmDash's `ContentRepository.duplicate()` to fail with a 500 `CONTENT_DUPLICATE_ERROR` for every imported post.
* **Publish guard (**`apps/admin/src/post-fields/plugin.ts`**):** `content:beforePublish` receives `event.content` (`contentItemToRecord(current.data.item)`), which carries `id`, `slug`, and `data` (`legacy_id`, etc.). Coordinate with [GON-271](https://linear.app/gongbaodd/issue/GON-271/publish-hook-rejects-imported-posts-whose-entry-slug-has-capitals) if editing `checkPostSlugForPublish`.
* **Shared ID logic:** `resolvePostId` / `assertUniquePostUrls` in `apps/web/src/lib/post-id.ts`.

>>>

---

### GON-281 — Homepage Latest Posts carousel wraps onto a second row once post count reaches 1000
- **Status:** Done | **Labels:** agy-neon-4, Bug | **Priority:** Medium | **Created:** 2026-12-03 | **Completed:** 2026-12-03
- **URL:** https://linear.app/gongbaodd/issue/GON-281/homepage-latest-posts-carousel-wraps-onto-a-second-row-once-post-count
- **Links/PRs:** [fix(web): prevent Latest Posts carousel wrap at 1000+ posts (GON-281)](https://github.com/gongbaodd/blog.gongbushang.com/pull/249)

## Symptom

On desktop viewports (`>= 88em` / `1408px+`), the **Latest Posts** card on the homepage wraps its carousel onto a second row below the header stack, breaking alignment with the sibling **Time Machine** card:

* The **"View All 1000 Posts"** button sits directly below the **"Latest Posts"** title at the top-left instead of pinned to the bottom-left (like **"View Archive"** in **Time Machine**).
* The carousel drops onto a second line with a large vertical gap, remains constrained to `max-width: calc(100% - 12em)` and left-aligned (leaving a `12em` empty band on the right), and makes the **Latest Posts** card taller than **Time Machine**.

## Root Cause

Confirmed: crossing from 3 digits (`999`) to 4 digits (`1000`) triggered a hardcoded `12em` width threshold in `BlogCarousel`.

1. `apps/web/src/carousel/BlogCarousel.tsx` renders the card header and carousel inside a wrapping row flex container:

   ```tsx
   <Flex direction="row" justify={"space-between"} wrap={"wrap"}>
     <Stack justify="space-between" maw={"100%"}>
       <Title order={2} size="h2">{title}</Title>
       <Anchor href={href}>
         <Button size="md" variant="outline">{label}</Button>
       </Anchor>
     </Stack>
     <Carousel posts={posts} className={classes.titled} />
   </Flex>
   ```

   `LatestCarousel` sets `label` to `` `View All ${totalCounts || totalCount} Posts` ``.
2. `apps/web/src/carousel/BlogCarousel.module.css` constrains `.carousel.titled` at `>= 88em` without setting `min-width: 0`:

   ```css
   @media screen and (min-width: 88em) {
     .carousel.titled {
       flex: 1;
       max-width: calc(100% - 12em);
       border-radius: var(--mantine-radius-md);
     }
   }
   ```
3. Because `.mantine-Carousel-root` has `overflow: visible` and no `min-width: 0`, its flex automatic minimum size (`min-width: auto`) is clamped to `max-width: calc(100% - 12em)`. Both flex items only fit on one row if the left `<Stack>` is `<= 12em` (`192px`):
   * **Time Machine** (`"Time Machine"` / `"View Archive"`) stays under `12em`, so both items stay side-by-side and `<Stack justify="space-between">` stretches to the 560px carousel height.
   * **Latest Posts** with `"View All 1000 Posts"` (Mantine `Button size="md"`, `white-space: nowrap`) exceeds `12em`. Thus `stackWidth + (100% - 12em) > 100%`, causing `wrap="wrap"` to push `.carousel.titled` onto a second line while keeping its `calc(100% - 12em)` width cap.

## Proposed Fix

Remove the fragile `12em` width assumption in `apps/web/src/carousel/BlogCarousel.tsx` and `apps/web/src/carousel/BlogCarousel.module.css`:

* At `min-width: 88em`: lay out the header `<Stack>` and `<Carousel>` without wrapping (e.g. CSS Grid `grid-template-columns: auto minmax(0, 1fr)` with a gap, or `flex-wrap: nowrap` with `flex-shrink: 0` on `<Stack>` and `flex: 1 1 0; min-width: 0;` on `.carousel.titled`, dropping `max-width: calc(100% - 12em)`).
* Below `88em`: stack vertically (single column / full-width carousel) with an explicit vertical gap so header + button + carousel space cleanly.
* Ensure `.carousel` in `PodcastDiscover.tsx` (which also imports `BlogCarousel.module.css` without `.titled`) is unaffected.

## Verification

* Check homepage at `>= 88em` (e.g. `1440px`, `1920px`) with `1000` (and `10000`) posts: **Latest Posts** and **Time Machine** stay side-by-side inside their cards, buttons align at the bottom-left, carousels fill remaining width, and both cards match in height.
* Check responsive widths `< 88em` (e.g. `1280px`, `768px`, `390px`): header stacks cleanly above a full-width carousel with no horizontal overflow.

---

### GON-297 — Migrate admin hosting from Altare to Render.com (custom domain, no tunnel)
- **Status:** Done | **Labels:** agy-neon-4, Improvement | **Created:** 2026-12-07 | **Completed:** 2026-12-07
- **URL:** https://linear.app/gongbaodd/issue/GON-297/migrate-admin-hosting-from-altare-to-rendercom-custom-domain-no-tunnel
- **Links/PRs:** [chore(admin): migrate from Altare/cloudflared to Render custom domain (GON-297)](https://github.com/gongbaodd/blog.gongbushang.com/pull/254)

Altare is broken, so `apps/admin` is moving to a [Render.com](<http://Render.com>) free web service.

Using `cloudflared` (Cloudflare Tunnel) on Render Free prevents automatic cold-start wake-ups: when Render spins the container down after 15 minutes of inactivity, `cloudflared` stops too, so requests to `https://admin.growgen.xyz` hit a disconnected tunnel instead of Render's edge. Switching to Render's custom domain behind Cloudflare Proxy + Cloudflare Access lets `https://admin.growgen.xyz` wake Render automatically while keeping SEC-08 origin JWT verification intact (`apps/admin/src/outer.ts`).

## Scope (agent)

* Update `docs/plan/emdash/runbooks/admin-docker.md` to document [Render.com](<http://Render.com>) hosting (custom domain behind Cloudflare Proxy + Access, `/healthz` health check, ACME renewal bypass, cold-start behaviour) in place of Altare + Tunnel.
* Update Altare references in `.agents/skills/emdash/SKILL.md` and the admin build-info widget (`apps/admin/src/build-info/`) so the dashboard prompt refers to Render instead of Altare.
* Remove `cloudflared` and `CF_TUNNEL_TOKEN` from `apps/admin/Dockerfile`, `apps/admin/scripts/start.mjs`, `apps/admin/docker-compose.yml`, and `apps/admin/.env.example`.

## Blocked by

Owner dashboard / DNS / Render setup in the blocking `human` sub-issue.

---

### GON-298 — Switch Render admin to custom domain admin.growgen.xyz and remove Cloudflare Tunnel
- **Status:** Done | **Parent:** GON-297 | **Labels:** human, Improvement | **Created:** 2026-12-07 | **Completed:** 2026-12-07
- **URL:** https://linear.app/gongbaodd/issue/GON-298/switch-render-admin-to-custom-domain-admingrowgenxyz-and-remove

Owner steps to switch `apps/admin` on [Render.com](<http://Render.com>) Free from Cloudflare Tunnel to Render's custom domain (`admin.growgen.xyz`) behind Cloudflare Proxy + Cloudflare Access so `https://admin.growgen.xyz` wakes Render automatically on cold start.

## Checklist

- [X] **Render env vars:** Remove `CF_TUNNEL_TOKEN` so `scripts/start.mjs` no longer spawns `cloudflared` (saves RAM on Render's 512 MB free tier). Keep these set:
  * `CF_ACCESS_TEAM_DOMAIN`
  * `CF_ACCESS_AUD`
  * `EMDASH_SITE_URL=https://admin.growgen.xyz`
  * `HOST=0.0.0.0`
  * `SITE_ENV=production`
  * `ADMIN_CONFIRM_PRODUCTION=yes`
  * `SUPABASE_PRODUCTION_REF`
  * `DATABASE_URL` (Supabase IPv4 session pooler, port `5432`)
  * `EMDASH_ENCRYPTION_KEY`
  * `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`
  * `GITHUB_DISPATCH_TOKEN`
  * `EMDASH_OAUTH_GOOGLE_CLIENT_ID`, `EMDASH_OAUTH_GOOGLE_CLIENT_SECRET`, `ADMIN_ALLOWED_EMAILS`
  * Keep `SETUP_TOKEN` unset/empty.
- [X] **Render health check:** In Render → **Settings → Health Check Path**, set `/healthz`.
- [X] **Cloudflare Tunnel:** In Cloudflare Zero Trust → **Networks → Tunnels**, remove the `admin.growgen.xyz` public hostname (or delete the old Altare tunnel) so its old DNS record is removed.
- [X] **Render Custom Domain:** In Render → **Settings → Custom Domains**, add `admin.growgen.xyz`.
- [X] **Cloudflare DNS (initial TLS cert issuance):** Add a `CNAME` record `admin` → `<your-service>.onrender.com` with **DNS-only (grey cloud)** temporarily so Render can verify the domain and issue its Let's Encrypt certificate without Cloudflare Access blocking `/.well-known/acme-challenge/*`. (Origin security stays intact during this window because `outer.ts` returns `403` without a valid Access JWT.)
- [X] **Re-enable Cloudflare Proxy:** Once Render shows **Verified + Certificate Issued**, switch the `admin` CNAME to **Proxied (orange cloud)** and verify Cloudflare **SSL/TLS** encryption mode is **Full** or **Full (strict)** (never Flexible).
- [ ] **ACME renewal bypass:** In Cloudflare Zero Trust → **Access**, add a **Bypass** application/policy for `admin.growgen.xyz/.well-known/acme-challenge/*` so Render's 90-day Let's Encrypt renewals succeed automatically behind Access (Render intercepts that path at its edge; it never reaches the container).
- [ ] **Verify:**
  * Opening `https://<your-service>.onrender.com/_emdash/admin` directly returns `403 Forbidden`.
  * After Render spins down (or after a redeploy), opening `https://admin.growgen.xyz/_emdash/admin` wakes Render automatically, prompts Cloudflare Access, and signs in normally (passkey / Google).

---

## Canceled Tickets (8)

### GON-159 — [CMS-3] Enroll an owner passkey on admin.growgen.xyz
- **Status:** Canceled | **Milestone:** E5: Quality, soak, cutover | **Labels:** Improvement, human | **Priority:** Medium | **Created:** 2026-11-25 | **Canceled:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-159/cms-3-enroll-an-owner-passkey-on-admingrowgenxyz
- **Links/PRs:** [feat(admin): one-time sign-in link to enroll a passkey on admin.growgen.xyz (GON-233)](https://github.com/gongbaodd/blog.gongbushang.com/pull/210)

The production admin is `apps/admin` on Altare, reached at `https://admin.growgen.xyz` ([GON-230](https://linear.app/gongbaodd/issue/GON-230/owner-decide-how-admingrowgenxyz-reaches-the-altare-container-no-https)). Passkeys are tied to the hostname they were created on. The owner has passkeys for `localhost:4322` ([GON-218](https://linear.app/gongbaodd/issue/GON-218/owner-4a-sign-in-to-production-admin-on-localhost-add-backup-passkey)), but none for `admin.growgen.xyz`.

The public site moving from `next.growgen.xyz` to `growgen.xyz` doesn't affect admin passkeys, because the admin is served from its own hostname.

## Checklist (owner)

- [X] When [GON-233](https://linear.app/gongbaodd/issue/GON-233/cms-3a-land-the-one-time-sign-in-link-for-enrolling-a-passkey-on) is merged, run the one-time sign-in link on Altare and enroll a passkey on `admin.growgen.xyz`. Add a second passkey as a backup.
- [X] Sign out, then sign back in with the new passkey.
- [X] Author role (D4): **single owner admin, no** `author` **user** (owner decision, 2026-11-26).
- [X] Revoke the temporary import API token from [GON-218](https://linear.app/gongbaodd/issue/GON-218/owner-4a-sign-in-to-production-admin-on-localhost-add-backup-passkey), if it still exists.

## Done when

The owner can sign in at `admin.growgen.xyz` with a passkey.

---

### GON-205 — [LEGACY-1] Fix the analytics opt-out race on live growgen.xyz (master)
- **Status:** Canceled | **Priority:** Medium | **Created:** 2026-11-25 | **Canceled:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-205/legacy-1-fix-the-analytics-opt-out-race-on-live-growgenxyz-master

The live site (`master`, `packages/analytics`) has the consent race that PORT-9 ([GON-177](https://linear.app/gongbaodd/issue/GON-177/port-9-target-vitest-playwright-e2e-hydration-checks-and-oxlintoxfmt)) fixed in `apps/web`. If a visitor clicks **Allow** and then **No thanks** before Mixpanel has loaded, the queued opt-in can still run. The visitor then ends up tracked even though they said no.

> [!NOTE]
> Live `growgen.xyz` runs on the legacy Cloudflare `growgen` Worker (not Vercel) and currently builds with `PUBLIC_MIXPANEL_TOKEN` unset, so Mixpanel does not load on live `growgen.xyz` today unless enabled before CUT-1.

**Owner decision needed:** fix it now on `master` (a small separate branch), or accept/close since Mixpanel is currently inactive on `growgen.xyz` until CUT-1 retires the legacy site.

## Fix (if chosen)

* Port the `apps/web/src/analytics/index.ts` logic to `packages/analytics/index.ts`. Each queued consent task acts only if `pendingConsent` still matches its own choice. Init also syncs the Mixpanel flag to the stored consent.
* Add the matching vitest cases.
* Run `pnpm vitest run packages/analytics` and `pnpm test:e2e:analytics-on`.
* Deploying to [growgen.xyz](<http://growgen.xyz>) (Cloudflare Worker `growgen`) needs owner confirmation.

---

### GON-213 — [OWNER-5] Pre-soak analytics/ads vars, legacy freeze & 2-week soak on next.growgen.xyz
- **Status:** Canceled | **Milestone:** E5: Quality, soak, cutover | **Parent:** GON-199 | **Labels:** Improvement, human | **Priority:** Medium | **Created:** 2026-11-26 | **Canceled:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-213/owner-5-pre-soak-analyticsads-vars-legacy-freeze-and-2-week-soak-on

Configure optional analytics/AdSense production build variables (inert until CUT-1), resolve the legacy analytics ticket, freeze legacy Markdown authoring, and run the 2-week production soak on `next.growgen.xyz`. Split from [GON-199](https://linear.app/gongbaodd/issue/GON-199/owner-owner-manual-checklist-supabase-rls-secrets-live-sync-docker-dns) (§3.5, §6.2, §6.3).

## Checklist

- [ ] **1. Resolve legacy site analytics decision (**[GON-205](https://linear.app/gongbaodd/issue/GON-205/legacy-1-fix-the-analytics-opt-out-race-on-live-growgenxyz-master)**):**
  * Live [https://growgen.xyz/](<https://growgen.xyz/>) (legacy Cloudflare `growgen` Worker) currently builds with `PUBLIC_MIXPANEL_TOKEN` unset, so Mixpanel does not load on live `growgen.xyz` today.
  * **Recommended:** Close/cancel [GON-205](https://linear.app/gongbaodd/issue/GON-205/legacy-1-fix-the-analytics-opt-out-race-on-live-growgenxyz-master) as superseded by CUT-1 *(or reply on it if you want* `pendingConsent` *backported to* `master` *before cutover)*.
- [ ] **2. Set GitHub** `Production` **variables (**`PUBLIC_MIXPANEL_*` **&** `PUBLIC_ADSENSE_*`**) if desired post-cutover:**
  * Copy values from [Mixpanel Project Settings](<https://eu.mixpanel.com/>) and [Google AdSense](<https://adsense.google.com/>):

    ```bash
    gh variable set PUBLIC_MIXPANEL_TOKEN --env production --body "<mixpanel-token>"
    gh variable set PUBLIC_MIXPANEL_API_HOST --env production --body "https://api-eu.mixpanel.com"
    gh variable set PUBLIC_ADSENSE_ENABLED --env production --body "<true-or-false>"
    gh variable set PUBLIC_ADSENSE_CONSENT_READY --env production --body "<true-or-false>"
    gh variable set PUBLIC_ADSENSE_SLOT_ID --env production --body "<adsense-slot-id>"
    ```
  * **Keep** `PUBLIC_SITE_LIVE` **unset (or** `false`**)**: these stay completely inert during soak (`next.growgen.xyz` loads zero analytics/ads until CUT-1).
- [ ] **3. Merge** `feat/emdash` **to** `master` **& freeze legacy authoring (MIG-5,** [GON-166](https://linear.app/gongbaodd/issue/GON-166/mig-5-freeze-legacy-authoring-and-run-final-pre-soak-sync)**):**
  1. **Pause auto-builds on the legacy** `growgen` **Worker first** in [Legacy `growgen` Worker Settings](<https://dash.cloudflare.com/?to=/:account/workers/services/view/growgen/production/settings>) if connected to `master`, so merging `feat/emdash` does not rebuild/overwrite the legacy `growgen` Worker.
  2. Merge `feat/emdash` into `master` via PR so scheduled `web-guards.yml` / `web-deploy.yml` and `repository_dispatch` run from the default branch.
  3. Stop committing new posts to `src/content` (`gongbaodd.github.io` `astro` branch), disable `.github/workflows/sync-content.yml` in GitHub Actions if active, and run one final `mig7/catchup.mjs` check so production has every legacy edit.
- [ ] **4. Run 2-week production soak on** `next.growgen.xyz` **(SOAK-1,** [GON-182](https://linear.app/gongbaodd/issue/GON-182/soak-1-two-week-production-soak-on-nextgrowgenxyz)**):**
  * Write and publish **exclusively in EmDash** for 2 weeks: confirm clicking **Publish** triggers `web-deploy.yml` (`emdash-publish`) and updates [https://next.growgen.xyz/](<https://next.growgen.xyz/>), while `PUBLIC_SITE_LIVE` stays unset/`false` (`noindex` active).
  * Monitor nightly `web-guards.yml` backups and Cloudinary credit usage.

---

### GON-220 — [INF-11] Move next.growgen.xyz from the growgen-web-testing Worker to the production growgen-web Worker
- **Status:** Canceled | **Parent:** GON-210 | **Labels:** Improvement, claude-opus-5.5 | **Priority:** High | **Created:** 2026-11-26 | **Canceled:** 2026-11-26
- **URL:** https://linear.app/gongbaodd/issue/GON-220/inf-11-move-nextgrowgenxyz-from-the-growgen-web-testing-worker-to-the

`next.growgen.xyz` is still served by the `growgen-web-testing` Worker, a leftover from before environments were collapsed to local and production ([GON-202](https://linear.app/gongbaodd/issue/GON-202/inf-10-collapse-environments-to-local-production-promote-current)). The production Worker `growgen-web` has never been deployed (`wrangler deployments list` returns error 10007).

## Steps (agent; the owner approved this on 2026-11-26)

- [ ] Wait for [GON-204](https://linear.app/gongbaodd/issue/GON-204/data-2-apply-mig-3-gallerypodcasts-and-the-embedding-backfill-to) to finish, so the first build has podcasts and gallery and needs no `ALLOW_EMPTY_DATA`.
- [ ] `pnpm deploy:production:build` and `pnpm deploy:production:dry-run`. Keep `PUBLIC_SITE_LIVE` unset.
- [ ] Set the `growgen-web` secrets through stdin, never on the command line or in output:
  * `EMDASH_ENCRYPTION_KEY`: the value of `EMDASH_PRODUCTION_ENCRYPTION_KEY`. Do not rotate it.
  * `EMDASH_SITE_URL=https://next.growgen.xyz`
  * `GITHUB_DISPATCH_TOKEN`

  A Worker must exist before secrets can be set. If `wrangler secret put` won't create it, do a first deploy without the route.
- [ ] Detach `next.growgen.xyz` from `growgen-web-testing`, then deploy `growgen-web` right away. `wrangler.jsonc` attaches the route.
- [ ] Verify:
  * `x-robots-tag: noindex`
  * `robots.txt` contains `Disallow: /`
  * `/_emdash/admin` returns 404
  * no Mixpanel or AdSense on the page
  * `wrangler tail` shows CPU within the free tier
- [ ] Rollback: re-attach `next.growgen.xyz` to `growgen-web-testing`, deployment `2027c095`.
- [ ] After a few clean days, delete the `growgen-web-testing` Worker and remove leftover `testing` references.

---

### GON-233 — [CMS-3a] Land the one-time sign-in link for enrolling a passkey on admin.growgen.xyz
- **Status:** Canceled | **Milestone:** E5: Quality, soak, cutover | **Labels:** claude-opus-5.5, Feature | **Created:** 2026-11-26 | **Canceled:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-233/cms-3a-land-the-one-time-sign-in-link-for-enrolling-a-passkey-on
- **Links/PRs:** [feat(admin): one-time sign-in link to enroll a passkey on admin.growgen.xyz (GON-233)](https://github.com/gongbaodd/blog.gongbushang.com/pull/210)

Passkeys are tied to the hostname they were created on. The owner has a passkey for `localhost:4322` ([GON-218](https://linear.app/gongbaodd/issue/GON-218/owner-4a-sign-in-to-production-admin-on-localhost-add-backup-passkey)). The admin on Altare is reached at `admin.growgen.xyz` ([GON-230](https://linear.app/gongbaodd/issue/GON-230/owner-decide-how-admingrowgenxyz-reaches-the-altare-container-no-https)). A `localhost` passkey can't sign in there, so the owner needs a way in to enroll a new passkey.

Commit `599909e7` on branch `emdash/gon-230-signin-link` adds an owner-run, one-time sign-in link for this (68 lines). It was pushed, but it has no PR and isn't in master.

## To do

- [ ] Rebase `emdash/gon-230-signin-link` onto `master` and review the change. The link must be single-use, expire quickly, be run only by the owner on the host, and never be logged.
- [ ] Open a PR that references this ticket. Get the `web` and `admin-ci` checks green.
- [ ] Add the steps to `docs/plan/emdash/runbooks/admin-docker.md`.

## Done when

The PR is merged, and the owner can follow the runbook to enroll a passkey on `admin.growgen.xyz` ([GON-159](https://linear.app/gongbaodd/issue/GON-159/cms-3-passkey-admin-enrollment-on-production-author-role)).

---

### GON-237 — [SEC-16] Push encrypted .env upstream and configure CI to use dotenvx
- **Status:** Canceled | **Labels:** Improvement | **Priority:** Medium | **Created:** 2026-11-26 | **Canceled:** 2026-11-28
- **URL:** https://linear.app/gongbaodd/issue/GON-237/sec-16-push-encrypted-env-upstream-and-configure-ci-to-use-dotenvx

Local `.env` has been encrypted with `dotenvx` as part of [GON-221](https://linear.app/gongbaodd/issue/GON-221/sec-16-research-keep-secrets-out-of-agent-transcripts-no-plaintext-env). Track pushing the encrypted `.env` file upstream and wiring GitHub Actions CI to decrypt and use it.

## Scope

* Confirm `.env` contains only `dotenvx`-encrypted values and that `.env.keys` (private keys) stays gitignored and untracked.
* Update `.gitignore` so the encrypted `.env` can be committed while `.env.keys` and any plaintext `.env*` files remain ignored.
* Commit and push the encrypted `.env` file to the upstream repository.
* Store `DOTENV_PRIVATE_KEY` in GitHub Actions secrets.
* Update CI workflows to run with `dotenvx` (`dotenvx run -- ...`) using `DOTENV_PRIVATE_KEY` from GitHub secrets.
* Verify CI runs decrypt variables cleanly without printing secret values to logs.

## Security note

> [!NOTE]
> The repository is public (per [GON-221](https://linear.app/gongbaodd/issue/GON-221/sec-16-research-keep-secrets-out-of-agent-transcripts-no-plaintext-env)). Committing an encrypted `.env` exposes variable names and the `DOTENV_PUBLIC_KEY` in git history, while keeping values encrypted. Double-check before pushing that no plaintext values remain in `.env` and that `.env.keys` is never tracked.

---

### GON-244 — [INF-12] Redeploy the Altare admin automatically when a new image is published
- **Status:** Canceled | **Labels:** claude-opus-5.5, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Canceled:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-244/inf-12-redeploy-the-altare-admin-automatically-when-a-new-image-is

## Problem

`admin-image.yml` pushes `ghcr.io/gongbaodd/growgen-admin:latest` and `sha-<short>` on every admin change to `master`. Altare does not pick the image up. Altare's Docker Apps "Update automatically" option is off by default, and nothing in CI tells Altare to redeploy. [admin.growgen.xyz](<http://admin.growgen.xyz>) keeps running the old image until the owner redeploys it by hand.

## What Altare supports

From [docs.altare.gg](<http://docs.altare.gg>) (Docker Apps, API, CI pages):

* `altr docker redeploy <app>` pulls the tag again and redeploys. Team API tokens can run it.
* API (Beta): `POST /tenants/{tenantId}/servers/{serverId}/settings/reinstall`, scope `servers:settings`. "Docker Apps pull their image and redeploy."
* A plain power `restart` is not documented to re-pull the image.
* "Update automatically" checks the tag every 15 minutes. CLI: `altr docker set <app> --auto-update`.
* No webhook for image pushes. The docs do not limit API tokens to paid plans.

## Fix

1. Add a `redeploy` job to `admin-image.yml` after `publish`. It runs `altr docker redeploy` (or calls the reinstall endpoint) with a team token in a new `altare` GitHub environment.
2. The job waits for `GET https://admin.growgen.xyz/healthz` to answer, then checks that the running build is the new `sha-` tag.
3. Fallback: turn on "Update automatically" so a missed CI run is caught within 15 minutes.

## Done when

* An admin merge to `master` ends with the new image live on [admin.growgen.xyz](<http://admin.growgen.xyz>), with no console clicks.
* The token is scoped to the admin app only and stored only in the `altare` environment.
* `docs/plan/emdash/runbooks/admin-docker.md` describes the flow.

>>> Agent notes

* Check first whether `reinstall` touches anything the container keeps (the admin is stateless; secrets are env vars), and whether it keeps the env vars set in the console.
* If the redeploy proves impossible (token not available on the free plan, API removed), fall back to an admin banner: build the image with `PUBLIC_BUILD_SHA` / an OCI label, have the admin compare it with the latest `sha-` tag on GHCR (or the `master` head through the GitHub API) and show "A newer admin is available, redeploy on Altare" with a console link.
* Owner part is the blocking sub-issue.

>>>

---

### GON-245 — [INF-12 owner] Create an Altare team API token for admin redeploys
- **Status:** Canceled | **Parent:** GON-244 | **Labels:** human, Improvement | **Priority:** Medium | **Created:** 2026-11-27 | **Canceled:** 2026-11-27
- **URL:** https://linear.app/gongbaodd/issue/GON-245/inf-12-owner-create-an-altare-team-api-token-for-admin-redeploys

Owner steps for [GON-244](https://linear.app/gongbaodd/issue/GON-244/inf-12-redeploy-the-altare-admin-automatically-when-a-new-image-is).

1. In the Altare console, open Team → Settings → API tokens. Create a token with the smallest scope that can redeploy the admin Docker App (`servers:settings`, limited to that app if Altare allows it).
2. In GitHub, create an environment named `altare` with a secret `ALTARE_TOKEN`. Add variables for the tenant ID and the server/app ID, or the app name used by `altr docker redeploy`.
3. Optional but recommended: in the admin app's Docker settings, turn on **Update automatically** (checks the tag every 15 minutes). This also works without the token, as a fallback.

Tell the agent on [GON-244](https://linear.app/gongbaodd/issue/GON-244/inf-12-redeploy-the-altare-admin-automatically-when-a-new-image-is) if the token page is not available on the free plan. The agent then builds the "newer admin available" banner instead.

---
