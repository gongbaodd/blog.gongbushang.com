import { describe, expect, it } from "vitest";
import { COLLECTIONS } from "./apply.mjs";
import {
	FIELDS,
	HIDDEN_FIELDS,
	isLoopback,
	parseOptions,
	planCollectionChanges,
	planWidgetChange,
	WIDGET,
} from "./set-hidden-widgets.mjs";

describe("set-hidden-widgets (GON-269, GON-277)", () => {
	it("hides exactly the expected legacy/seed fields on posts and gallery, never more", () => {
		expect(WIDGET).toBe("post-fields:hidden");
		expect(FIELDS).toEqual(["legacy_id", "legacy_date", "content", "excerpt"]);
		expect(HIDDEN_FIELDS).toEqual({
			posts: ["legacy_id", "legacy_date", "content", "excerpt"],
			gallery: ["legacy_id", "file", "hash", "added_at", "color_set"],
		});
	});

	it("sets the widget when missing, and is a no-op once set", () => {
		expect(planWidgetChange(undefined)).toEqual({ action: "update", target: WIDGET, from: null });
		expect(planWidgetChange(WIDGET)).toEqual({ action: "none", target: WIDGET });
	});

	it("reverts to the default input", () => {
		expect(planWidgetChange(WIDGET, { revert: true })).toEqual({ action: "update", target: null, from: WIDGET });
		expect(planWidgetChange(null, { revert: true })).toEqual({ action: "none", target: null });
	});

	it("plans updates for both posts and gallery collections and is idempotent", () => {
		const galleryBefore = [
			{ slug: "title", widget: null },
			{ slug: "legacy_id", widget: null },
			{ slug: "file", widget: null },
			{ slug: "hash", widget: null },
			{ slug: "image_url", widget: null },
			{ slug: "doc", widget: null },
			{ slug: "added_at", widget: null },
			{ slug: "color_set", widget: null },
		];
		const initialPlan = planCollectionChanges("gallery", galleryBefore);
		expect(initialPlan.map((p) => p.slug)).toEqual(["legacy_id", "file", "hash", "added_at", "color_set"]);
		expect(initialPlan.every((p) => p.action === "update" && p.target === WIDGET)).toBe(true);

		const galleryAfter = galleryBefore.map((f) =>
			HIDDEN_FIELDS.gallery.includes(f.slug) ? { ...f, widget: WIDGET } : f,
		);
		const rerunPlan = planCollectionChanges("gallery", galleryAfter);
		expect(rerunPlan.every((p) => p.action === "none" && p.target === WIDGET)).toBe(true);

		const revertPlan = planCollectionChanges("gallery", galleryAfter, { revert: true });
		expect(revertPlan.every((p) => p.action === "update" && p.target === null && p.from === WIDGET)).toBe(true);
	});

	it("throws when a target field is missing from the collection schema", () => {
		expect(() => planCollectionChanges("gallery", [{ slug: "legacy_id", widget: null }])).toThrow(
			/gallery\.file does not exist/,
		);
	});

	it("defaults to dry-run, enables writes only with --apply, and rejects conflicting --apply --check", () => {
		expect(parseOptions([], {})).toMatchObject({
			base: "http://localhost:4322",
			apply: false,
			revert: false,
			yesRemote: false,
		});
		expect(parseOptions(["--check"], {})).toMatchObject({ apply: false, revert: false });
		expect(parseOptions(["--revert"], {})).toMatchObject({ apply: false, revert: true });
		expect(parseOptions(["-u", "https://admin.growgen.xyz/", "--apply", "--yes-remote"], {})).toMatchObject({
			base: "https://admin.growgen.xyz",
			apply: true,
			yesRemote: true,
		});
		expect(() => parseOptions(["--apply", "--check"], {})).toThrow(/not both/);
	});

	it("treats only loopback URLs as local", () => {
		expect(isLoopback("http://localhost:4322")).toBe(true);
		expect(isLoopback("https://admin.growgen.xyz")).toBe(false);
	});
});

describe("apply.mjs gallery schema (GON-277)", () => {
	it("hides legacy_id, file, hash, added_at and color_set while keeping title, image_url and doc visible", () => {
		const gallery = COLLECTIONS.find((c) => c.slug === "gallery");
		expect(gallery).toBeDefined();

		const bySlug = new Map(gallery!.fields.map((f) => [f.slug, f]));
		expect([...bySlug.keys()]).toEqual([
			"title",
			"legacy_id",
			"file",
			"hash",
			"image_url",
			"doc",
			"added_at",
			"color_set",
		]);

		for (const slug of HIDDEN_FIELDS.gallery) {
			expect(bySlug.get(slug)?.widget, `gallery.${slug} should be hidden`).toBe(WIDGET);
		}
		for (const slug of ["title", "image_url", "doc"]) {
			expect(bySlug.get(slug)?.widget, `gallery.${slug} should stay visible`).not.toBe(WIDGET);
		}

		// Verify the exact EmDash field types that post-fields:hidden must support.
		expect(bySlug.get("legacy_id")?.type).toBe("string");
		expect(bySlug.get("file")?.type).toBe("string");
		expect(bySlug.get("hash")?.type).toBe("string");
		expect(bySlug.get("added_at")?.type).toBe("datetime");
		expect(bySlug.get("color_set")?.type).toBe("json");
	});
});
