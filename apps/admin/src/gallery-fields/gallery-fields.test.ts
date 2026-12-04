import { readFileSync } from "node:fs";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import { fields } from "./admin.tsx";
import { DocPickerWidget } from "./DocPicker.tsx";
import {
	collectPublishedDocs,
	DOC_PICKER_WIDGET_ID,
	DOC_PICKER_WIDGET_NAME,
	DOCS_API_PATH,
	DOCS_ROUTE_KEY,
	filterDocOptions,
	formatTallinnYmd,
	GALLERY_FIELDS_PLUGIN_ID,
	matchExistingDoc,
	nextActiveIndex,
	parseDocsResponseItems,
	projectPodcastDoc,
	projectPostDoc,
	resolveDocPickerState,
	type DocContentItem,
	type DocContentReader,
	type GalleryDocOption,
} from "./docs.ts";
import { createPlugin, galleryFields, handleDocsRoute } from "./plugin.ts";

function makePagedReader(collections: Record<string, DocContentItem[][]>): {
	reader: DocContentReader;
	calls: Array<{ collection: string; options: unknown }>;
} {
	const calls: Array<{ collection: string; options: unknown }> = [];
	const reader: DocContentReader = {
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
	return { reader, calls };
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
		expect(plugin.capabilities).toEqual(["content:read"]);
		expect(plugin.admin.fieldWidgets).toEqual([
			{ name: "docPicker", label: "Gallery doc picker", fieldTypes: ["string"] },
		]);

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
