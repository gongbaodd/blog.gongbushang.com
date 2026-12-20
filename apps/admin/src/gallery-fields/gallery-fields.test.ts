import { readFileSync } from "node:fs";
import { ContentSaveRejectedError } from "emdash";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { createAdminMiddleware } from "../middleware.ts";
import { fields } from "./admin.tsx";
import { DocPickerOptionItem, DocPickerWidget } from "./DocPicker.tsx";
import {
	collectPublishedDocs,
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	filterDocOptions,
	formatTallinnYmd,
	GALLERY_FIELDS_PLUGIN_ID,
	getOptionOccupiedMonthDay,
	matchExistingDoc,
	nextActiveIndex,
	normalizeGalleryDocForCompare,
	parseDocsResponse,
	parseDocsResponseItems,
	projectPodcastDoc,
	projectPostDoc,
	resolveDocPickerState,
	type DocContentItem,
	type DocContentReader,
	type GalleryDocOption,
} from "./docs.ts";
import {
	checkGalleryMonthDayForPublish,
	checkGalleryMonthDayForSave,
	createPlugin,
	galleryFields,
	handleDocsRoute,
} from "./plugin.ts";
import { GALLERY_RESTORE_REJECTED_CODE, guardGalleryRestore } from "./restore-guard.ts";

function makePagedReader(
	collections: Record<string, DocContentItem[][]>,
	byId: Record<string, Record<string, DocContentItem>> = {},
): {
	reader: DocContentReader;
	calls: Array<{ collection: string; options: unknown }>;
	getCalls: Array<{ collection: string; id: string }>;
} {
	const calls: Array<{ collection: string; options: unknown }> = [];
	const getCalls: Array<{ collection: string; id: string }> = [];
	const reader: DocContentReader = {
		async get(collection, id) {
			getCalls.push({ collection, id });
			return byId[collection]?.[id] ?? null;
		},
		async list(collection, options) {
			calls.push({ collection, options });
			const pages = collections[collection] ?? [];
			const pageIndex = options?.cursor ? Number(options.cursor) : 0;
			const items = pages[pageIndex] ?? [];
			const nextIndex = pageIndex + 1;
			const hasMore = nextIndex < pages.length;
			return {
				items,
				hasMore,
				...(hasMore ? { cursor: String(nextIndex) } : {}),
			};
		},
	};
	return { reader, calls, getCalls };
}

describe("gallery-fields docs projection", () => {
	it("projects an imported post using legacy_id with leading slash and no trailing slash", () => {
		const option = projectPostDoc({
			id: "ulid-post-1",
			slug: "2020-08-26-Jinghong",
			status: "published",
			publishedAt: "2020-08-26T12:00:00.000Z",
			data: {
				legacy_id: "2020/08/26/jinghong",
				legacy_date: "2020-08-26",
				title: "Jinghong Nights",
				body_md: "Huge markdown body that must be stripped",
			},
		});

		expect(option).toEqual({
			kind: "post",
			doc: "/2020/08/26/jinghong",
			title: "Jinghong Nights",
			slug: "2020-08-26-Jinghong",
			date: "2020-08-26",
		});
		expect(option?.doc.endsWith("/")).toBe(false);
		expect("body_md" in (option ?? {})).toBe(false);
	});

	it("projects an admin-created post in Europe/Tallinn (UTC+3 summer & UTC+2 winter rollover) without trailing slash", () => {
		const summer = projectPostDoc({
			id: "ulid-summer",
			slug: "midnight-summer",
			status: "published",
			// 22:30 UTC on Aug 26 is 01:30 on Aug 27 in Europe/Tallinn (UTC+3).
			publishedAt: "2026-08-26T22:30:00.000Z",
			data: { title: "Summer Midnight" },
		});
		expect(summer).toEqual({
			kind: "post",
			doc: "/2026/08/27/midnight-summer",
			title: "Summer Midnight",
			slug: "midnight-summer",
			date: "2026-08-27",
		});

		const winter = projectPostDoc({
			id: "ulid-winter",
			slug: "winter-sql",
			status: "published",
			// SQL UTC timestamp: 22:15 UTC on Nov 28 is 00:15 on Nov 29 in Europe/Tallinn (UTC+2).
			published_at: "2026-11-28 22:15:00",
			data: { title: "Winter SQL" },
		});
		expect(winter).toEqual({
			kind: "post",
			doc: "/2026/11/29/winter-sql",
			title: "Winter SQL",
			slug: "winter-sql",
			date: "2026-11-29",
		});
	});

	it("skips unpublished, unpublishable, or invalid-slug posts safely", () => {
		expect(
			projectPostDoc({
				id: "draft-1",
				slug: "draft-post",
				status: "draft",
				publishedAt: "2026-11-28T12:00:00Z",
				data: { title: "Draft" },
			}),
		).toBeUndefined();

		expect(
			projectPostDoc({
				id: "no-date",
				slug: "no-date",
				status: "published",
				publishedAt: null,
				data: { title: "No Date" },
			}),
		).toBeUndefined();

		expect(
			projectPostDoc({
				id: "bad-slug",
				slug: "Bad/Slug",
				status: "published",
				publishedAt: "2026-11-28T12:00:00Z",
				data: { title: "Bad Slug" },
			}),
		).toBeUndefined();
	});

	it("projects podcasts with coalesce(legacy_id, slug, id) and Tallinn date from pub_date ?? created_at", () => {
		const imported = projectPodcastDoc({
			id: "ulid-pod-1",
			slug: "ep-slug",
			status: "published",
			createdAt: "2026-01-01T00:00:00Z",
			data: {
				legacy_id: "--e2iv0jd",
				title: "Episode 1",
				// 22:30 GMT on Oct 26 (winter UTC+2 in Tallinn) -> Oct 27
				pub_date: "Mon, 26 Oct 2020 22:30:00 GMT",
				description: "Long description",
				summary: "Long summary",
			},
		});
		expect(imported).toEqual({
			kind: "podcast",
			doc: "/podcast/--e2iv0jd",
			title: "Episode 1",
			slug: "ep-slug",
			date: "2020-10-27",
		});

		const slugFallback = projectPodcastDoc({
			id: "ulid-pod-2",
			slug: "new-episode",
			status: "published",
			createdAt: "2026-11-30T10:00:00Z",
			data: { title: "New Episode" },
		});
		expect(slugFallback).toEqual({
			kind: "podcast",
			doc: "/podcast/new-episode",
			title: "New Episode",
			slug: "new-episode",
			date: "2026-11-30",
		});

		const idFallbackEncoded = projectPodcastDoc({
			id: "ep 42",
			slug: null,
			status: "published",
			created_at: "2026-12-01 08:00:00",
			data: {},
		});
		expect(idFallbackEncoded).toEqual({
			kind: "podcast",
			doc: "/podcast/ep%2042",
			title: "ep 42",
			slug: "ep 42",
			date: "2026-12-01",
		});

		expect(
			projectPodcastDoc({
				id: "draft-pod",
				slug: "draft-pod",
				status: "draft",
				data: { title: "Draft Pod" },
			}),
		).toBeUndefined();
	});

	it("formats Tallinn dates across ISO, SQL, RFC 2822, and invalid inputs", () => {
		expect(formatTallinnYmd("2020-08-26")).toBe("2020-08-26");
		expect(formatTallinnYmd("2020-08-26T21:30:00Z")).toBe("2020-08-27");
		expect(formatTallinnYmd("not-a-date")).toBe("");
		expect(formatTallinnYmd(null)).toBe("");
	});
});

