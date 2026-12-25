import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { resolveGeocodes } from "./enrich.ts";
import type { DerivedPost } from "./posts.ts";

const makePost = (legacyId: string, cities: string[]): DerivedPost => ({
	legacyId,
	entry: { file: legacyId, hash: "", id: legacyId, href: `/${legacyId}`, title: legacyId, date: new Date("2026-12-24T00:00:00Z"), content: "", tags: [], isShort: false, ...(cities.length ? { city: cities } : {}) },
	tagLabels: [],
	cities,
	embeddingText: "",
	contentHash: "",
});

function fakeDb(cached: { city: string; latitude: number; longitude: number }[] = []) {
	const upserts: { city: string; latitude: number; longitude: number }[] = [];
	const client = {
		query: vi.fn(async (sql: string, params?: unknown[]) => {
			if (sql.trim().toLowerCase().startsWith("select")) {
				return { rows: cached };
			}
			if (sql.includes("insert into")) {
				upserts.push({
					city: params![0] as string,
					latitude: params![1] as number,
					longitude: params![2] as number,
				});
				return { rows: [], rowCount: 1 };
			}
			return { rows: [] };
		}),
	};
	return { client: client as never, query: client.query, upserts };
}

describe("resolveGeocodes (GON-521)", () => {
	beforeEach(() => {
		vi.spyOn(console, "log").mockImplementation(() => {});
		vi.spyOn(console, "warn").mockImplementation(() => {});
		vi.spyOn(console, "error").mockImplementation(() => {});
	});

	afterEach(() => {
		vi.restoreAllMocks();
		vi.unstubAllGlobals();
		vi.unstubAllEnvs();
	});

	it("geocodes new cities via Nominatim when GOOGLE_API_KEY is unset and caches them", async () => {
		vi.stubEnv("GOOGLE_API_KEY", "");
		const fetchMock = vi.fn((url: string) => {
			const q = new URL(url).searchParams.get("q");
			if (q === "Vienna, Austria") {
				return Promise.resolve({ ok: true, json: () => Promise.resolve([{ lat: "48.2083537", lon: "16.3725042" }]) });
			}
			if (q === "Budapest, Hungary") {
				return Promise.resolve({ ok: true, json: () => Promise.resolve([{ lat: "47.4818490", lon: "19.1449053" }]) });
			}
			return Promise.resolve({ ok: true, json: () => Promise.resolve([]) });
		});
		vi.stubGlobal("fetch", fetchMock);

		const db = fakeDb([{ city: "Tallinn, Estonia", latitude: 59.437, longitude: 24.7536 }]);
		const posts = [
			makePost("2026/11/22/a", ["Tallinn, Estonia"]),
			makePost("2026/12/19/vienna", ["Vienna, Austria"]),
			makePost("2026/12/25/budapest", ["Budapest, Hungary", "Vienna, Austria"]),
		];

		const res = await resolveGeocodes(db.client, posts, { nominatimDelayMs: 0 });

		expect(res.reused).toBe(1);
		expect(res.fetched).toBe(2);
		expect(res.missing).toEqual([]);
		expect(res.byCity.get("Vienna, Austria")).toEqual({ latitude: 48.2083537, longitude: 16.3725042 });
		expect(res.byCity.get("Budapest, Hungary")).toEqual({ latitude: 47.481849, longitude: 19.1449053 });
		expect(db.upserts).toEqual([
			{ city: "Vienna, Austria", latitude: 48.2083537, longitude: 16.3725042 },
			{ city: "Budapest, Hungary", latitude: 47.481849, longitude: 19.1449053 },
		]);
		// Deduplicated: only 2 requests (not 3), and cached Tallinn was never fetched.
		expect(fetchMock).toHaveBeenCalledTimes(2);
	});

	it("skips all network geocoding and writes when extract is false (DERIVE_READONLY=1 / DERIVE_SKIP_GEOCODES=1)", async () => {
		const fetchMock = vi.fn();
		vi.stubGlobal("fetch", fetchMock);

		const db = fakeDb([{ city: "Tallinn, Estonia", latitude: 59.437, longitude: 24.7536 }]);
		const posts = [
			makePost("2026/11/22/a", ["Tallinn, Estonia"]),
			makePost("2026/12/19/vienna", ["Vienna, Austria"]),
		];

		const res = await resolveGeocodes(db.client, posts, { extract: false, nominatimDelayMs: 0 });

		expect(fetchMock).not.toHaveBeenCalled();
		expect(db.upserts).toEqual([]);
		expect(res.reused).toBe(1);
		expect(res.fetched).toBe(0);
		expect(res.missing).toEqual(["Vienna, Austria"]);
		expect(res.byCity.has("Vienna, Austria")).toBe(false);
	});

	it("falls back to Nominatim when Google fails and reports missing only if both fail", async () => {
		const fetchMock = vi.fn((url: string) => {
			if (url.includes("maps.googleapis.com")) {
				return Promise.resolve({ ok: true, json: () => Promise.resolve({ status: "REQUEST_DENIED", results: [] }) });
			}
			const q = new URL(url).searchParams.get("q");
			if (q === "Vienna, Austria") {
				return Promise.resolve({ ok: true, json: () => Promise.resolve([{ lat: "48.2083537", lon: "16.3725042" }]) });
			}
			return Promise.resolve({ ok: true, json: () => Promise.resolve([]) });
		});
		vi.stubGlobal("fetch", fetchMock);

		const db = fakeDb();
		const posts = [makePost("2026/12/19/trip", ["Vienna, Austria", "Nowhereville, Mars"])];

		const res = await resolveGeocodes(db.client, posts, { googleApiKey: "bad-key", nominatimDelayMs: 0 });

		expect(res.fetched).toBe(1);
		expect(res.missing).toEqual(["Nowhereville, Mars"]);
		expect(res.byCity.get("Vienna, Austria")).toEqual({ latitude: 48.2083537, longitude: 16.3725042 });
		expect(db.upserts).toHaveLength(1);
	});
});
