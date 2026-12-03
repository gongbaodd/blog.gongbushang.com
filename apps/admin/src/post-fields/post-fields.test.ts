import { readFileSync } from "node:fs";
import { describe, expect, it, vi } from "vitest";
import {
	createPlugin,
	checkPostPublishPolicy,
	checkPostSlugForPublish,
	HIDDEN_WIDGET_ID,
	postFields,
	type PostContentReader,
	type PublishedPostRecord,
} from "./plugin.ts";
import { fields, HiddenField } from "./admin.tsx";

const publish = (slug: unknown, opts: { collection?: string; title?: unknown; legacy_id?: unknown; id?: unknown } = {}) => {
	const { collection = "posts", id = "01JPOST0000000000000000001", ...data } = opts;
	return checkPostSlugForPublish({ collection, content: { id, slug, data } });
};

/** Realistic EmDash 1.6.0 `content:beforePublish` event (matches `contentItemToRecord` keeping fields inside `content.data`). */
function makeBeforePublishEvent(overrides: {
	collection?: string;
	id?: string;
	slug?: string | null;
	data?: Record<string, unknown>;
}) {
	return {
		collection: overrides.collection ?? "posts",
		origin: "admin",
		content: {
			id: overrides.id ?? "01JPOST0000000000000000001",
			slug: overrides.slug === undefined ? "my-post" : overrides.slug,
			status: "draft",
			author_id: null,
			primary_byline_id: null,
			created_at: "2026-11-28T10:00:00.000Z",
			updated_at: "2026-11-28T10:00:00.000Z",
			published_at: null,
			scheduled_at: null,
			deleted_at: null,
			version: 1,
			live_revision_id: null,
			draft_revision_id: "01JDRAFT000000000000000001",
			locale: "en",
			translation_group: null,
			data: overrides.data ?? { title: "My Post" },
		},
	};
}