describe("collectPublishedDocs pagination and sorting", () => {
	it("paginates published posts and podcasts, strips unpublished rows, and sorts by date desc then title", async () => {
		const { reader, calls } = makePagedReader({
			posts: [
				[
					{
						id: "p1",
						slug: "older-post",
						status: "published",
						publishedAt: "2020-08-26T12:00:00Z",
						data: { legacy_id: "2020/08/26/jinghong", legacy_date: "2020-08-26", title: "Jinghong" },
					},
					{
						id: "p-draft",
						slug: "draft-only",
						status: "draft",
						publishedAt: "2026-12-02T12:00:00Z",
						data: { title: "Should Not Appear" },
					},
				],
				[
					{
						id: "p2",
						slug: "alpha-day",
						status: "published",
						publishedAt: "2026-11-30T12:00:00Z",
						data: { title: "Alpha Post" },
					},
				],
			],
			podcasts: [
				[
					{
						id: "pod1",
						slug: "zeta-ep",
						status: "published",
						createdAt: "2026-11-30T09:00:00Z",
						data: { legacy_id: "--e2iv0jd", title: "Zeta Episode", pub_date: "2026-11-30T10:00:00Z" },
					},
				],
			],
		});

		const docs = await collectPublishedDocs(reader);

		expect(calls).toEqual([
			{ collection: "posts", options: { limit: 100, where: { status: "published" } } },
			{ collection: "podcasts", options: { limit: 100, where: { status: "published" } } },
			{ collection: "posts", options: { limit: 100, where: { status: "published" }, cursor: "1" } },
		]);

		expect(docs).toEqual([
			{ kind: "post", doc: "/2026/11/30/alpha-day", title: "Alpha Post", slug: "alpha-day", date: "2026-11-30" },
			{ kind: "podcast", doc: "/podcast/--e2iv0jd", title: "Zeta Episode", slug: "zeta-ep", date: "2026-11-30" },
			{ kind: "post", doc: "/2020/08/26/jinghong", title: "Jinghong", slug: "older-post", date: "2020-08-26" },
		]);
	});

	it("breaks cleanly if a backend repeats a cursor", async () => {
		let count = 0;
		const loopingReader: DocContentReader = {
			async list(collection) {
				if (collection !== "posts") return { items: [], hasMore: false };
				count += 1;
				return {
					items: [
						{
							id: `p-${count}`,
							slug: "repeat-safe",
							status: "published",
							publishedAt: "2026-11-30T12:00:00Z",
							data: { title: "Repeat Safe" },
						},
					],
					hasMore: true,
					cursor: "stuck-cursor",
				};
			},
		};

		const docs = await collectPublishedDocs(loopingReader);
		expect(count).toBe(2);
		expect(docs).toHaveLength(1);
		expect(docs[0]?.doc).toBe("/2026/11/30/repeat-safe");
	});
});

