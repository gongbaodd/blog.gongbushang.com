import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { POST_SLUG_RE } from "../../../web/src/lib/post-id.ts";
import { createAdminMiddleware } from "../middleware.ts";
import {
	createPlugin,
	checkContentForPublish,
	checkGalleryForPublish,
	checkPostPublishPolicy,
	checkPostSlugForPublish,
	HIDDEN_WIDGET_ID,
	postFields,
	type PostContentReader,
	type PublishedPostRecord,
} from "./plugin.ts";
import { fields, HiddenField, LEGACY_ID_FIELD_ID } from "./admin.tsx";
import { guardPostDraftSlug, INVALID_POST_SLUG_CODE, type PostContentGetResult } from "./draft-slug-guard.ts";
import {
	POST_SLUG_ALLOWED_CHARS_MESSAGE,
	POST_SLUG_RE as SHARED_POST_SLUG_RE,
	formatDraftSlugError,
	hasLegacyId,
	validateDraftPostSlug,
} from "./slug-rule.ts";
import {
	POST_SLUG_ERROR_ATTR,
	POST_SLUG_ERROR_ID,
	POST_SLUG_INVALID_ATTR,
	attachPostSlugValidator,
	isPostsEditorLocation,
} from "./slug-validator.ts";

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

describe("gallery publish policy (content:beforePublish, GON-277)", () => {
	const publishGallery = (
		data: Record<string, unknown>,
		opts: { id?: unknown; slug?: unknown; topLevel?: Record<string, unknown> } = {},
	) =>
		checkGalleryForPublish({
			collection: "gallery",
			content: {
				id: opts.id ?? "01JGAL00000000000000000001",
				slug: opts.slug ?? "08-26-jinghong",
				...opts.topLevel,
				data,
			},
		});

	const VALID_IMG = "https://res.cloudinary.com/dmq8ipket/image/upload/f_auto,q_auto/growgen/legacy/2020/08/26/jinghong";

	it("allows gallery images with a non-empty image_url and a valid post or podcast doc path", () => {
		const validDocs = [
			"/2020/08/26/jinghong",
			"/2020/08/26/jinghong/",
			"/2017/11/25/its-not-a-particularly-worthwhile-qin-and-han-show",
			"/2026/01/01/Upper-Case-Slug",
			"/podcast/--e2iv0jd",
			"/podcast/AI-e2ou3pe/",
			"/podcast/%E4%B8%AD%E6%96%87",
		];
		for (const doc of validDocs) {
			expect(publishGallery({ title: "Photo", image_url: VALID_IMG, doc }), doc).toBeUndefined();
		}
		// Gallery is non-routable; its entry slug is never rejected.
		expect(
			publishGallery(
				{ title: "Photo", image_url: VALID_IMG, doc: "/2020/08/26/jinghong" },
				{ slug: "Upper/Case Slug" },
			),
		).toBeUndefined();
	});

	it("blocks when image_url is missing, empty, whitespace-only, or non-string", () => {
		for (const image_url of [undefined, null, "", "   ", "\t\n", 123, false]) {
			const data: Record<string, unknown> = { title: "Jinghong Sunset", doc: "/2020/08/26/jinghong" };
			if (image_url !== undefined) data.image_url = image_url;
			const r = publishGallery(data);
			expect(r && r.cancel, `image_url=${JSON.stringify(image_url)}`).toBe(true);
			expect(r && r.reason).toContain("Jinghong Sunset");
			expect(r && r.reason).toContain("Image URL");
		}
	});

	it("blocks when doc is missing, empty, whitespace-only, non-string, or invalid", () => {
		const invalidDocs: unknown[] = [
			undefined,
			null,
			"",
			"   ",
			42,
			"2020/08/26/jinghong",
			"/2020/08/26/",
			"/2020/08/26",
			"/2020/13/01/jinghong",
			"/2020/00/10/jinghong",
			"/2020/08/00/jinghong",
			"/2020/08/32/jinghong",
			"/2020/8/26/jinghong",
			"/2020/08/26/a/b",
			"/2020/08/26/has space",
			"/travel/2020/08/26/jinghong",
			"/podcast/",
			"/podcast",
			"/podcast/   ",
			"/podcast/%20",
			"/podcast/a/b",
			"https://growgen.xyz/2020/08/26/jinghong",
			" /2020/08/26/jinghong",
			"/2020/08/26/jinghong ",
			"/about/",
		];
		for (const doc of invalidDocs) {
			const data: Record<string, unknown> = { title: "Jinghong Sunset", image_url: VALID_IMG };
			if (doc !== undefined) data.doc = doc;
			const r = publishGallery(data);
			expect(r && r.cancel, `doc=${JSON.stringify(doc)}`).toBe(true);
			expect(r && r.reason).toContain("Jinghong Sunset");
			expect(r && r.reason).toContain("Doc path");
		}
	});

	it("reports both issues when image_url and doc are both missing or invalid", () => {
		const bothMissing = publishGallery({ title: "Empty Shot" });
		expect(bothMissing && bothMissing.cancel).toBe(true);
		expect(bothMissing && bothMissing.reason).toContain("Empty Shot");
		expect(bothMissing && bothMissing.reason).toContain("Image URL");
		expect(bothMissing && bothMissing.reason).toContain("Doc path");

		const missingImgBadDoc = publishGallery({ title: "Broken Shot", image_url: "  ", doc: "/not-a-doc" });
		expect(missingImgBadDoc && missingImgBadDoc.cancel).toBe(true);
		expect(missingImgBadDoc && missingImgBadDoc.reason).toContain("Broken Shot");
		expect(missingImgBadDoc && missingImgBadDoc.reason).toContain("Image URL");
		expect(missingImgBadDoc && missingImgBadDoc.reason).toContain("/not-a-doc");
	});

	it("reads fields from event.content.data first (matching EmDash 1.6.0 contentItemToRecord)", () => {
		// Explicit null in data must NOT be shadowed by stale top-level values.
		const clearedImg = publishGallery(
			{ title: "Cleared Img", image_url: null, doc: "/2020/08/26/jinghong" },
			{ topLevel: { image_url: VALID_IMG } },
		);
		expect(clearedImg && clearedImg.cancel).toBe(true);
		expect(clearedImg && clearedImg.reason).toContain("Image URL");

		const clearedDoc = publishGallery(
			{ title: "Cleared Doc", image_url: VALID_IMG, doc: "" },
			{ topLevel: { doc: "/2020/08/26/jinghong" } },
		);
		expect(clearedDoc && clearedDoc.cancel).toBe(true);
		expect(clearedDoc && clearedDoc.reason).toContain("Doc path");
	});

	it("falls back cleanly when title is missing/blank and keeps reason valid for EmDash inspectContentPolicyDecision", () => {
		const withIdOnly = checkGalleryForPublish({
			collection: "gallery",
			content: { id: "01JGALXYZ", data: { image_url: VALID_IMG, doc: "/bad" } },
		});
		expect(withIdOnly && withIdOnly.cancel).toBe(true);
		expect(withIdOnly && withIdOnly.reason).toContain("01JGALXYZ");

		const withNeither = checkGalleryForPublish({
			collection: "gallery",
			content: { data: { title: "   ", image_url: "", doc: "" } },
		});
		expect(withNeither && withNeither.cancel).toBe(true);
		expect(withNeither && withNeither.reason).toContain("This gallery image");

		const extremeTitle = `${"G".repeat(400)}\u0000\u0007\u007f${"H".repeat(200)}`;
		const extremeDoc = `${"/bad".repeat(100)}\u0001\u007f`;
		const r = publishGallery({ title: extremeTitle, image_url: "", doc: extremeDoc });
		expect(r && r.cancel).toBe(true);
		expect(Object.keys(r as Record<string, unknown>)).toEqual(["cancel", "reason"]);
		const reason = (r as { reason: string }).reason;
		expect(reason.trim().length).toBeGreaterThan(0);
		expect(Array.from(reason).length).toBeLessThanOrEqual(500);
		for (const ch of reason) {
			const code = ch.codePointAt(0)!;
			expect((code < 32 && code !== 9 && code !== 10 && code !== 13) || code === 127).toBe(false);
		}
	});

	it("runs gallery checks through the plugin content:beforePublish hook with realistic EmDash 1.6.0 payloads", async () => {
		const plugin = createPlugin() as unknown as { hooks: Record<string, { handler?: Function } | Function> };
		const hook = plugin.hooks["content:beforePublish"];
		const handler = (typeof hook === "function" ? hook : hook.handler) as (
			e: unknown,
			c: unknown,
		) => Promise<{ cancel?: boolean; reason?: string } | void> | { cancel?: boolean; reason?: string } | void;

		// Valid post-linked gallery entry -> allowed.
		expect(
			await handler(
				makeBeforePublishEvent({
					collection: "gallery",
					slug: "08-26-jinghong",
					data: { title: "Jinghong", image_url: VALID_IMG, doc: "/2020/08/26/jinghong" },
				}),
				{},
			),
		).toBeUndefined();

		// Valid podcast-linked gallery entry -> allowed.
		expect(
			await handler(
				makeBeforePublishEvent({
					collection: "gallery",
					slug: "podcast-cover",
					data: { title: "Episode Art", image_url: VALID_IMG, doc: "/podcast/--e2iv0jd" },
				}),
				{},
			),
		).toBeUndefined();

		// Missing image_url -> blocked.
		const noImg = await handler(
			makeBeforePublishEvent({
				collection: "gallery",
				slug: "new-photo",
				data: { title: "New Photo", image_url: null, doc: "/2026/12/03/new-post" },
			}),
			{},
		);
		expect(noImg && noImg.cancel).toBe(true);
		expect(noImg && noImg.reason).toContain("New Photo");
		expect(noImg && noImg.reason).toContain("Image URL");

		// Invalid doc -> blocked.
		const badDoc = await handler(
			makeBeforePublishEvent({
				collection: "gallery",
				slug: "new-photo",
				data: { title: "New Photo", image_url: VALID_IMG, doc: "/invalid/path" },
			}),
			{},
		);
		expect(badDoc && badDoc.cancel).toBe(true);
		expect(badDoc && badDoc.reason).toContain("New Photo");
		expect(badDoc && badDoc.reason).toContain("/invalid/path");

		// Podcasts remain unaffected by both post and gallery checks.
		expect(
			await handler(
				makeBeforePublishEvent({
					collection: "podcasts",
					slug: "Upper-Case",
					data: { title: "Episode 1" },
				}),
				{},
			),
		).toBeUndefined();
	});

	it("ignores non-gallery collections in checkGalleryForPublish and dispatches cleanly in checkContentForPublish", async () => {
		expect(checkGalleryForPublish({ collection: "posts", content: { data: {} } })).toBeUndefined();
		expect(checkGalleryForPublish({ collection: "podcasts", content: { data: {} } })).toBeUndefined();
		expect(
			await checkContentForPublish({
				collection: "posts",
				content: { id: "01P", slug: "Upper", data: { title: "Post", legacy_id: "2020/01/01/old" } },
			}),
		).toBeUndefined();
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

	it("is declared for the string, text, portableText, datetime and json fields it hides", () => {
		const descriptorTypes = postFields().fieldWidgets!.flatMap((w) => w.fieldTypes);
		expect(descriptorTypes).toEqual(expect.arrayContaining(["string", "text", "portableText", "datetime", "json"]));

		const plugin = createPlugin() as unknown as { admin?: { fieldWidgets?: { fieldTypes: string[] }[] } };
		const pluginTypes = plugin.admin?.fieldWidgets?.flatMap((w) => w.fieldTypes) ?? [];
		expect(pluginTypes).toEqual(descriptorTypes);
	});

	it("is registered in the admin config and its shared modules are copied in Dockerfile", () => {
		const config = readFileSync(new URL("../../astro.config.mjs", import.meta.url), "utf8");
		expect(config).toMatch(/postFields\(\)/);

		const dockerfile = readFileSync(new URL("../../Dockerfile", import.meta.url), "utf8");
		expect(dockerfile).toContain("COPY apps/web/src/lib/post-id.ts ./apps/web/src/lib/post-id.ts");
		expect(dockerfile).toContain("COPY apps/web/src/lib/gallery-doc.ts ./apps/web/src/lib/gallery-doc.ts");
	});

	it("returns null for non-legacy_id fields and renders zero visible markup for legacy_id (GON-276)", () => {
		expect(HiddenField({ id: "field-legacy_date", value: "2026-11-28" })).toBeNull();
		expect(HiddenField({ id: "field-content", value: [] })).toBeNull();
		expect(HiddenField({ id: "field-excerpt", value: "" })).toBeNull();

		const el = HiddenField({ id: LEGACY_ID_FIELD_ID, value: "2026/11/28/leetcode" });
		expect(el).not.toBeNull();
		expect(renderToStaticMarkup(el)).toBe("");
	});
});

/** Minimal DOM harness for testing `attachPostSlugValidator` in vitest's node environment without browser/jsdom deps. */
class FakeElement {
	readonly nodeType = 1;
	readonly tagName: string;
	readonly attrs = new Map<string, string>();
	readonly children: FakeElement[] = [];
	parentNode: FakeElement | null = null;
	className = "";
	textContent = "";
	id = "";
	value = "";
	validationMessage = "";
	reportValidityCalls = 0;
	private listeners = new Map<string, Array<{ fn: EventListener; capture: boolean }>>();

	constructor(tagName: string) {
		this.tagName = tagName.toUpperCase();
	}

	get previousElementSibling(): FakeElement | null {
		if (!this.parentNode) return null;
		const idx = this.parentNode.children.indexOf(this);
		return idx > 0 ? this.parentNode.children[idx - 1]! : null;
	}

	setAttribute(name: string, val: string): void {
		this.attrs.set(name, val);
		if (name === "id") this.id = val;
	}

	getAttribute(name: string): string | null {
		if (name === "id" && this.id) return this.id;
		return this.attrs.get(name) ?? null;
	}

	hasAttribute(name: string): boolean {
		return this.attrs.has(name) || (name === "id" && this.id !== "");
	}

	removeAttribute(name: string): void {
		this.attrs.delete(name);
		if (name === "id") this.id = "";
	}

	appendChild(child: FakeElement): FakeElement {
		child.remove();
		child.parentNode = this;
		this.children.push(child);
		return child;
	}

	insertAdjacentElement(position: "afterend", el: FakeElement): FakeElement | null {
		if (position !== "afterend" || !this.parentNode) return null;
		el.remove();
		const idx = this.parentNode.children.indexOf(this);
		if (idx < 0) return null;
		el.parentNode = this.parentNode;
		this.parentNode.children.splice(idx + 1, 0, el);
		return el;
	}

	remove(): void {
		if (!this.parentNode) return;
		const idx = this.parentNode.children.indexOf(this);
		if (idx >= 0) this.parentNode.children.splice(idx, 1);
		this.parentNode = null;
	}

	matches(selector: string): boolean {
		if (selector === "form") return this.tagName === "FORM";
		if (selector === 'input[data-settings-field="slug"]') {
			return this.tagName === "INPUT" && this.getAttribute("data-settings-field") === "slug";
		}
		if (selector === "[data-emdash-editor-canvas]") {
			return this.hasAttribute("data-emdash-editor-canvas");
		}
		if (selector === `[${POST_SLUG_ERROR_ATTR}="true"]`) {
			return this.getAttribute(POST_SLUG_ERROR_ATTR) === "true";
		}
		return false;
	}

	closest(selector: string): FakeElement | null {
		if (this.matches(selector)) return this;
		let cur = this.parentNode;
		while (cur) {
			if (cur.matches(selector)) return cur;
			cur = cur.parentNode;
		}
		return null;
	}

	querySelector(selector: string): FakeElement | null {
		for (const child of this.children) {
			if (child.matches(selector)) return child;
			const found = child.querySelector(selector);
			if (found) return found;
		}
		return null;
	}

	setCustomValidity(message: string): void {
		this.validationMessage = message;
	}

	checkValidity(): boolean {
		return this.validationMessage === "";
	}

	reportValidity(): boolean {
		this.reportValidityCalls += 1;
		return this.checkValidity();
	}

	addEventListener(type: string, fn: EventListener, capture = false): void {
		const list = this.listeners.get(type) ?? [];
		list.push({ fn, capture: Boolean(capture) });
		this.listeners.set(type, list);
	}

	removeEventListener(type: string, fn: EventListener, capture = false): void {
		const list = this.listeners.get(type);
		if (!list) return;
		this.listeners.set(
			type,
			list.filter((l) => !(l.fn === fn && l.capture === Boolean(capture))),
		);
	}

	dispatch(type: string, opts: { bubbles?: boolean } = {}): { defaultPrevented: boolean; propagationStopped: boolean } {
		const path: FakeElement[] = [this];
		let cur = this.parentNode;
		while (cur) {
			path.push(cur);
			cur = cur.parentNode;
		}
		let defaultPrevented = false;
		let propagationStopped = false;
		const event = {
			type,
			target: this,
			preventDefault() {
				defaultPrevented = true;
			},
			stopPropagation() {
				propagationStopped = true;
			},
			get defaultPrevented() {
				return defaultPrevented;
			},
		} as unknown as Event;

		// Capture phase (top-down)
		for (let i = path.length - 1; i >= 0; i--) {
			if (propagationStopped) break;
			const node = path[i]!;
			for (const l of Array.from(node.listeners.get(type) ?? [])) {
				if (l.capture) l.fn(event);
			}
		}
		// Bubble phase (bottom-up)
		const bubbleTargets = opts.bubbles === false ? [this] : path;
		for (const node of bubbleTargets) {
			if (propagationStopped) break;
			for (const l of Array.from(node.listeners.get(type) ?? [])) {
				if (!l.capture) l.fn(event);
			}
		}
		return { defaultPrevented, propagationStopped };
	}
}

function createEditorDomFixture(initialSlug = "") {
	const body = new FakeElement("body");
	const form = body.appendChild(new FakeElement("form"));
	const canvas = form.appendChild(new FakeElement("div"));
	canvas.setAttribute("data-emdash-editor-canvas", "");
	const titleInput = canvas.appendChild(new FakeElement("input"));
	titleInput.setAttribute("id", "field-title");

	const sidebar = form.appendChild(new FakeElement("aside"));
	const fieldRoot = sidebar.appendChild(new FakeElement("div"));
	const label = fieldRoot.appendChild(new FakeElement("label"));
	label.textContent = "Slug";
	const slugInput = fieldRoot.appendChild(new FakeElement("input"));
	slugInput.setAttribute("data-settings-field", "slug");
	slugInput.value = initialSlug;

	const doc = {
		body,
		createElement: (tag: string) => new FakeElement(tag),
		querySelector: (sel: string) => body.querySelector(sel),
	} as unknown as Document;

	const observers: Array<{ callback: MutationCallback; target: Node | null; disconnected: boolean }> = [];
	class FakeMutationObserver {
		private record: { callback: MutationCallback; target: Node | null; disconnected: boolean };
		constructor(callback: MutationCallback) {
			this.record = { callback, target: null, disconnected: false };
			observers.push(this.record);
		}
		observe(target: Node) {
			this.record.target = target;
			this.record.disconnected = false;
		}
		disconnect() {
			this.record.disconnected = true;
		}
		takeRecords(): MutationRecord[] {
			return [];
		}
	}

	const triggerMutation = (records: MutationRecord[] = [{ type: "childList", addedNodes: [], removedNodes: [] } as unknown as MutationRecord]) => {
		for (const obs of observers) {
			if (!obs.disconnected) obs.callback(records, {} as MutationObserver);
		}
	};

	return {
		doc,
		body,
		form,
		sidebar,
		fieldRoot,
		titleInput,
		slugInput,
		FakeMutationObserver: FakeMutationObserver as unknown as typeof MutationObserver,
		observers,
		triggerMutation,
	};
}

describe("draft post slug validation rules (GON-276)", () => {
	it("reuses POST_SLUG_RE directly from apps/web/src/lib/post-id.ts", () => {
		expect(SHARED_POST_SLUG_RE).toBe(POST_SLUG_RE);
		expect(POST_SLUG_ALLOWED_CHARS_MESSAGE).toContain("lowercase letters (a-z)");
		expect(POST_SLUG_ALLOWED_CHARS_MESSAGE).toContain("digits (0-9)");
		expect(POST_SLUG_ALLOWED_CHARS_MESSAGE).toContain("hyphens (-)");
	});

	it("validates draft slugs for non-legacy posts while allowing empty slugs on drafts", () => {
		expect(validateDraftPostSlug("", undefined)).toBeNull();
		expect(validateDraftPostSlug(null, undefined)).toBeNull();
		expect(validateDraftPostSlug(undefined, undefined)).toBeNull();

		for (const valid of ["a", "my-post", "2026-hello-1", "2017-09-20-run-with-the-wind-", "a--b"]) {
			expect(validateDraftPostSlug(valid, undefined), valid).toBeNull();
		}

		for (const invalid of [" ", "   ", "my post", "My-Post", "LeetCode-46-Permutations", "a/b", "/lead", "trail/", "-lead", "a_b", "a.b", "a@b", "ünï"]) {
			expect(validateDraftPostSlug(invalid, undefined), JSON.stringify(invalid)).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
		}
	});

	it("exempts imported posts with non-empty legacy_id and rejects absent/whitespace legacy_id (GON-271)", () => {
		expect(hasLegacyId("2026/11/28/leetcode")).toBe(true);
		expect(hasLegacyId(" 2026/11/28/leetcode ")).toBe(true);
		expect(validateDraftPostSlug("LeetCode-46-Permutations", "2026/11/28/leetcode")).toBeNull();
		expect(validateDraftPostSlug("a/b", " 2026/11/28/leetcode ")).toBeNull();

		for (const absent of [undefined, null, "", "   ", "\t\n", 123, true]) {
			expect(hasLegacyId(absent), JSON.stringify(absent)).toBe(false);
			expect(validateDraftPostSlug("LeetCode-46-Permutations", absent), JSON.stringify(absent)).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
		}
	});

	it("formats draft slug errors cleanly, stripping control chars and truncating long slugs", () => {
		const msg = formatDraftSlugError("Bad/Slug");
		expect(msg).toContain('"Bad/Slug"');
		expect(msg).toContain(POST_SLUG_ALLOWED_CHARS_MESSAGE);

		const noisy = formatDraftSlugError(`${"X".repeat(120)}\u0000\u007f`);
		expect(noisy).toContain("…");
		for (const ch of noisy) {
			const code = ch.codePointAt(0)!;
			expect(code < 0x20 || code === 0x7f).toBe(false);
		}
	});

	it("matches only the posts collection on EmDash content routes", () => {
		expect(isPostsEditorLocation("/_emdash/admin/content/posts/new")).toBe(true);
		expect(isPostsEditorLocation("/_emdash/admin/content/posts/01JABC")).toBe(true);
		expect(isPostsEditorLocation("/_emdash/admin/content/podcasts/01JABC")).toBe(false);
		expect(isPostsEditorLocation("/_emdash/admin/content/gallery/new")).toBe(false);
		expect(isPostsEditorLocation("/")).toBe(true);
	});
});

describe("inline post slug editor validator (GON-276)", () => {
	it("shows an inline error while typing invalid characters, sets custom validity, and clears once valid", () => {
		const dom = createEditorDomFixture("");
		dom.slugInput.setAttribute("aria-describedby", "existing-hint");
		const handle = attachPostSlugValidator({
			doc: dom.doc,
			root: dom.body as unknown as ParentNode,
			legacyId: undefined,
			MutationObserverCtor: dom.FakeMutationObserver,
		});

		// Empty slug on a brand-new draft shows no error.
		expect(dom.slugInput.validationMessage).toBe("");
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();

		// Type invalid characters (spaces, capitals, slashes, symbols, leading hyphen).
		for (const bad of ["My Post", "foo/bar", "bad_slug", "-leading", "   ", "Caps"]) {
			dom.slugInput.value = bad;
			dom.slugInput.dispatch("input");

			const errEl = dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`);
			expect(errEl, bad).not.toBeNull();
			expect(errEl?.id).toBe(POST_SLUG_ERROR_ID);
			expect(errEl?.getAttribute("role")).toBe("alert");
			expect(errEl?.textContent).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
			expect(dom.slugInput.validationMessage).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
			expect(dom.slugInput.getAttribute("aria-invalid")).toBe("true");
			expect(dom.slugInput.getAttribute(POST_SLUG_INVALID_ATTR)).toBe("true");
			expect(dom.slugInput.getAttribute("aria-describedby")).toBe(`existing-hint ${POST_SLUG_ERROR_ID}`);
		}

		// Form submit is blocked when slug is invalid.
		const blockedSubmit = dom.form.dispatch("submit");
		expect(blockedSubmit.defaultPrevented).toBe(true);
		expect(blockedSubmit.propagationStopped).toBe(true);
		expect(dom.slugInput.reportValidityCalls).toBe(1);

		// Fixing the slug clears error, validity, and restores original aria-describedby.
		dom.slugInput.value = "my-valid-post-2026";
		dom.slugInput.dispatch("input");

		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();
		expect(dom.slugInput.validationMessage).toBe("");
		expect(dom.slugInput.getAttribute("aria-invalid")).toBeNull();
		expect(dom.slugInput.getAttribute(POST_SLUG_INVALID_ATTR)).toBeNull();
		expect(dom.slugInput.getAttribute("aria-describedby")).toBe("existing-hint");

		const allowedSubmit = dom.form.dispatch("submit");
		expect(allowedSubmit.defaultPrevented).toBe(false);
		expect(allowedSubmit.propagationStopped).toBe(false);

		handle.destroy();
	});

	it("never flags or blocks an imported post with a non-empty legacy_id (GON-271)", () => {
		const dom = createEditorDomFixture("LeetCode-46-Permutations");
		const handle = attachPostSlugValidator({
			doc: dom.doc,
			root: dom.body as unknown as ParentNode,
			legacyId: "2026/11/28/leetcode",
			MutationObserverCtor: dom.FakeMutationObserver,
		});

		expect(dom.slugInput.validationMessage).toBe("");
		expect(dom.slugInput.getAttribute("aria-invalid")).toBeNull();
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();

		dom.slugInput.value = "Another/Legacy Slug";
		dom.slugInput.dispatch("input");
		expect(dom.slugInput.validationMessage).toBe("");
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();

		const submit = dom.form.dispatch("submit");
		expect(submit.defaultPrevented).toBe(false);

		// Switching to a non-legacy entry immediately validates the slug.
		handle.updateLegacyId("   ");
		expect(dom.slugInput.validationMessage).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).not.toBeNull();

		// Switching back to a legacy entry clears the error immediately.
		handle.updateLegacyId(" 2026/11/28/leetcode ");
		expect(dom.slugInput.validationMessage).toBe("");
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();

		handle.destroy();
	});

	it("re-validates on programmatic slug updates (title auto-slug) and sidebar remounts, and cleans up on destroy", async () => {
		const dom = createEditorDomFixture("");
		const handle = attachPostSlugValidator({
			doc: dom.doc,
			root: dom.body as unknown as ParentNode,
			legacyId: null,
			MutationObserverCtor: dom.FakeMutationObserver,
		});

		// Simulate title typing updating the controlled slug input programmatically.
		dom.titleInput.value = "Bad Title";
		dom.slugInput.value = "Bad Title";
		dom.titleInput.dispatch("input");
		await Promise.resolve();
		expect(dom.slugInput.validationMessage).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);

		// Simulate EmDash unmounting the slug input (e.g., image block sidebar opens) then remounting a fresh input.
		dom.slugInput.remove();
		dom.triggerMutation();
		const nextSlugInput = dom.fieldRoot.appendChild(new FakeElement("input"));
		nextSlugInput.setAttribute("data-settings-field", "slug");
		nextSlugInput.value = "Still/Invalid";
		dom.triggerMutation();

		expect(nextSlugInput.validationMessage).toBe(POST_SLUG_ALLOWED_CHARS_MESSAGE);
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).not.toBeNull();

		// Destroy removes error element, resets custom validity, and disconnects observer.
		handle.destroy();
		expect(nextSlugInput.validationMessage).toBe("");
		expect(nextSlugInput.getAttribute("aria-invalid")).toBeNull();
		expect(dom.fieldRoot.querySelector(`[${POST_SLUG_ERROR_ATTR}="true"]`)).toBeNull();
		expect(dom.observers.every((o) => o.disconnected)).toBe(true);
	});
});

describe("server-side draft post slug guard (GON-276)", () => {
	function makeWriteContext(
		urlStr: string,
		method: "POST" | "PUT" | "GET" | "DELETE",
		body?: unknown,
		opts: {
			authenticated?: boolean;
			existingItem?: { data?: Record<string, unknown>; legacy_id?: unknown } | null;
		} = {},
	) {
		const url = new URL(urlStr);
		const init: RequestInit = { method };
		if (body !== undefined) {
			init.headers = { "Content-Type": "application/json" };
			init.body = typeof body === "string" ? body : JSON.stringify(body);
		}
		const request = new Request(urlStr, init);
		const handleContentGet = vi.fn<
			(collection: string, id: string, locale?: string, options?: { includeDrafts?: boolean }) => Promise<PostContentGetResult>
		>(async () =>
			opts.existingItem
				? { success: true, data: { item: opts.existingItem } }
				: { success: false },
		);
		return {
			context: {
				url,
				request,
				cookies: { get: () => undefined, set: () => {} },
				redirect: (loc: string, status = 302) => new Response(null, { status, headers: { Location: loc } }),
				locals: {
					user: opts.authenticated === false ? undefined : { id: "user-1", role: 50 },
					emdash: { handleContentGet },
				},
			},
			handleContentGet,
		};
	}

	it("blocks POST /_emdash/api/content/posts with an invalid slug and names allowed characters", async () => {
		const { context } = makeWriteContext("http://localhost:4322/_emdash/api/content/posts", "POST", {
			slug: "My Bad/Slug",
			data: { title: "Draft" },
		});
		const res = await guardPostDraftSlug(context, "/_emdash/api/content/posts");
		expect(res?.status).toBe(400);
		const json = (await res!.json()) as { success: boolean; error: { code: string; message: string } };
		expect(json.success).toBe(false);
		expect(json.error.code).toBe(INVALID_POST_SLUG_CODE);
		expect(json.error.message).toContain("My Bad/Slug");
		expect(json.error.message).toContain(POST_SLUG_ALLOWED_CHARS_MESSAGE);
	});

	it("allows POST /_emdash/api/content/posts when slug is valid, empty/omitted, or post carries legacy_id", async () => {
		for (const body of [
			{ slug: "my-valid-post", data: { title: "Ok" } },
			{ slug: "", data: { title: "Auto slug" } },
			{ data: { title: "No slug" } },
			{ slug: "LeetCode-46-Permutations", data: { title: "Imported", legacy_id: "2026/11/28/leetcode" } },
		]) {
			const { context } = makeWriteContext("http://localhost:4322/_emdash/api/content/posts", "POST", body);
			expect(await guardPostDraftSlug(context, "/_emdash/api/content/posts"), JSON.stringify(body)).toBeNull();
		}
	});

	it("blocks PUT /_emdash/api/content/posts/:id for non-legacy drafts (including autosaves and explicit legacy_id clear)", async () => {
		// Non-legacy draft with data.legacy_id omitted -> looks up existing entry with case-preserved ULID.
		const partialNonLegacy = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts/01JPOSTMixedCaseID?locale=en",
			"PUT",
			{ slug: "Bad Slug!", data: { title: "Updated" }, skipRevision: true },
			{ existingItem: { data: { title: "Existing" } } },
		);
		const res1 = await guardPostDraftSlug(
			partialNonLegacy.context,
			"/_emdash/api/content/posts/01jpostmixedcaseid",
		);
		expect(res1?.status).toBe(400);
		expect(partialNonLegacy.handleContentGet).toHaveBeenCalledWith("posts", "01JPOSTMixedCaseID", "en", {
			includeDrafts: true,
		});

		// Explicit legacy_id clear -> blocked without needing DB lookup.
		const clearedLegacy = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts/01JPOST001",
			"PUT",
			{ slug: "Bad/Slug", data: { title: "Cleared", legacy_id: null } },
			{ existingItem: { data: { legacy_id: "2026/11/28/old" } } },
		);
		const res2 = await guardPostDraftSlug(clearedLegacy.context, "/_emdash/api/content/posts/01jpost001");
		expect(res2?.status).toBe(400);
		expect(clearedLegacy.handleContentGet).not.toHaveBeenCalled();
	});

	it("allows PUT /_emdash/api/content/posts/:id for imported posts with legacy_id in payload or stored entry (GON-271)", async () => {
		// Legacy id in payload -> allowed without DB lookup.
		const withPayloadLegacy = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts/01JPOST001",
			"PUT",
			{ slug: "LeetCode-46-Permutations", data: { title: "Imported", legacy_id: "2026/11/28/leetcode" } },
		);
		expect(await guardPostDraftSlug(withPayloadLegacy.context, "/_emdash/api/content/posts/01jpost001")).toBeNull();
		expect(withPayloadLegacy.handleContentGet).not.toHaveBeenCalled();

		// Partial PUT without data.legacy_id -> checks stored entry and allows because stored legacy_id is non-empty.
		const partialLegacy = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts/01JPOSTCaseId",
			"PUT",
			{ slug: "LeetCode-46-Permutations" },
			{ existingItem: { data: { legacy_id: " 2026/11/28/leetcode " } } },
		);
		expect(await guardPostDraftSlug(partialLegacy.context, "/_emdash/api/content/posts/01jpostcaseid")).toBeNull();
		expect(partialLegacy.handleContentGet).toHaveBeenCalledWith("posts", "01JPOSTCaseId", undefined, {
			includeDrafts: true,
		});
	});

	it("passes through unauthenticated requests, missing entries, other collections, sub-routes, and non-write methods", async () => {
		const unauthed = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts",
			"POST",
			{ slug: "Bad Slug", data: {} },
			{ authenticated: false },
		);
		expect(await guardPostDraftSlug(unauthed.context, "/_emdash/api/content/posts")).toBeNull();

		const missing = makeWriteContext(
			"http://localhost:4322/_emdash/api/content/posts/01JMISSING",
			"PUT",
			{ slug: "Bad Slug" },
			{ existingItem: null },
		);
		expect(await guardPostDraftSlug(missing.context, "/_emdash/api/content/posts/01jmissing")).toBeNull();

		const podcast = makeWriteContext("http://localhost:4322/_emdash/api/content/podcasts", "POST", {
			slug: "Upper-Case",
			data: {},
		});
		expect(await guardPostDraftSlug(podcast.context, "/_emdash/api/content/podcasts")).toBeNull();

		const publishRoute = makeWriteContext("http://localhost:4322/_emdash/api/content/posts/01J/publish", "POST", {
			slug: "Upper-Case",
		});
		expect(await guardPostDraftSlug(publishRoute.context, "/_emdash/api/content/posts/01j/publish")).toBeNull();

		const getReq = makeWriteContext("http://localhost:4322/_emdash/api/content/posts/01J", "GET");
		expect(await guardPostDraftSlug(getReq.context, "/_emdash/api/content/posts/01j")).toBeNull();
	});

	it("integrates with createAdminMiddleware, setting X-Robots-Tag and catching normalized path variants", async () => {
		const mw = createAdminMiddleware({ getEnv: () => ({ SITE_ENV: "production" }), isDev: false });
		const next = vi.fn(async () => new Response("saved", { status: 201 }));

		const { context: bad } = makeWriteContext("http://localhost:4322/_EMDASH//api/content/POSTS/", "POST", {
			slug: "Invalid Slug",
			data: { title: "New" },
		});
		const blocked = await mw(bad as never, next);
		expect(blocked?.status).toBe(400);
		expect(blocked?.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
		expect(next).not.toHaveBeenCalled();

		const { context: good } = makeWriteContext("http://localhost:4322/_emdash/api/content/posts", "POST", {
			slug: "valid-slug",
			data: { title: "New" },
		});
		const passed = await mw(good as never, next);
		expect(passed?.status).toBe(201);
		expect(next).toHaveBeenCalledTimes(1);
		// Ensure request body stream was cloned, not consumed, so downstream EmDash route can read it.
		expect(await good.request.json()).toEqual({ slug: "valid-slug", data: { title: "New" } });
	});
});
