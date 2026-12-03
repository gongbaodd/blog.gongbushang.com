import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { createPlugin, checkPostSlugForPublish, HIDDEN_WIDGET_ID, postFields } from "./plugin.ts";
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