describe("matchExistingDoc, filterDocOptions, and picker state helpers", () => {
	const sampleItems: GalleryDocOption[] = [
		{ kind: "post", doc: "/2026/11/30/tallinn-winter", title: "Winter in Tallinn", slug: "tallinn-winter", date: "2026-11-30" },
		{ kind: "podcast", doc: "/podcast/--e2iv0jd", title: "Tea Talk Episode", slug: "tea-talk", date: "2025-05-14" },
		{ kind: "podcast", doc: "/podcast/ep%20special", title: "Special Space Episode", slug: "ep-special", date: "2024-03-01" },
		{ kind: "post", doc: "/2020/08/26/jinghong", title: "Jinghong Journey", slug: "2020-08-26-jinghong", date: "2020-08-26" },
	];

	it("matches posts strictly (no trailing slash) and podcasts with decoded/single-trailing-slash normalization", () => {
		expect(matchExistingDoc(sampleItems, "/2020/08/26/jinghong")?.title).toBe("Jinghong Journey");
		// Trailing slash on a post breaks `listing.ts` galleryPost (`best.doc.slice(1)`), so it must NOT match.
		expect(matchExistingDoc(sampleItems, "/2020/08/26/jinghong/")).toBeUndefined();
		// Retired category URL must NOT match.
		expect(matchExistingDoc(sampleItems, "/life/2020/08/26/jinghong")).toBeUndefined();

		expect(matchExistingDoc(sampleItems, "/podcast/--e2iv0jd")?.title).toBe("Tea Talk Episode");
		expect(matchExistingDoc(sampleItems, "/podcast/--e2iv0jd/")?.title).toBe("Tea Talk Episode");
		expect(matchExistingDoc(sampleItems, "/podcast/ep%20special")?.title).toBe("Special Space Episode");
		expect(matchExistingDoc(sampleItems, "/podcast/ep special")?.title).toBe("Special Space Episode");
		expect(matchExistingDoc(sampleItems, "/podcast/ep%20special/")?.title).toBe("Special Space Episode");
		expect(matchExistingDoc(sampleItems, "/podcast/missing")).toBeUndefined();
		expect(matchExistingDoc(sampleItems, "")).toBeUndefined();
		expect(matchExistingDoc(sampleItems, null)).toBeUndefined();
	});

	it("filters case-insensitively by title, slug, doc path, and multi-token queries with limit", () => {
		expect(filterDocOptions(sampleItems, "", 2)).toEqual({
			options: sampleItems.slice(0, 2),
			totalMatches: 4,
		});

		expect(filterDocOptions(sampleItems, "JINGHONG").options.map((o) => o.doc)).toEqual(["/2020/08/26/jinghong"]);
		expect(filterDocOptions(sampleItems, "tea-talk").options.map((o) => o.doc)).toEqual(["/podcast/--e2iv0jd"]);
		expect(filterDocOptions(sampleItems, "--e2iv0jd").options.map((o) => o.doc)).toEqual(["/podcast/--e2iv0jd"]);
		expect(filterDocOptions(sampleItems, "2026 tallinn").options.map((o) => o.doc)).toEqual(["/2026/11/30/tallinn-winter"]);
		expect(filterDocOptions(sampleItems, "no-such-thing")).toEqual({ options: [], totalMatches: 0 });
	});

	it("resolves all picker states while preserving unmatched/loading/error raw values", () => {
		expect(
			resolveDocPickerState({ value: "/2020/08/26/jinghong", loading: true, error: null, items: [] }),
		).toEqual({ status: "loading", rawValue: "/2020/08/26/jinghong", matched: undefined });

		expect(
			resolveDocPickerState({ value: "/2020/08/26/jinghong", loading: false, error: "Network error", items: [] }),
		).toEqual({ status: "error", rawValue: "/2020/08/26/jinghong", matched: undefined });

		expect(
			resolveDocPickerState({ value: "", loading: false, error: null, items: sampleItems }),
		).toEqual({ status: "empty", rawValue: "", matched: undefined });

		expect(
			resolveDocPickerState({ value: "/2020/08/26/jinghong", loading: false, error: null, items: sampleItems }),
		).toEqual({ status: "matched", rawValue: "/2020/08/26/jinghong", matched: sampleItems[3] });

		expect(
			resolveDocPickerState({ value: "/2020/08/26/jinghong/", loading: false, error: null, items: sampleItems }),
		).toEqual({ status: "unmatched", rawValue: "/2020/08/26/jinghong/", matched: undefined });

		expect(
			resolveDocPickerState({ value: "/life/2020/08/26/jinghong", loading: false, error: null, items: sampleItems }),
		).toEqual({ status: "unmatched", rawValue: "/life/2020/08/26/jinghong", matched: undefined });
	});

	it("computes keyboard navigation active indices cleanly", () => {
		expect(nextActiveIndex(-1, "ArrowDown", 3)).toBe(0);
		expect(nextActiveIndex(0, "ArrowDown", 3)).toBe(1);
		expect(nextActiveIndex(2, "ArrowDown", 3)).toBe(0);
		expect(nextActiveIndex(0, "ArrowUp", 3)).toBe(2);
		expect(nextActiveIndex(2, "ArrowUp", 3)).toBe(1);
		expect(nextActiveIndex(1, "Home", 3)).toBe(0);
		expect(nextActiveIndex(0, "End", 3)).toBe(2);
		expect(nextActiveIndex(0, "ArrowDown", 0)).toBe(-1);
	});

	it("sanitizes API response payloads defensively", () => {
		expect(
			parseDocsResponseItems({
				items: [
					{ kind: "post", doc: "/2020/08/26/jinghong", title: "Jinghong", slug: "jinghong", date: "2020-08-26" },
					{ kind: "unknown", doc: "/bad" },
					{ kind: "podcast", doc: "" },
					null,
				],
			}),
		).toEqual([
			{ kind: "post", doc: "/2020/08/26/jinghong", title: "Jinghong", slug: "jinghong", date: "2020-08-26" },
		]);
		expect(parseDocsResponseItems(null)).toEqual([]);
	});
});

