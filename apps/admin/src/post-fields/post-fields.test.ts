import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import {
	createPlugin,
	checkContentForPublish,
	checkGalleryForPublish,
	checkPostSlugForPublish,
	HIDDEN_WIDGET_ID,
	postFields,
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

	it("registers the hook with the capability it needs", () => {
		const plugin = createPlugin() as unknown as { capabilities: string[]; hooks: Record<string, unknown> };
		expect(plugin.capabilities).toContain("hooks.content-policy:register");
		expect(Object.keys(plugin.hooks)).toContain("content:beforePublish");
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

	it("ignores non-gallery collections in checkGalleryForPublish and dispatches cleanly in checkContentForPublish", () => {
		expect(checkGalleryForPublish({ collection: "posts", content: { data: {} } })).toBeUndefined();
		expect(checkGalleryForPublish({ collection: "podcasts", content: { data: {} } })).toBeUndefined();
		expect(
			checkContentForPublish({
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
});