describe("post slug policy (content:beforePublish)", () => {
	it("allows valid lowercase slugs on posts without legacy_id", () => {
		for (const slug of ["2015-03-15-threejs", "my-first-post", "a", "2017-09-20-run-with-the-wind-", "2019-02-25-javascript---unsigned-int"]) {
			expect(publish(slug, { title: "Valid Post" }), slug).toBeUndefined();
		}
	});

	it("allows imported posts with legacy_id even when their entry slug has capitals or other non-canonical chars (GON-271)", () => {
		expect(
			publish("LeetCode-46-Permutations", {
				title: "LeetCode 46. Permutations",
				legacy_id: "2026/11/28/leetcode",
			}),
		).toBeUndefined();

		for (const slug of ["Upper-Case", "a/b", "", null]) {
			expect(
				publish(slug, {
					title: "Imported Post",
					legacy_id: " 2026/11/28/leetcode ",
				}),
				String(slug),
			).toBeUndefined();
		}
	});

	it("blocks a post without legacy_id when its slug is not one lowercase path segment, naming the post", () => {
		for (const slug of ["a/b", "/lead", "trail/", "Upper", "LeetCode-46-Permutations", "with space", "-lead", "dot.dot", "ünï", "", null, undefined, 3]) {
			const r = publish(slug, { title: "LeetCode 46. Permutations" });
			expect(r && r.cancel, String(slug)).toBe(true);
			expect(r && r.reason).toContain("LeetCode 46. Permutations");
			expect(r && r.reason).toContain("slug");
		}
	});

	it("treats absent, null, empty, whitespace-only, and non-string legacy_id as absent and blocks capitalised slugs", () => {
		const absentValues: unknown[] = [undefined, null, "", "   ", "\t\n", 123, true];
		for (const legacy_id of absentValues) {
			const data: Record<string, unknown> = { title: "New Draft Post" };
			if (legacy_id !== undefined) data.legacy_id = legacy_id;
			const r = checkPostSlugForPublish({
				collection: "posts",
				content: { id: "01ABC", slug: "LeetCode-46-Permutations", data },
			});
			expect(r && r.cancel, `legacy_id=${JSON.stringify(legacy_id)}`).toBe(true);
			expect(r && r.reason).toContain("New Draft Post");
			expect(r && r.reason).toContain("LeetCode-46-Permutations");
		}
	});

	it("falls back cleanly when title is missing or blank, and keeps reason valid for EmDash policy inspection", () => {
		const withIdOnly = checkPostSlugForPublish({
			collection: "posts",
			content: { id: "01ABC", slug: "Bad-Slug", data: {} },
		});
		expect(withIdOnly && withIdOnly.cancel).toBe(true);
		expect(withIdOnly && withIdOnly.reason).toContain("01ABC");
		expect(withIdOnly && withIdOnly.reason).toContain("Bad-Slug");

		const withNeither = checkPostSlugForPublish({
			collection: "posts",
			content: { slug: "Bad-Slug", data: { title: "   " } },
		});
		expect(withNeither && withNeither.cancel).toBe(true);
		expect(withNeither && withNeither.reason).toContain("This post");
		expect(withNeither && withNeither.reason).toContain("Bad-Slug");

		const extremeTitle = `${"A".repeat(400)}\u0000\u0007\u007f${"B".repeat(200)}`;
		const extremeSlug = `${"Bad".repeat(100)}\u0001\u007f`;
		const r = publish(extremeSlug, { title: extremeTitle });
		expect(r && r.cancel).toBe(true);
		const reason = (r as { reason: string }).reason;
		expect(Array.from(reason).length).toBeLessThanOrEqual(500);
		for (const ch of reason) {
			const code = ch.codePointAt(0)!;
			expect((code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127).toBe(false);
		}
	});

	it("runs the plugin content:beforePublish hook against realistic EmDash 1.6.0 payloads without requiring a category (GON-270, GON-271)", async () => {
		const plugin = createPlugin() as unknown as { hooks: Record<string, { handler?: Function } | Function>; capabilities: string[] };
		expect(plugin.capabilities).not.toContain("taxonomies:read");
		const hook = plugin.hooks["content:beforePublish"];
		const handler = (typeof hook === "function" ? hook : hook.handler) as (e: unknown, c: unknown) => Promise<{ cancel?: boolean; reason?: string } | void> | { cancel?: boolean; reason?: string } | void;

		// Imported post with legacy_id and capitalised slug -> allowed (no category lookup).
		const imported = makeBeforePublishEvent({
			slug: "LeetCode-46-Permutations",
			data: { title: "LeetCode 46. Permutations", legacy_id: "2026/11/28/leetcode" },
		});
		expect(await handler(imported, {})).toBeUndefined();

		// New post without legacy_id and valid lowercase slug -> allowed (no category needed).
		const validNew = makeBeforePublishEvent({
			slug: "ok",
			data: { title: "Ok Post" },
		});
		expect(await handler(validNew, {})).toBeUndefined();

		// New post without legacy_id and capitalised slug -> blocked, reason names the post.
		const invalidNew = makeBeforePublishEvent({
			slug: "LeetCode-46-Permutations",
			data: { title: "LeetCode 46. Permutations" },
		});
		const blocked = await handler(invalidNew, {});
		expect(blocked && blocked.cancel).toBe(true);
		expect(blocked && blocked.reason).toContain("LeetCode 46. Permutations");
		expect(blocked && blocked.reason).toContain("LeetCode-46-Permutations");

		// Draft that explicitly cleared legacy_id to null -> treated as absent, blocked on capitalised slug.
		const clearedLegacy = makeBeforePublishEvent({
			slug: "Bad/Slug",
			data: { title: "Cleared Legacy Post", legacy_id: null },
		});
		const blockedCleared = await handler(clearedLegacy, {});
		expect(blockedCleared && blockedCleared.cancel).toBe(true);
		expect(blockedCleared && blockedCleared.reason).toContain("Cleared Legacy Post");
	});

	it("ignores other collections", () => {
		expect(publish("LeetCode-46-Permutations", { collection: "podcasts", title: "Episode 1" })).toBeUndefined();
		expect(publish("a/b", { collection: "gallery", title: "Photo" })).toBeUndefined();
	});

	it("registers the hook with the capabilities it needs", () => {
		const plugin = createPlugin() as unknown as { capabilities: string[]; hooks: Record<string, unknown> };
		expect(plugin.capabilities).toContain("hooks.content-policy:register");
		expect(plugin.capabilities).toContain("content:read");
		expect(Object.keys(plugin.hooks)).toContain("content:beforePublish");
	});
});

/** Simulates EmDash 1.6.0's `ctx.content.list` with status + indexed `fieldFilters.legacy_id` + cursor pagination. */
function createMockContentReader(
	rows: PublishedPostRecord[],
	opts: { pageSize?: number; indexedLegacyId?: boolean } = {},
): PostContentReader & { listCalls: unknown[] } {
	const pageSize = opts.pageSize ?? 100;
	const indexedLegacyId = opts.indexedLegacyId ?? true;
	const listCalls: unknown[] = [];

	return {
		listCalls,
		async list(collection, options = {}) {
			listCalls.push({ collection, options });
			const where = options.where;
			let filtered = rows.filter((row) => {
				if (where?.status && row.status !== where.status) return false;
				return true;
			});
			if (where?.fieldFilters && Object.hasOwn(where.fieldFilters, "legacy_id")) {
				if (!indexedLegacyId) {
					throw new Error('Cannot filter by field "legacy_id". Custom fields must be indexed before filtering.');
				}
				const cond = where.fieldFilters.legacy_id;
				filtered = filtered.filter((row) => {
					const val = row.data && Object.hasOwn(row.data, "legacy_id") ? row.data.legacy_id : null;
					if (cond === null) return val === null || val === undefined;
					if (typeof cond === "string") return val === cond;
					if (cond && typeof cond === "object" && "in" in cond && Array.isArray(cond.in)) {
						return cond.in.includes(val as string);
					}
					return false;
				});
			}

			const start = options.cursor ? Number(options.cursor) : 0;
			const slice = filtered.slice(start, start + pageSize);
			const nextIndex = start + slice.length;
			const hasMore = nextIndex < filtered.length;
			return {
				items: slice,
				...(hasMore ? { cursor: String(nextIndex), hasMore: true } : { hasMore: false }),
			};
		},
	};
}

describe("post publish collision guard (content:beforePublish, GON-280)", () => {
	it("rejects publishing a post whose legacy_id collides with another published post, naming the conflict", async () => {
		const content = createMockContentReader([
			{
				id: "01JORIG0000000000000000001",
				slug: "2015-03-15-threejs",
				status: "published",
				publishedAt: "2015-03-15T12:00:00.000Z",
				data: { title: "Original ThreeJS Post", legacy_id: "2015/03/15/threejs" },
			},
		]);

		const event = makeBeforePublishEvent({
			id: "01JCOPY0000000000000000002",
			slug: "original-threejs-post-copy",
			data: { title: "Original ThreeJS Post (Copy)", legacy_id: "2015/03/15/threejs" },
		});

		const decision = await checkPostPublishPolicy(event, { content });
		expect(decision && decision.cancel).toBe(true);
		const reason = (decision as { reason: string }).reason;
		expect(reason).toContain("Original ThreeJS Post (Copy)");
		expect(reason).toContain("2015/03/15/threejs");
		expect(reason).toContain("Original ThreeJS Post");
		expect(reason).toContain("01JORIG0000000000000000001");
		expect(reason).toContain("legacy_id");
	});

	it("rejects an unpublished draft without legacy_id when its resolved today/slug (in Europe/Tallinn) collides with another published post", async () => {
		// 2026-07-14T21:30:00Z is 2026-07-15 00:30 in Europe/Tallinn (UTC+3 in summer).
		const summerNow = new Date("2026-07-14T21:30:00.000Z");
		const content = createMockContentReader([
			{
				id: "01JOTHER000000000000000001",
				slug: "same-day-slug",
				status: "published",
				publishedAt: "2026-07-15T08:00:00.000Z",
				data: { title: "Already Published Today" },
			},
		]);

		const event = makeBeforePublishEvent({
			id: "01JDRAFT000000000000000002",
			slug: "same-day-slug",
			data: { title: "Second Post Same Tallinn Day" },
		});

		const decision = await checkPostPublishPolicy(event, { content }, { now: summerNow });
		expect(decision && decision.cancel).toBe(true);
		const reason = (decision as { reason: string }).reason;
		expect(reason).toContain("2026/07/15/same-day-slug");
		expect(reason).toContain("Already Published Today");
		expect(reason).toContain("01JOTHER000000000000000001");
	});

	it("uses existing publishedAt when set on a post without legacy_id instead of now", async () => {
		const content = createMockContentReader([
			{
				id: "01JOTHER000000000000000001",
				slug: "daily-note",
				status: "published",
				publishedAt: "2026-11-20T10:00:00.000Z",
				data: { title: "Nov 20 Note" },
			},
		]);

		// Re-publishing a post whose publishedAt is already 2026-11-20 collides even when `now` is December.
		const colliding = makeBeforePublishEvent({
			id: "01JSECOND00000000000000002",
			slug: "daily-note",
			data: { title: "Another Nov 20 Note" },
		});
		colliding.content.published_at = null;
		(colliding.content as Record<string, unknown>).publishedAt = "2026-11-20T18:00:00.000Z";

		const blocked = await checkPostPublishPolicy(colliding, { content }, { now: new Date("2026-12-03T12:00:00.000Z") });
		expect(blocked && blocked.cancel).toBe(true);
		expect(blocked && blocked.reason).toContain("2026/11/20/daily-note");
		expect(blocked && blocked.reason).toContain("Nov 20 Note");

		// A draft with no publishedAt published on 2026-12-03 resolves to 2026/12/03/daily-note -> allowed.
		const differentDay = makeBeforePublishEvent({
			id: "01JTHIRD000000000000000003",
			slug: "daily-note",
			data: { title: "Dec 3 Note" },
		});
		expect(await checkPostPublishPolicy(differentDay, { content }, { now: new Date("2026-12-03T12:00:00.000Z") })).toBeUndefined();
	});

	it("blocks cross-collisions between a non-legacy post and an imported post with matching legacy_id (and vice versa)", async () => {
		const importedOther: PublishedPostRecord = {
			id: "01JIMPORT00000000000000001",
			slug: "Old-Slug-Caps",
			status: "published",
			publishedAt: "2026-12-03T12:00:00.000Z",
			data: { title: "Imported Match", legacy_id: "2026/12/03/fresh-slug" },
		};
		const newDraft = makeBeforePublishEvent({
			id: "01JNEW00000000000000000002",
			slug: "fresh-slug",
			data: { title: "New Post Hitting Legacy ID" },
		});

		const blocked1 = await checkPostPublishPolicy(
			newDraft,
			{ content: createMockContentReader([importedOther]) },
			{ now: new Date("2026-12-03T12:00:00.000Z") },
		);
		expect(blocked1 && blocked1.cancel).toBe(true);
		expect(blocked1 && blocked1.reason).toContain("2026/12/03/fresh-slug");
		expect(blocked1 && blocked1.reason).toContain("Imported Match");

		// Reverse: post with legacy_id collides with an existing non-legacy post's YYYY/MM/DD/slug
		const nonLegacyOther: PublishedPostRecord = {
			id: "01JNONLEG00000000000000001",
			slug: "fresh-slug",
			status: "published",
			publishedAt: "2026-12-03T12:00:00.000Z",
			data: { title: "Existing Non-Legacy Post" },
		};
		const legacyDraft = makeBeforePublishEvent({
			id: "01JLEG00000000000000000002",
			slug: "Whatever-Slug",
			data: { title: "Legacy Draft Colliding", legacy_id: "2026/12/03/fresh-slug" },
		});

		const blocked2 = await checkPostPublishPolicy(
			legacyDraft,
			{ content: createMockContentReader([nonLegacyOther]) },
		);
		expect(blocked2 && blocked2.cancel).toBe(true);
		expect(blocked2 && blocked2.reason).toContain("Existing Non-Legacy Post");
	});

	it("allows re-publishing the same post (self id matches) and allows non-colliding posts or draft-only duplicates", async () => {
		const content = createMockContentReader([
			{
				id: "01JSELF_IMPORTED",
				slug: "LeetCode-46-Permutations",
				status: "published",
				publishedAt: "2026-11-28T12:00:00.000Z",
				data: { title: "Imported Self", legacy_id: "2026/11/28/leetcode" },
			},
			{
				id: "01JSELF_NEW",
				slug: "my-new-post",
				status: "published",
				publishedAt: "2026-12-03T10:00:00.000Z",
				data: { title: "New Self" },
			},
			{
				id: "01JUNPUBLISHED_DRAFT",
				slug: "another-post",
				status: "draft",
				publishedAt: null,
				data: { title: "Unpublished Draft Same Legacy", legacy_id: "2026/11/28/draft-only" },
			},
		]);

		// Re-publishing the same imported post -> allowed
		const selfImported = makeBeforePublishEvent({
			id: "01JSELF_IMPORTED",
			slug: "LeetCode-46-Permutations",
			data: { title: "Imported Self Edited", legacy_id: "2026/11/28/leetcode" },
		});
		expect(await checkPostPublishPolicy(selfImported, { content })).toBeUndefined();

		// Re-publishing the same non-legacy post -> allowed
		const selfNew = makeBeforePublishEvent({
			id: "01JSELF_NEW",
			slug: "my-new-post",
			data: { title: "New Self Edited" },
		});
		(selfNew.content as Record<string, unknown>).publishedAt = "2026-12-03T10:00:00.000Z";
		expect(await checkPostPublishPolicy(selfNew, { content })).toBeUndefined();

		// Same legacy_id as a draft-only row (not published) -> allowed
		const matchesDraftOnly = makeBeforePublishEvent({
			id: "01JBRANDNEW",
			slug: "brand-new",
			data: { title: "Publishing First", legacy_id: "2026/11/28/draft-only" },
		});
		expect(await checkPostPublishPolicy(matchesDraftOnly, { content })).toBeUndefined();
	});

	it("paginates across multiple pages and falls back cleanly if legacy_id is not indexed", async () => {
		const rows: PublishedPostRecord[] = [
			{ id: "01J1", slug: "post-1", status: "published", publishedAt: "2026-12-03T09:00:00.000Z", data: { title: "P1" } },
			{ id: "01J2", slug: "Bad/Existing/Slug", status: "published", publishedAt: "2026-12-03T09:05:00.000Z", data: { title: "Malformed Row" } },
			{ id: "01J3", slug: "target-slug", status: "published", publishedAt: "2026-12-03T09:10:00.000Z", data: { title: "Target On Page 2" } },
		];

		// Small page size forces cursor pagination AND verifies malformed unrelated row does not crash.
		const paginated = createMockContentReader(rows, { pageSize: 2, indexedLegacyId: true });
		const event = makeBeforePublishEvent({
			id: "01J4",
			slug: "target-slug",
			data: { title: "New Draft" },
		});
		const blocked = await checkPostPublishPolicy(event, { content: paginated }, { now: new Date("2026-12-03T12:00:00.000Z") });
		expect(blocked && blocked.cancel).toBe(true);
		expect(blocked && blocked.reason).toContain("Target On Page 2");

		// Unindexed legacy_id triggers fallback scan of `{ status: "published" }`
		const unindexed = createMockContentReader(rows, { pageSize: 2, indexedLegacyId: false });
		const blockedFallback = await checkPostPublishPolicy(event, { content: unindexed }, { now: new Date("2026-12-03T12:00:00.000Z") });
		expect(blockedFallback && blockedFallback.cancel).toBe(true);
		expect(blockedFallback && blockedFallback.reason).toContain("Target On Page 2");
	});

	it("keeps collision rejection reasons within EmDash's 500 code-point and no-control-char limits", async () => {
		const content = createMockContentReader([
			{
				id: `01J${"X".repeat(80)}\u0000\u007f`,
				slug: "orig",
				status: "published",
				publishedAt: "2026-12-03T10:00:00.000Z",
				data: {
					title: `${"ConflictTitle".repeat(30)}\u0007\u0001\u007f`,
					legacy_id: `2026/12/03/${"a".repeat(200)}`,
				},
			},
		]);

		const event = makeBeforePublishEvent({
			id: "01JCOPY",
			slug: "copy",
			data: {
				title: `${"SelfTitle".repeat(40)}\u0000\u0002\u007f`,
				legacy_id: `2026/12/03/${"a".repeat(200)}`,
			},
		});

		const decision = await checkPostPublishPolicy(event, { content });
		expect(decision && decision.cancel).toBe(true);
		const reason = (decision as { reason: string }).reason;
		expect(Array.from(reason).length).toBeLessThanOrEqual(500);
		for (const ch of reason) {
			const code = ch.codePointAt(0)!;
			expect((code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127).toBe(false);
		}
	});

	it("wires collision checking through createPlugin's content:beforePublish hook and skips non-post collections", async () => {
		const plugin = createPlugin() as unknown as { hooks: Record<string, { handler?: Function } | Function> };
		const hook = plugin.hooks["content:beforePublish"];
		const handler = (typeof hook === "function" ? hook : hook.handler) as (
			e: unknown,
			c: unknown,
		) => Promise<{ cancel?: boolean; reason?: string } | void>;

		const content = createMockContentReader([
			{
				id: "01JORIG",
				slug: "orig",
				status: "published",
				publishedAt: "2026-11-28T12:00:00.000Z",
				data: { title: "Original", legacy_id: "2026/11/28/orig" },
			},
		]);

		const colliding = makeBeforePublishEvent({
			id: "01JDUP",
			slug: "orig-copy",
			data: { title: "Original (Copy)", legacy_id: "2026/11/28/orig" },
		});
		const res = await handler(colliding, { content });
		expect(res && res.cancel).toBe(true);
		expect(res && res.reason).toContain("2026/11/28/orig");

		const listSpy = vi.fn(async () => ({ items: [], hasMore: false }));
		const podcastEvent = makeBeforePublishEvent({ collection: "podcasts", id: "01JPOD" });
		expect(await handler(podcastEvent, { content: { list: listSpy } })).toBeUndefined();
		expect(listSpy).not.toHaveBeenCalled();
	});
});

describe("draft preview path (GON-270)", () => {
	// EmDash builds a preview URL from the collection urlPattern (/{year}/{month}/{day}/{slug}) without the publish date, so it
	// would leave the tokens in the URL. EMDASH_PREVIEW_PATH_PATTERN (read by emdash's preview-url route, inlined at build time) wins
	// over the pattern; getPreviewUrl substitutes {collection} and {id} only, never {slug}.
	const read = (rel: string) => readFileSync(new URL(rel, import.meta.url), "utf8");
	it("astro.config.mjs defines the pattern for every build, with tokens getPreviewUrl can fill", () => {
		const config = read("../../astro.config.mjs");
		expect(config).toContain('"import.meta.env.EMDASH_PREVIEW_PATH_PATTERN": JSON.stringify(PREVIEW_PATH_PATTERN)');
		const pattern = /const PREVIEW_PATH_PATTERN = "([^"]+)"/.exec(config)![1];
		expect(pattern).toBe("/{collection}/{id}");
		expect(pattern.replace(/\{(collection|id)\}/g, "")).not.toMatch(/[{}]/);
	});
	it("/posts/<id> and /podcasts/<id> are served by pages of this app", () => {
		expect(read("../pages/posts/[slug].astro")).toContain('loadPreview("posts"');
		expect(read("../pages/podcasts/[slug].astro")).toContain('loadPreview("podcasts"');
	});
});

describe("hidden field widget", () => {
	it("renders nothing and is exported where EmDash looks for it", () => {
		expect(HiddenField()).toBeNull();
		expect(fields.hidden).toBe(HiddenField);
		expect(HIDDEN_WIDGET_ID).toBe("post-fields:hidden");
	});

	it("is declared for the string, text and portableText fields it hides", () => {
		const types = postFields().fieldWidgets!.flatMap((w) => w.fieldTypes);
		expect(types).toEqual(expect.arrayContaining(["string", "text", "portableText"]));
	});

	it("is registered in the admin config", () => {
		const config = readFileSync(new URL("../../astro.config.mjs", import.meta.url), "utf8");
		expect(config).toMatch(/postFields\(\)/);
	});
});