describe("gallery-fields plugin, config, and admin widget wiring", () => {
	it("registers capabilities, private GET docs route with content:read, and string field widget", async () => {
		expect(GALLERY_FIELDS_PLUGIN_ID).toBe("gallery-fields");
		expect(DOC_PICKER_WIDGET_NAME).toBe("docPicker");
		expect(DOC_PICKER_WIDGET_ID).toBe("gallery-fields:docPicker");
		expect(DOCS_ROUTE_KEY).toBe("docs");
		expect(DOCS_API_PATH).toBe("/_emdash/api/plugins/gallery-fields/docs");

		const plugin = createPlugin();
		expect(plugin.id).toBe("gallery-fields");
		expect(plugin.capabilities).toEqual(["content:read", "content:write", "hooks.content-policy:register"]);
		expect(plugin.admin.fieldWidgets).toEqual([
			{ name: "docPicker", label: "Gallery doc picker", fieldTypes: ["string"] },
		]);
		expect(Object.keys(plugin.hooks)).toContain("content:beforeSave");
		expect(Object.keys(plugin.hooks)).toContain("content:beforePublish");

		const docsRoute = plugin.routes.docs;
		expect(docsRoute).toBeDefined();
		expect(docsRoute?.public).not.toBe(true);
		expect(docsRoute?.permission).toBe("content:read");
		expect(docsRoute?.methods).toEqual(["GET"]);

		const { reader } = makePagedReader({
			posts: [
				[
					{
						id: "p1",
						slug: "hello",
						status: "published",
						publishedAt: "2026-12-01T12:00:00Z",
						data: { title: "Hello World" },
					},
				],
			],
			podcasts: [
				[
					{
						id: "e1",
						slug: "ep-1",
						status: "published",
						createdAt: "2026-12-02T12:00:00Z",
						data: { legacy_id: "--ep1", title: "Pod 1", pub_date: "2026-12-02T12:00:00Z" },
					},
				],
			],
		});

		const result = await docsRoute!.handler({ content: reader } as never);
		expect(result).toEqual({
			items: [
				{ kind: "podcast", doc: "/podcast/--ep1", title: "Pod 1", slug: "ep-1", date: "2026-12-02" },
				{ kind: "post", doc: "/2026/12/01/hello", title: "Hello World", slug: "hello", date: "2026-12-01" },
			],
		});

		await expect(handleDocsRoute({})).rejects.toThrow(/unavailable/i);
	});

	it("returns a native PluginDescriptor and is registered in apps/admin/astro.config.mjs and Dockerfile", () => {
		const descriptor = galleryFields();
		expect(descriptor.id).toBe("gallery-fields");
		expect(descriptor.format).toBe("native");
		expect(descriptor.entrypoint).toMatch(/gallery-fields\/plugin\.ts$/);
		expect(descriptor.adminEntry).toMatch(/gallery-fields\/admin\.tsx$/);
		expect(descriptor.fieldWidgets).toEqual([
			{ name: "docPicker", label: "Gallery doc picker", fieldTypes: ["string"] },
		]);

		const astroConfig = readFileSync(new URL("../../astro.config.mjs", import.meta.url), "utf8");
		expect(astroConfig).toMatch(/galleryFields\(\)/);

		const dockerfile = readFileSync(new URL("../../Dockerfile", import.meta.url), "utf8");
		expect(dockerfile).toContain("COPY apps/web/src/lib/post-id.ts ./apps/web/src/lib/post-id.ts");
	});

	it("exports fields.docPicker and renders accessible combobox markup preserving existing value without calling onChange", () => {
		expect(fields.docPicker).toBe(DocPickerWidget);

		const onChange = vi.fn();
		const html = renderToStaticMarkup(
			createElement(DocPickerWidget, {
				id: "field-doc",
				label: "Doc path",
				value: "/2020/08/26/jinghong",
				onChange,
				required: true,
			}),
		);

		expect(onChange).not.toHaveBeenCalled();
		expect(html).toContain('for="field-doc"');
		expect(html).toContain("Doc path");
		expect(html).toContain('role="combobox"');
		expect(html).toContain('aria-controls="field-doc-listbox"');
		expect(html).toContain('aria-expanded="false"');
		expect(html).toContain("/2020/08/26/jinghong");
		expect(html).toContain("Loading posts");
	});
});

