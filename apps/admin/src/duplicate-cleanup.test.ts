import { describe, expect, it, vi } from "vitest";
import {
	DUPLICATE_CLEAR_FIELDS,
	cleanDuplicateResponse,
	kyselyDuplicateStore,
	matchDuplicateCollection,
	type ClearDuplicateFieldsArgs,
	type DuplicateCleanupStore,
} from "./duplicate-cleanup.ts";
import { createAdminMiddleware, normalize } from "./middleware.ts";

function makeDuplicatePayload(overrides: {
	id?: string;
	type?: string;
	slug?: string;
	draftRevisionId?: string | null;
	data?: Record<string, unknown>;
} = {}) {
	return {
		success: true,
		data: {
			item: {
				id: overrides.id ?? "01JNEWCOPY0000000000000001",
				type: overrides.type ?? "posts",
				slug: overrides.slug ?? "imported-post-copy",
				status: "draft",
				authorId: "01JUSER0000000000000000001",
				primaryBylineId: null,
				createdAt: "2026-12-03T10:00:00.000Z",
				updatedAt: "2026-12-03T10:00:00.000Z",
				publishedAt: null,
				scheduledAt: null,
				liveRevisionId: null,
				draftRevisionId: overrides.draftRevisionId ?? null,
				version: 1,
				locale: "en",
				translationGroup: overrides.id ?? "01JNEWCOPY0000000000000001",
				data: overrides.data ?? {
					title: "Imported Post (Copy)",
					legacy_id: "2015/03/15/threejs",
					legacy_date: "2015-03-15",
					body_md: "Hello world",
				},
			},
		},
	};
}

function createFakeKyselyDb(initialRevisions: Array<{ id: string; collection: string; entry_id: string; data: unknown }> = []) {
	const updates: Array<{ table: string; set: Record<string, unknown>; where: Array<[string, string, unknown]> }> = [];
	const revisions = initialRevisions.map((r) => ({ ...r }));

	const db = {
		updateTable(table: string) {
			let setValues: Record<string, unknown> = {};
			const whereClauses: Array<[string, string, unknown]> = [];
			const builder = {
				set(values: Record<string, unknown>) {
					setValues = values;
					return builder;
				},
				where(col: string, op: string, val: unknown) {
					whereClauses.push([col, op, val]);
					return builder;
				},
				async execute() {
					updates.push({ table, set: setValues, where: whereClauses });
					if (table === "revisions") {
						for (const rev of revisions) {
							const matches = whereClauses.every(([col, , val]) => (rev as Record<string, unknown>)[col] === val);
							if (matches) Object.assign(rev, setValues);
						}
					}
					return [];
				},
			};
			return builder;
		},
		selectFrom(table: string) {
			const whereClauses: Array<[string, string, unknown]> = [];
			const builder = {
				select(_cols: string[]) {
					return builder;
				},
				where(col: string, op: string, val: unknown) {
					whereClauses.push([col, op, val]);
					return builder;
				},
				async executeTakeFirst() {
					if (table !== "revisions") return undefined;
					return revisions.find((rev) =>
						whereClauses.every(([col, , val]) => (rev as Record<string, unknown>)[col] === val),
					);
				},
			};
			return builder;
		},
	};

	return { db, updates, revisions };
}

function createMockMiddlewareContext(urlStr: string, method = "POST", locals: Record<string, unknown> = {}) {
	return {
		url: new URL(urlStr),
		request: new Request(urlStr, { method }),
		locals,
		cookies: {
			get() {
				return undefined;
			},
			set() {},
		},
		redirect(location: string, status = 302) {
			return new Response(null, { status, headers: { Location: location } });
		},
	};
}

