import { describe, expect, it, vi } from "vitest";
import { createAdminMiddleware } from "../middleware.ts";
import {
	formatTallinnYmd as adminFormatTallinnYmd,
	getOptionMonthDay,
	projectPodcastDoc,
	type DocContentItem,
	type DocContentReader,
} from "./docs.ts";
import { checkGalleryMonthDayForSave, handleDocsRoute } from "./plugin.ts";
import { formatTallinnYmd as webFormatTallinnYmd } from "../../../web/src/lib/gallery-doc.ts";

describe("gallery-fields Gate 2 regression probes (GON-512)", () => {
	it("keeps admin formatTallinnYmd and handleDocsRoute consistent with gallery-doc for invalid calendar strings and T-separated timestamps", async () => {
		// 1. Invalid calendar date string must not pass isValidYmd/formatTallinnYmd as "2025-02-29"
		// while gallery-doc + handleDocsRoute treat it differently.
		const invalidPubDate = "2025-02-29";
		const podOption = projectPodcastDoc({
			id: "pod-invalid-cal",
			slug: "pod-invalid-cal",
			status: "published",
			createdAt: "2025-03-01T12:00:00Z",
			data: {
				legacy_id: "pod-invalid-cal",
				title: "Invalid Calendar Date Pod",
				pub_date: invalidPubDate,
			},
		});

		expect(adminFormatTallinnYmd(invalidPubDate)).toBe(webFormatTallinnYmd(invalidPubDate) ?? "");
		if (podOption) {
			const optionMonthDay = getOptionMonthDay(podOption);
			if (optionMonthDay) {
				// Option's own derived MM-DD must agree with occupiedMonthDays when a gallery entry points to it.
				const reader: DocContentReader = {
					async list(collection) {
						if (collection === "podcasts") {
							return {
								items: [
									{
										id: "pod-invalid-cal",
										slug: "pod-invalid-cal",
										status: "published",
										createdAt: "2025-03-01T12:00:00Z",
										data: {
											legacy_id: "pod-invalid-cal",
											title: "Invalid Calendar Date Pod",
											pub_date: invalidPubDate,
										},
									},
								],
								hasMore: false,
							};
						}
						if (collection === "gallery") {
							return {
								items: [
									{
										id: "gal-1",
										status: "published",
										data: {
											title: "Gal 1",
											image_url: "https://img/1.jpg",
											doc: "/podcast/pod-invalid-cal",
										},
									},
								],
								hasMore: false,
							};
						}
						return { items: [], hasMore: false };
					},
				};
				const docsPayload = await handleDocsRoute({ content: reader });
				expect(Object.keys(docsPayload.occupiedMonthDays ?? {})).toContain(optionMonthDay);
			}
		}

		// 2. Timezone-less ISO timestamp with 'T' ("2026-10-29T22:30:00.123") must match gallery-doc's UTC normalization
		expect(adminFormatTallinnYmd("2026-10-29T22:30:00.123")).toBe("2026-10-30");
		expect(adminFormatTallinnYmd("2026-10-29T22:30:00.123")).toBe(
			webFormatTallinnYmd("2026-10-29T22:30:00.123") ?? "",
		);
	});

	it("blocks gallery restore via middleware even when :id contains percent-encoded slashes (%2F)", async () => {
		const trashedItem: DocContentItem & { deletedAt: string } = {
			id: "08/26/jinghong",
			deletedAt: "2026-12-01T00:00:00Z",
			data: {
				title: "Trashed Aug 26",
				image_url: "https://res.cloudinary.com/demo/image/upload/v1/trashed.jpg",
				doc: "/2020/08/26/jinghong",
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
		const nextSpy = vi.fn(async () => Response.json({ success: true }));

		const res = (await mw(
			{
				url: new URL("http://localhost:4322/_emdash/api/content/gallery/08%2F26%2Fjinghong/restore"),
				request: new Request(
					"http://localhost:4322/_emdash/api/content/gallery/08%2F26%2Fjinghong/restore",
					{ method: "POST" },
				),
				locals: {
					user: { id: "u1" },
					emdash: {
						handleContentGetIncludingTrashed: async () => ({
							success: true,
							data: { item: trashedItem },
						}),
						handleContentList: async (collection: string) =>
							collection === "gallery"
								? { success: true, data: { items: activeItems } }
								: { success: true, data: { items: [] } },
					},
				},
				cookies: { get: () => undefined, set: () => {} },
				redirect: (loc: string, status = 302) =>
					new Response(null, { status, headers: { Location: loc } }),
			} as never,
			nextSpy,
		))!;

		expect(res.status).toBe(422);
		expect(nextSpy).not.toHaveBeenCalled();

		// Sanity: checkGalleryMonthDayForSave agrees on 08-26 collision
		await expect(
			checkGalleryMonthDayForSave(
				{
					collection: "gallery",
					isNew: true,
					content: {
						title: "Aug 26",
						image_url: "https://img/a.jpg",
						doc: "/2020/08/26/jinghong",
					},
				},
				{
					content: {
						async list(collection) {
							return {
								items: collection === "gallery" ? activeItems : [],
								hasMore: false,
							};
						},
					},
				},
			),
		).rejects.toThrow(/08-26/);
	});
});
