import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { afterAll, describe, expect, test, vi } from "vitest";
import { isNoindexedPage, readNoindexIds } from "./noindex-list.mjs";

describe("readNoindexIds", () => {
	const dir = mkdtempSync(join(tmpdir(), "noindex-list-"));
	afterAll(() => rmSync(dir, { recursive: true, force: true }));

	test("reads legacyIds without seriesSlugs (backwards compatible)", () => {
		const f = join(dir, "legacy-only.json");
		writeFileSync(f, JSON.stringify({ legacyIds: ["2025/02/21/hello", 42] }));
		expect([...readNoindexIds(f)]).toEqual(["2025/02/21/hello"]);
	});

	test("encodes seriesSlugs as series:<slug> alongside legacyIds", () => {
		const f = join(dir, "with-series.json");
		writeFileSync(
			f,
			JSON.stringify({
				legacyIds: ["2025/02/21/hello"],
				seriesSlugs: ["draft-series", "中文系列", "", 123],
			}),
		);
		expect([...readNoindexIds(f)]).toEqual([
			"2025/02/21/hello",
			"series:draft-series",
			"series:中文系列",
		]);
	});

	test("ignores non-array seriesSlugs without failing", () => {
		const f = join(dir, "bad-series.json");
		writeFileSync(f, JSON.stringify({ legacyIds: ["2025/02/21/hello"], seriesSlugs: "not-an-array" }));
		expect([...readNoindexIds(f)]).toEqual(["2025/02/21/hello"]);
	});

	test("warns and returns empty set when file is missing or corrupt", () => {
		const warn = vi.spyOn(console, "warn").mockImplementation(() => {});
		expect(readNoindexIds(join(dir, "missing.json")).size).toBe(0);
		const f = join(dir, "corrupt.json");
		writeFileSync(f, "{broken");
		expect(readNoindexIds(f).size).toBe(0);
		expect(warn).toHaveBeenCalledTimes(2);
		warn.mockRestore();
	});
});

describe("isNoindexedPage", () => {
	const ids = new Set(["2025/02/21/hello", "2025/02/21/中文", "series:hidden-series", "series:中文系列"]);

	test("matches noindex post URLs with or without trailing slash and URI-encoded slugs", () => {
		expect(isNoindexedPage("https://growgen.xyz/2025/02/21/hello/", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/2025/02/21/hello", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/2025/02/21/%E4%B8%AD%E6%96%87/", ids)).toBe(true);
		expect(isNoindexedPage("/2025/02/21/hello/", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/2025/02/21/other/", ids)).toBe(false);
		expect(isNoindexedPage("https://growgen.xyz/fe/2025/02/21/hello/", ids)).toBe(false);
	});

	test("matches noindex /series/<slug>/ URLs with or without trailing slash and URI-encoded slugs", () => {
		expect(isNoindexedPage("https://growgen.xyz/series/hidden-series/", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/series/hidden-series", ids)).toBe(true);
		expect(isNoindexedPage("/series/hidden-series/", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/series/%E4%B8%AD%E6%96%87%E7%B3%BB%E5%88%97/", ids)).toBe(true);
		expect(isNoindexedPage("https://growgen.xyz/series/%E4%B8%AD%E6%96%87%E7%B3%BB%E5%88%97", ids)).toBe(true);
	});

	test("does not match indexed series, series root, or nested paths", () => {
		expect(isNoindexedPage("https://growgen.xyz/series/public-series/", ids)).toBe(false);
		expect(isNoindexedPage("https://growgen.xyz/series/", ids)).toBe(false);
		expect(isNoindexedPage("https://growgen.xyz/series/hidden-series/extra/", ids)).toBe(false);
		expect(isNoindexedPage("https://growgen.xyz/series/hidden-series/", new Set())).toBe(false);
	});
});