describe("duplicate legacy field cleanup (GON-280)", () => {
	describe("matchDuplicateCollection", () => {
		it("matches posts, podcasts, and gallery duplicate routes with or without trailing slash", () => {
			expect(matchDuplicateCollection("/_emdash/api/content/posts/01JSRC/duplicate")).toBe("posts");
			expect(matchDuplicateCollection("/_emdash/api/content/posts/01JSRC/duplicate/")).toBe("posts");
			expect(matchDuplicateCollection("/_emdash/api/content/podcasts/ep-1/duplicate")).toBe("podcasts");
			expect(matchDuplicateCollection("/_emdash/api/content/gallery/img-1/duplicate")).toBe("gallery");
		});

		it("matches normalized encoded/uppercase/double-slash duplicate paths", () => {
			expect(matchDuplicateCollection(normalize("/_EMDASH//api/content/POSTS/01JSRC/%64uplicate")!)).toBe("posts");
			expect(matchDuplicateCollection(normalize("/_emdash/api/content/podcasts/01JSRC/DUPLICATE/")!)).toBe("podcasts");
		});

		it("ignores untracked collections and non-duplicate content endpoints", () => {
			expect(matchDuplicateCollection("/_emdash/api/content/pages/01JSRC/duplicate")).toBeNull();
			expect(matchDuplicateCollection("/_emdash/api/content/posts/01JSRC")).toBeNull();
			expect(matchDuplicateCollection("/_emdash/api/content/posts/01JSRC/publish")).toBeNull();
			expect(matchDuplicateCollection("/_emdash/api/content/posts")).toBeNull();
			expect(matchDuplicateCollection("/_emdash/api/content/posts/01JSRC/duplicate/extra")).toBeNull();
		});
	});

	describe("kyselyDuplicateStore", () => {
		it("clears legacy_id and legacy_date on ec_posts without touching revisions when draftRevisionId is null", async () => {
			const { db, updates } = createFakeKyselyDb();
			const store = kyselyDuplicateStore(db);

			await store.clearFields({
				collection: "posts",
				itemId: "01JNEWPOST",
				draftRevisionId: null,
				fields: DUPLICATE_CLEAR_FIELDS.posts,
			});

			expect(updates).toEqual([
				{
					table: "ec_posts",
					set: { legacy_id: null, legacy_date: null },
					where: [["id", "=", "01JNEWPOST"]],
				},
			]);
		});

		it("clears legacy_id on ec_podcasts and legacy_id + doc on ec_gallery", async () => {
			const { db, updates } = createFakeKyselyDb();
			const store = kyselyDuplicateStore(db);

			await store.clearFields({
				collection: "podcasts",
				itemId: "01JNEWPOD",
				draftRevisionId: null,
				fields: DUPLICATE_CLEAR_FIELDS.podcasts,
			});
			await store.clearFields({
				collection: "gallery",
				itemId: "01JNEWGAL",
				draftRevisionId: null,
				fields: DUPLICATE_CLEAR_FIELDS.gallery,
			});

			expect(updates).toEqual([
				{
					table: "ec_podcasts",
					set: { legacy_id: null },
					where: [["id", "=", "01JNEWPOD"]],
				},
				{
					table: "ec_gallery",
					set: { legacy_id: null, doc: null },
					where: [["id", "=", "01JNEWGAL"]],
				},
			]);
		});

		it("defensively clears legacy fields inside a draft revision snapshot when draftRevisionId is present", async () => {
			const { db, updates, revisions } = createFakeKyselyDb([
				{
					id: "01JREV01",
					collection: "posts",
					entry_id: "01JNEWPOST",
					data: JSON.stringify({
						title: "Copied Post (Copy)",
						legacy_id: "2015/03/15/threejs",
						legacy_date: "2015-03-15",
						body_md: "Kept body",
					}),
				},
			]);
			const store = kyselyDuplicateStore(db);

			await store.clearFields({
				collection: "posts",
				itemId: "01JNEWPOST",
				draftRevisionId: "01JREV01",
				fields: DUPLICATE_CLEAR_FIELDS.posts,
			});

			expect(updates).toHaveLength(2);
			expect(updates[0]).toEqual({
				table: "ec_posts",
				set: { legacy_id: null, legacy_date: null },
				where: [["id", "=", "01JNEWPOST"]],
			});
			expect(updates[1]?.table).toBe("revisions");
			expect(JSON.parse(revisions[0]!.data as string)).toEqual({
				title: "Copied Post (Copy)",
				legacy_id: null,
				legacy_date: null,
				body_md: "Kept body",
			});
		});
	});

	describe("createAdminMiddleware duplicate interception", () => {
		it("clears legacy_id and legacy_date in DB and response JSON for duplicated posts", async () => {
			const { db, updates } = createFakeKyselyDb();
			const mw = createAdminMiddleware({ getEnv: () => ({}), isDev: false });
			const ctx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/posts/01JSOURCE/duplicate",
				"POST",
				{ emdash: { db } },
			);
			const payload = makeDuplicatePayload({
				id: "01JNEWPOST",
				type: "posts",
				data: {
					title: "Old Post (Copy)",
					legacy_id: "2015/03/15/threejs",
					legacy_date: "2015-03-15",
					body_md: "Post content",
				},
			});
			const next = vi.fn(async () =>
				new Response(JSON.stringify(payload), {
					status: 201,
					headers: {
						"content-type": "application/json",
						"content-length": "99999",
						"cache-control": "private, no-store",
					},
				}),
			);

			const res = (await mw(ctx as never, next))!;
			expect(res.status).toBe(201);
			expect(res.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
			expect(res.headers.get("cache-control")).toBe("private, no-store");
			expect(res.headers.get("content-length")).toBeNull();

			// DB updated on the NEW duplicate row ID, never the source ID from the URL
			expect(updates).toEqual([
				{
					table: "ec_posts",
					set: { legacy_id: null, legacy_date: null },
					where: [["id", "=", "01JNEWPOST"]],
				},
			]);

			const json = await res.json();
			expect(json.success).toBe(true);
			expect(json.data.item.id).toBe("01JNEWPOST");
			expect(json.data.item.data).toEqual({
				title: "Old Post (Copy)",
				legacy_id: null,
				legacy_date: null,
				body_md: "Post content",
			});
		});

		it("clears legacy_id on duplicated podcasts and legacy_id + doc on duplicated gallery items (preserving other fields)", async () => {
			const { db, updates } = createFakeKyselyDb();
			const mw = createAdminMiddleware({ getEnv: () => ({}), isDev: false });

			// Podcasts
			const podCtx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/podcasts/01JSRCPOD/duplicate",
				"POST",
				{ emdash: { db } },
			);
			const podRes = (await mw(podCtx as never, async () =>
				Response.json(
					makeDuplicatePayload({
						id: "01JNEWPOD",
						type: "podcasts",
						data: {
							title: "Episode 1 (Copy)",
							legacy_id: "--e2iv0jd",
							pub_date: "2026-01-01T00:00:00.000Z",
						},
					}),
					{ status: 201 },
				),
			))!;
			expect(podRes.status).toBe(201);
			expect((await podRes.json()).data.item.data).toEqual({
				title: "Episode 1 (Copy)",
				legacy_id: null,
				pub_date: "2026-01-01T00:00:00.000Z",
			});

			// Gallery
			const galCtx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/gallery/01JSRCGAL/duplicate",
				"POST",
				{ emdash: { db } },
			);
			const galRes = (await mw(galCtx as never, async () =>
				Response.json(
					makeDuplicatePayload({
						id: "01JNEWGAL",
						type: "gallery",
						data: {
							title: "Photo (Copy)",
							legacy_id: "03/15/sunset",
							doc: "/2020/03/15/sunset",
							file: "sunset.jpg",
						},
					}),
					{ status: 201 },
				),
			))!;
			expect(galRes.status).toBe(201);
			expect((await galRes.json()).data.item.data).toEqual({
				title: "Photo (Copy)",
				legacy_id: null,
				doc: null,
				file: "sunset.jpg",
			});

			expect(updates).toEqual([
				{ table: "ec_podcasts", set: { legacy_id: null }, where: [["id", "=", "01JNEWPOD"]] },
				{ table: "ec_gallery", set: { legacy_id: null, doc: null }, where: [["id", "=", "01JNEWGAL"]] },
			]);
		});

		it("also runs when isDev is true and when the duplicate path is encoded/uppercase", async () => {
			const calls: ClearDuplicateFieldsArgs[] = [];
			const store: DuplicateCleanupStore = {
				async clearFields(args) {
					calls.push(args);
				},
			};
			const mw = createAdminMiddleware({
				getEnv: () => ({}),
				isDev: true,
				getDuplicateStore: () => store,
			});
			const ctx = createMockMiddlewareContext(
				"http://localhost:4322/_EMDASH//api/content/posts/01JSRC/%64uplicate/",
				"POST",
			);
			const res = (await mw(ctx as never, async () =>
				Response.json(makeDuplicatePayload({ id: "01JCOPY99" }), { status: 201 }),
			))!;
			expect(res.status).toBe(201);
			expect(calls).toEqual([
				{
					collection: "posts",
					itemId: "01JCOPY99",
					draftRevisionId: null,
					fields: ["legacy_id", "legacy_date"],
				},
			]);
			expect((await res.json()).data.item.data.legacy_id).toBeNull();
		});

		it("leaves non-2xx, non-POST, untracked collections, and non-duplicate routes untouched", async () => {
			const clearFields = vi.fn(async () => {});
			const mw = createAdminMiddleware({
				getEnv: () => ({}),
				isDev: false,
				getDuplicateStore: () => ({ clearFields }),
			});

			// Non-2xx duplicate response (404 / 403 / 500)
			for (const status of [400, 403, 404, 500]) {
				const ctx = createMockMiddlewareContext(
					"http://localhost:4322/_emdash/api/content/posts/01JSRC/duplicate",
					"POST",
				);
				const res = (await mw(ctx as never, async () =>
					Response.json({ success: false, error: { code: "ERR", message: "nope" } }, { status }),
				))!;
				expect(res.status).toBe(status);
				expect((await res.json()).success).toBe(false);
			}

			// Non-POST method on duplicate path
			const getCtx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/posts/01JSRC/duplicate",
				"GET",
			);
			const getRes = (await mw(getCtx as never, async () => Response.json(makeDuplicatePayload(), { status: 200 })))!;
			expect((await getRes.json()).data.item.data.legacy_id).toBe("2015/03/15/threejs");

			// Non-duplicate POST route
			const publishCtx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/posts/01JSRC/publish",
				"POST",
			);
			const pubRes = (await mw(publishCtx as never, async () =>
				Response.json(makeDuplicatePayload(), { status: 200 }),
			))!;
			expect((await pubRes.json()).data.item.data.legacy_id).toBe("2015/03/15/threejs");

			// Untracked collection duplicate
			const pagesCtx = createMockMiddlewareContext(
				"http://localhost:4322/_emdash/api/content/pages/01JSRC/duplicate",
				"POST",
			);
			const pagesRes = (await mw(pagesCtx as never, async () =>
				Response.json(makeDuplicatePayload({ type: "pages" }), { status: 201 }),
			))!;
			expect((await pagesRes.json()).data.item.data.legacy_id).toBe("2015/03/15/threejs");

			expect(clearFields).not.toHaveBeenCalled();
		});

		it("passes through 2xx non-JSON or malformed payloads without touching the DB", async () => {
			const clearFields = vi.fn(async () => {});
			const store: DuplicateCleanupStore = { clearFields };

			const textRes = await cleanDuplicateResponse({
				collection: "posts",
				response: new Response("ok", { status: 200 }),
				store,
			});
			expect(await textRes.text()).toBe("ok");

			const noItemRes = await cleanDuplicateResponse({
				collection: "posts",
				response: Response.json({ success: true, data: {} }, { status: 200 }),
				store,
			});
			expect(await noItemRes.json()).toEqual({ success: true, data: {} });

			expect(clearFields).not.toHaveBeenCalled();
		});

		it("fails closed with 500 when the DB store is missing or throws", async () => {
			const errorSpy = vi.spyOn(console, "error").mockImplementation(() => {});
			try {
				const missingStoreRes = await cleanDuplicateResponse({
					collection: "posts",
					response: Response.json(makeDuplicatePayload(), { status: 201 }),
					store: undefined,
				});
				expect(missingStoreRes.status).toBe(500);
				expect((await missingStoreRes.json()).error.code).toBe("DUPLICATE_CLEANUP_FAILED");

				const throwingStoreRes = await cleanDuplicateResponse({
					collection: "posts",
					response: Response.json(makeDuplicatePayload(), { status: 201 }),
					store: {
						async clearFields() {
							throw new Error("connection lost");
						},
					},
				});
				expect(throwingStoreRes.status).toBe(500);
				expect((await throwingStoreRes.json()).error.code).toBe("DUPLICATE_CLEANUP_FAILED");
			} finally {
				errorSpy.mockRestore();
			}
		});
	});
});