describe("one-image-per-month-day admin limit (GON-512)", () => {
	it("rejects creating a gallery entry with an image on an occupied MM-DD across any year", async () => {
		const { reader, calls } = makePagedReader({
			gallery: [
				[
					{
						id: "gal-existing",
						slug: "08-26-jinghong",
						status: "published",
						data: {
							title: "Jinghong 2020",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/jinghong.jpg",
							doc: "/2020/08/26/jinghong",
						},
					},
				],
			],
		});

		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Later Year Aug 26",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/aug26-2026.jpg",
						doc: "/2026/08/26/new-post",
					},
				},
				{ content: reader },
			),
		).rejects.toBeInstanceOf(ContentSaveRejectedError);

		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Later Year Aug 26",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/aug26-2026.jpg",
						doc: "/2026/08/26/new-post",
					},
				},
				{ content: reader },
			),
		).rejects.toThrow(/08-26.*Jinghong 2020/i);

		// Post-only gallery scan should not fetch podcasts when neither candidate nor active items use `/podcast/`.
		expect(calls.some((c) => c.collection === "podcasts")).toBe(false);
		// Must query without `status` filter so both draft and published active gallery items are checked.
		expect(calls[0]).toEqual({ collection: "gallery", options: { limit: 100 } });
	});

	it("detects post-vs-podcast and podcast-vs-post collisions in Europe/Tallinn across pages and drafts", async () => {
		const { reader } = makePagedReader({
			gallery: [
				[
					{
						id: "gal-empty",
						status: "draft",
						data: {
							title: "Empty image draft",
							image_url: "   ",
							doc: "/2026/10/29/empty-image",
						},
					},
				],
				[
					{
						id: "gal-pod-draft",
						status: "draft",
						data: {
							title: "Helsinki Draft",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/helsinki.jpg",
							doc: "/podcast/ep-e3rbr0g/",
						},
					},
				],
			],
			podcasts: [
				[
					{
						id: "pod-1",
						slug: "ep-e3rbr0g",
						status: "published",
						createdAt: "2026-10-28T10:00:00Z",
						data: {
							legacy_id: "ep-e3rbr0g",
							title: "Helsinki Episode",
							// 2026-10-28 22:30 UTC is 2026-10-29 00:30 EET in Europe/Tallinn (10-29).
							pub_date: "2026-10-28T22:30:00.000Z",
						},
					},
				],
			],
		});

		// Post on 10-29 collides with draft gallery entry linked to podcast ep-e3rbr0g (Tallinn 10-29).
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Oct 29 Post Photo",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/oct29.jpg",
						doc: "/2024/10/29/some-post",
					},
				},
				{ content: reader },
			),
		).rejects.toThrow(/10-29.*Helsinki Draft/);

		// Podcast on 10-29 also collides.
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Duplicate Podcast Photo",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/pod2.jpg",
						doc: "/podcast/ep-e3rbr0g",
					},
				},
				{ content: reader },
			),
		).rejects.toThrow(/10-29/);
	});

	it("handles partial PUT updates via ctx.content.get and allows self-updates, empty image_url, or draft empty doc", async () => {
		const { reader, getCalls } = makePagedReader(
			{
				gallery: [
					[
						{
							id: "gal-self",
							status: "published",
							data: {
								title: "Self 08-26",
								image_url: "https://res.cloudinary.com/demo/image/upload/v1/self.jpg",
								doc: "/2020/08/26/self-post",
							},
						},
						{
							id: "gal-other",
							status: "published",
							data: {
								title: "Other 09-14",
								image_url: "https://res.cloudinary.com/demo/image/upload/v1/other.jpg",
								doc: "/2021/09/14/other-post",
							},
						},
					],
				],
			},
			{
				gallery: {
					"gal-self": {
						id: "gal-self",
						status: "published",
						data: {
							title: "Self 08-26",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/self.jpg",
							doc: "/2020/08/26/self-post",
						},
					},
				},
			},
		);

		// Partial PUT changing doc onto occupied 09-14 while omitting image_url -> reads image_url from ctx.content.get and rejects!
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: false,
					id: "gal-self",
					content: {
						doc: "/2025/09/14/conflict",
					},
				},
				{ content: reader },
			),
		).rejects.toThrow(/09-14.*Other 09-14/);
		expect(getCalls).toEqual([{ collection: "gallery", id: "gal-self" }]);

		// Partial PUT updating image_url onto own 08-26 while omitting doc -> self-update allowed!
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: false,
					id: "gal-self",
					content: {
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/updated.jpg",
					},
				},
				{ content: reader },
			),
		).resolves.toBeUndefined();

		// Partial PUT explicitly clearing image_url to null while moving doc onto 09-14 -> allowed!
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: false,
					id: "gal-self",
					content: {
						image_url: null,
						doc: "/2025/09/14/allowed-without-image",
					},
				},
				{ content: reader },
			),
		).resolves.toBeUndefined();

		// New draft with empty/unresolvable doc or empty image_url -> allowed!
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Draft without doc",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/draft.jpg",
						doc: "",
					},
				},
				{ content: reader },
			),
		).resolves.toBeUndefined();

		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "No image",
						image_url: "   ",
						doc: "/2025/09/14/no-image",
					},
				},
				{ content: reader },
			),
		).resolves.toBeUndefined();

		// Non-gallery collection is untouched.
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "posts",
					isNew: true,
					content: { title: "Post", image_url: "x", doc: "/2025/09/14/no-image" },
				},
				{ content: reader },
			),
		).resolves.toBeUndefined();
	});

	it("rejects colliding gallery publish via content:beforePublish with valid EmDash policy reason", async () => {
		const { reader } = makePagedReader({
			gallery: [
				[
					{
						id: "gal-existing",
						status: "published",
						data: {
							title: "Existing\nControl\u0007Char",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/existing.jpg",
							doc: "/2020/02/29/leap-day",
						},
					},
				],
			],
		});

		const plugin = createPlugin();
		const beforePublishHook = plugin.hooks["content:beforePublish"];
		const beforePublish =
			typeof beforePublishHook === "function" ? beforePublishHook : beforePublishHook!.handler;
		const decision = await beforePublish(
			{
				collection: "gallery",
				content: {
					id: "gal-new",
					data: {
						title: `${"A".repeat(480)}\n\t`,
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/leap.jpg",
						doc: "/2024/02/29/another-leap",
					},
				},
				origin: { source: "admin", userId: "u1" },
			} as never,
			{ content: reader } as never,
		);

		const beforeSaveHook = plugin.hooks["content:beforeSave"];
		const beforeSave = typeof beforeSaveHook === "function" ? beforeSaveHook : beforeSaveHook!.handler;
		await expect(
			beforeSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Leap Save",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/leap.jpg",
						doc: "/2024/02/29/another-leap",
					},
				} as never,
				{ content: reader } as never,
			),
		).rejects.toBeInstanceOf(ContentSaveRejectedError);

		expect(decision).toMatchObject({ cancel: true });
		if (decision && "reason" in decision) {
			expect(Array.from(decision.reason).length).toBeLessThanOrEqual(500);
			const hasControlChar = Array.from(decision.reason).some((ch) => {
				const code = ch.codePointAt(0)!;
				return code < 0x20 || code === 0x7f;
			});
			expect(hasControlChar).toBe(false);
			expect(decision.reason).toContain("02-29");
		}

		// Self-publish is allowed.
		const selfDecision = await checkGalleryMonthDayForPublish(
			{
				collection: "gallery",
				content: {
					id: "gal-existing",
					data: {
						title: "Existing",
						image_url: "https://res.cloudinary.com/demo/image/upload/v1/existing.jpg",
						doc: "/2020/02/29/leap-day",
					},
				},
			},
			{ content: reader },
		);
		expect(selfDecision).toBeUndefined();
	});

	it("returns occupiedMonthDays from handleDocsRoute and renders non-blocking Occupied MM-DD badges in DocPicker", async () => {
		const { reader } = makePagedReader({
			posts: [
				[
					{
						id: "p1",
						slug: "aug-26-a",
						status: "published",
						publishedAt: "2020-08-26T12:00:00Z",
						data: { title: "Aug 26 Post A" },
					},
					{
						id: "p2",
						slug: "aug-26-b",
						status: "published",
						publishedAt: "2024-08-26T12:00:00Z",
						data: { title: "Aug 26 Post B" },
					},
					{
						id: "p3",
						slug: "sep-01",
						status: "published",
						publishedAt: "2024-09-01T12:00:00Z",
						data: { title: "Sep 01 Free" },
					},
				],
			],
			podcasts: [
				[
					{
						id: "pod1",
						slug: "ep-1",
						status: "published",
						createdAt: "2026-10-29T12:00:00Z",
						data: { legacy_id: "ep 1", title: "Oct 29 Podcast", pub_date: "2026-10-29T12:00:00Z" },
					},
				],
			],
			gallery: [
				[
					{
						id: "g1",
						status: "published",
						data: {
							title: "Occupied Aug 26",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/a.jpg",
							doc: "/2020/08/26/aug-26-a/",
						},
					},
					{
						id: "g2",
						status: "draft",
						data: {
							title: "Occupied Oct 29",
							image_url: "https://res.cloudinary.com/demo/image/upload/v1/b.jpg",
							doc: "/podcast/ep%201/",
						},
					},
					{
						id: "g3",
						status: "draft",
						data: {
							title: "Empty image Sep 01",
							image_url: "",
							doc: "/2024/09/01/sep-01",
						},
					},
				],
			],
		});

		const payload = await handleDocsRoute({ content: reader });
		expect(payload.occupiedMonthDays).toEqual({
			"08-26": { doc: "/2020/08/26/aug-26-a/", title: "Occupied Aug 26", count: 1 },
			"10-29": { doc: "/podcast/ep%201/", title: "Occupied Oct 29", count: 1 },
		});

		const parsed = parseDocsResponse(payload);
		expect(parsed.occupiedMonthDays).toEqual(payload.occupiedMonthDays);

		// Normalized comparison across trailing slash and encoded podcast id.
		expect(normalizeGalleryDocForCompare("/2020/08/26/aug-26-a/")).toBe("/2020/08/26/aug-26-a");
		expect(normalizeGalleryDocForCompare("/podcast/ep%201/")).toBe("/podcast/ep 1");

		const augA = parsed.items.find((i) => i.doc === "/2020/08/26/aug-26-a")!;
		const augB = parsed.items.find((i) => i.doc === "/2024/08/26/aug-26-b")!;
		const sepFree = parsed.items.find((i) => i.doc === "/2024/09/01/sep-01")!;
		const octPod = parsed.items.find((i) => i.doc === "/podcast/ep%201")!;

		// Editing an entry with no value -> occupied badges appear for 08-26 and 10-29, not 09-01.
		expect(getOptionOccupiedMonthDay(augA, parsed.occupiedMonthDays, "")).toBe("08-26");
		expect(getOptionOccupiedMonthDay(octPod, parsed.occupiedMonthDays, "")).toBe("10-29");
		expect(getOptionOccupiedMonthDay(sepFree, parsed.occupiedMonthDays, "")).toBeUndefined();

		// Editing the sole entry on 08-26 -> own slot (08-26) is not flagged, other occupied slots (10-29) are flagged.
		expect(getOptionOccupiedMonthDay(augA, parsed.occupiedMonthDays, "/2020/08/26/aug-26-a")).toBeUndefined();
		expect(getOptionOccupiedMonthDay(augB, parsed.occupiedMonthDays, "/2020/08/26/aug-26-a")).toBeUndefined();
		expect(getOptionOccupiedMonthDay(octPod, parsed.occupiedMonthDays, "/2020/08/26/aug-26-a")).toBe("10-29");
		// Editing an entry on another day (09-01) -> 08-26 options are flagged as occupied.
		expect(getOptionOccupiedMonthDay(augB, parsed.occupiedMonthDays, "/2024/09/01/sep-01")).toBe("08-26");

		// Editing the sole entry on /podcast/ep 1 (decoded variant) -> own doc not flagged.
		expect(getOptionOccupiedMonthDay(octPod, parsed.occupiedMonthDays, "/podcast/ep 1")).toBeUndefined();

		// If count > 1 (pre-existing legacy collision), even own doc displays the occupied badge.
		const multiOccupied = {
			...parsed.occupiedMonthDays,
			"08-26": { ...parsed.occupiedMonthDays["08-26"]!, count: 2 },
		};
		expect(getOptionOccupiedMonthDay(augA, multiOccupied, "/2020/08/26/aug-26-a")).toBe("08-26");

		// Rendered option markup includes the non-blocking "Occupied MM-DD" badge.
		const optionHtml = renderToStaticMarkup(
			createElement(DocPickerOptionItem, {
				id: "opt-0",
				index: 0,
				option: augB,
				isSelected: false,
				isActive: false,
				occupiedMonthDay: getOptionOccupiedMonthDay(augB, parsed.occupiedMonthDays, ""),
				onHover: () => {},
				onSelect: () => {},
			}),
		);
		expect(optionHtml).toContain("Occupied 08-26");
		expect(optionHtml).toContain("gb-dp-badge--occupied");
	});

	it("guards POST /_emdash/api/content/gallery/:id/restore against MM-DD collisions via middleware", async () => {
		const trashedItem = {
			id: "gal-trashed",
			deletedAt: "2026-12-01T00:00:00Z",
			data: {
				title: "Trashed Aug 26",
				image_url: "https://res.cloudinary.com/demo/image/upload/v1/trashed.jpg",
				doc: "/2020/08/26/trashed-post",
			},
		};
		const activeItems: DocContentItem[] = [
			{
				id: "gal-active",
				status: "published",
				data: {
					title: "Active Aug 26",
					image_url: "https://res.cloudinary.com/demo/image/upload/v1/active.jpg",
					doc: "/2026/08/26/active-post",
				},
			},
		];

		const mw = createAdminMiddleware({ getEnv: () => ({}), isDev: false });

		// Unauthenticated request passes through to EmDash (401/403).
		const unauthNext = vi.fn(async () => new Response("Unauthorized", { status: 401 }));
		const unauthRes = (await mw(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/gal-trashed/restore"),
				request: new Request("http://localhost:4322/_emdash/api/content/gallery/gal-trashed/restore", { method: "POST" }),
				locals: {},
				cookies: { get: () => undefined, set: () => {} },
				redirect: (loc: string, status = 302) => new Response(null, { status, headers: { Location: loc } }),
			} as never,
			unauthNext,
		))!;
		expect(unauthRes.status).toBe(401);
		expect(unauthNext).toHaveBeenCalledTimes(1);

		// Authenticated restore with MM-DD collision -> 422 SAVE_REJECTED before calling next().
		const nextOnConflict = vi.fn(async () => Response.json({ success: true }));
		const conflictRes = (await mw(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/gal-trashed/restore"),
				request: new Request("http://localhost:4322/_emdash/api/content/gallery/gal-trashed/restore", { method: "POST" }),
				locals: {
					user: { id: "u1" },
					emdash: {
						handleContentGetIncludingTrashed: async () => ({ success: true, data: { item: trashedItem } }),
						handleContentList: async (collection: string) =>
							collection === "gallery"
								? { success: true, data: { items: activeItems, nextCursor: undefined } }
								: { success: true, data: { items: [], nextCursor: undefined } },
					},
				},
				cookies: { get: () => undefined, set: () => {} },
				redirect: (loc: string, status = 302) => new Response(null, { status, headers: { Location: loc } }),
			} as never,
			nextOnConflict,
		))!;
		expect(conflictRes.status).toBe(422);
		expect(conflictRes.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
		expect(nextOnConflict).not.toHaveBeenCalled();
		const conflictJson = await conflictRes.json();
		expect(conflictJson).toMatchObject({
			success: false,
			error: {
				code: GALLERY_RESTORE_REJECTED_CODE,
			},
		});
		expect(conflictJson.error.message).toContain("08-26");
		expect(conflictJson.error.message).toContain("Active Aug 26");

		// Missing trashed row (!existing.success) passes through for EmDash 404.
		const missingResult = await guardGalleryRestore(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/missing%20id/restore"),
				request: new Request("http://localhost:4322/_emdash/api/content/gallery/missing%20id/restore", { method: "POST" }),
				locals: {
					user: { id: "u1" },
					emdash: {
						handleContentGetIncludingTrashed: async (_col, id) => {
							expect(id).toBe("missing id");
							return { success: false, error: { code: "NOT_FOUND" } };
						},
						handleContentList: async () => ({ success: true, data: { items: [] } }),
					},
				},
			},
			"/_emdash/api/content/gallery/missing id/restore",
		);
		expect(missingResult).toBeNull();

		// Trashed row with empty image_url passes through cleanly.
		const noImageResult = await guardGalleryRestore(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/gal-empty/restore"),
				request: new Request("http://localhost:4322/_emdash/api/content/gallery/gal-empty/restore", { method: "POST" }),
				locals: {
					user: { id: "u1" },
					emdash: {
						handleContentGetIncludingTrashed: async () => ({
							success: true,
							data: {
								item: {
									id: "gal-empty",
									deletedAt: "2026-12-01T00:00:00Z",
									data: { title: "No Img", image_url: "", doc: "/2020/08/26/x" },
								},
							},
						}),
						handleContentList: async () => ({ success: true, data: { items: activeItems } }),
					},
				},
			},
			"/_emdash/api/content/gallery/gal-empty/restore",
		);
		expect(noImageResult).toBeNull();

		// Paginates via nextCursor and allows restore when no active entry occupies the MM-DD.
		const listCalls: Array<{ collection: string; cursor?: string }> = [];
		const nonConflictingResult = await guardGalleryRestore(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/gal-sep/restore"),
				request: new Request("http://localhost:4322/_emdash/api/content/gallery/gal-sep/restore", { method: "POST" }),
				locals: {
					user: { id: "u1" },
					emdash: {
						handleContentGetIncludingTrashed: async () => ({
							success: true,
							data: {
								item: {
									id: "gal-sep",
									deletedAt: "2026-12-01T00:00:00Z",
									data: {
										title: "Sep 02",
										image_url: "https://res.cloudinary.com/demo/image/upload/v1/sep02.jpg",
										doc: "/2020/09/02/sep-02",
									},
								},
							},
						}),
						handleContentList: async (collection, params) => {
							listCalls.push({ collection, cursor: params.cursor });
							if (collection === "gallery" && !params.cursor) {
								return { success: true, data: { items: activeItems, nextCursor: "page-2" } };
							}
							return { success: true, data: { items: [] } };
						},
					},
				},
			},
			"/_emdash/api/content/gallery/gal-sep/restore",
		);
		expect(nonConflictingResult).toBeNull();
		expect(listCalls).toEqual([
			{ collection: "gallery", cursor: undefined },
			{ collection: "gallery", cursor: "page-2" },
		]);
	});
});
