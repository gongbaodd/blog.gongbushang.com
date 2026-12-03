import { describe, expect, it, vi } from "vitest";
import { COLLECTIONS } from "./apply.mjs";
import {
	COLLECTION,
	FIELD,
	isLoopback,
	parseExtraHeaders,
	parseOptions,
	planDocFieldChange,
	planWidgetChange,
	runMigration,
	WIDGET,
} from "./set-gallery-doc-widget.mjs";

const jsonResponse = (body: unknown, status = 200) =>
	new Response(JSON.stringify(body), {
		status,
		headers: { "content-type": "application/json" },
	});

describe("set-gallery-doc-widget (GON-278)", () => {
	it("targets gallery.doc with the gallery-fields:docPicker widget", () => {
		expect(COLLECTION).toBe("gallery");
		expect(FIELD).toBe("doc");
		expect(WIDGET).toBe("gallery-fields:docPicker");
	});

	it("registers the docPicker widget on gallery.doc in apply.mjs while keeping string + indexed", () => {
		const gallery = COLLECTIONS.find((c) => c.slug === "gallery");
		expect(gallery).toBeDefined();
		const doc = gallery!.fields.find((f) => f.slug === "doc");
		expect(doc).toMatchObject({
			slug: "doc",
			type: "string",
			indexed: true,
			widget: "gallery-fields:docPicker",
		});
	});

	it("sets the widget when missing or different, and is a no-op once set", () => {
		expect(planWidgetChange(undefined)).toEqual({ action: "update", target: WIDGET, from: null });
		expect(planWidgetChange(null)).toEqual({ action: "update", target: WIDGET, from: null });
		expect(planWidgetChange("other:widget")).toEqual({ action: "update", target: WIDGET, from: "other:widget" });
		expect(planWidgetChange(WIDGET)).toEqual({ action: "none", target: WIDGET });
	});

	it("reverts to the default string input", () => {
		expect(planWidgetChange(WIDGET, { revert: true })).toEqual({ action: "update", target: null, from: WIDGET });
		expect(planWidgetChange(null, { revert: true })).toEqual({ action: "none", target: null });
		expect(planWidgetChange(undefined, { revert: true })).toEqual({ action: "none", target: null });
	});

	it("validates gallery.doc existence and string type when planning", () => {
		const fieldsBefore = [
			{ slug: "title", type: "string", widget: null },
			{ slug: "doc", type: "string", widget: null },
		];
		expect(planDocFieldChange(fieldsBefore)).toEqual({
			collection: "gallery",
			slug: "doc",
			action: "update",
			target: WIDGET,
			from: null,
		});

		const fieldsAfter = [
			{ slug: "title", type: "string", widget: null },
			{ slug: "doc", type: "string", widget: WIDGET },
		];
		expect(planDocFieldChange(fieldsAfter)).toEqual({
			collection: "gallery",
			slug: "doc",
			action: "none",
			target: WIDGET,
		});
		expect(planDocFieldChange(fieldsAfter, { revert: true })).toEqual({
			collection: "gallery",
			slug: "doc",
			action: "update",
			target: null,
			from: WIDGET,
		});

		expect(() => planDocFieldChange([{ slug: "title", type: "string", widget: null }])).toThrow(
			/gallery\.doc does not exist/,
		);
		expect(() => planDocFieldChange([{ slug: "doc", type: "text", widget: null }])).toThrow(
			/gallery\.doc is type text, expected string/,
		);
	});

	it("defaults to dry-run, enables writes only with --apply, and rejects --apply + --check", () => {
		expect(parseOptions([], {})).toEqual({
			base: "http://localhost:4322",
			token: undefined,
			apply: false,
			revert: false,
			yesRemote: false,
		});
		expect(parseOptions(["--check"], {})).toMatchObject({ apply: false, revert: false });
		expect(parseOptions(["--revert"], {})).toMatchObject({ apply: false, revert: true });
		expect(parseOptions(["-u", "https://admin.growgen.xyz/", "-t", "tok", "--apply", "--yes-remote"], {})).toEqual({
			base: "https://admin.growgen.xyz",
			token: "tok",
			apply: true,
			revert: false,
			yesRemote: true,
		});
		expect(parseOptions([], { EMDASH_URL: "https://admin.growgen.xyz/", EMDASH_TOKEN: "env-tok" })).toMatchObject({
			base: "https://admin.growgen.xyz",
			token: "env-tok",
		});
		expect(() => parseOptions(["--apply", "--check"], {})).toThrow(/not both/);
	});

	it("treats only loopback HTTP(S) URLs as local", () => {
		for (const url of ["http://localhost:4322", "http://127.0.0.1", "http://[::1]:4322/"]) {
			expect(isLoopback(url), url).toBe(true);
		}
		for (const url of [
			"https://admin.growgen.xyz",
			"http://localhost.evil.com",
			"http://127.0.0.1.nip.io",
			"http://localhost@evil.com",
			"ftp://localhost",
			"not a url",
		]) {
			expect(isLoopback(url), url).toBe(false);
		}
	});

	it("parses newline-separated extra headers", () => {
		expect(
			parseExtraHeaders("CF-Access-Client-Id: id-123\n\nCF-Access-Client-Secret: sec:456\ninvalid-line"),
		).toEqual({
			"CF-Access-Client-Id": "id-123",
			"CF-Access-Client-Secret": "sec:456",
		});
	});

	it("runs dry-run without issuing PUT", async () => {
		const calls: Array<{ url: string; method?: string }> = [];
		const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
			calls.push({ url, method: init?.method });
			if (url.endsWith("/_emdash/api/auth/dev-bypass")) {
				return new Response("", { status: 302, headers: { "set-cookie": "sid=abc; Path=/" } });
			}
			return jsonResponse({ data: { item: { fields: [{ slug: "doc", type: "string", widget: null }] } } });
		});

		const result = await runMigration(parseOptions([], {}), { fetchImpl: fetchMock, env: {}, log: () => {} });
		expect(result).toMatchObject({ status: "pending", pending: true });
		expect(calls.filter((c) => c.method === "PUT")).toHaveLength(0);
	});

	it("applies the widget with PUT and verifies the persisted state, and is idempotent on re-run", async () => {
		let currentWidget: string | null = null;
		const putPayloads: Array<{ url: string; body: unknown; headers: Record<string, string> }> = [];
		const fetchMock = vi.fn(async (url: string, init?: RequestInit) => {
			if (init?.method === "PUT") {
				const parsed = JSON.parse(String(init.body));
				putPayloads.push({
					url,
					body: parsed,
					headers: init.headers as Record<string, string>,
				});
				currentWidget = parsed.widget;
				return jsonResponse({ data: { slug: "doc", widget: currentWidget } });
			}
			return jsonResponse({ data: { item: { fields: [{ slug: "doc", type: "string", widget: currentWidget }] } } });
		});

		const applyOpts = parseOptions(["-u", "https://admin.growgen.xyz", "-t", "secret", "--apply", "--yes-remote"], {});
		const first = await runMigration(applyOpts, {
			fetchImpl: fetchMock,
			env: { EMDASH_HEADERS: "CF-Access-Client-Id: cid" },
			log: () => {},
		});
		expect(first).toMatchObject({ status: "updated", pending: false });
		expect(putPayloads).toHaveLength(1);
		expect(putPayloads[0].url).toBe("https://admin.growgen.xyz/_emdash/api/schema/collections/gallery/fields/doc");
		expect(putPayloads[0].body).toEqual({ widget: WIDGET });
		expect(putPayloads[0].headers["CF-Access-Client-Id"]).toBe("cid");
		expect(putPayloads[0].headers.authorization).toBe("Bearer secret");

		// Idempotent re-run performs no PUT
		const second = await runMigration(applyOpts, { fetchImpl: fetchMock, env: {}, log: () => {} });
		expect(second).toMatchObject({ status: "ok", pending: false });
		expect(putPayloads).toHaveLength(1);

		// Revert clears widget back to null
		const revertOpts = parseOptions(
			["-u", "https://admin.growgen.xyz", "-t", "secret", "--apply", "--revert", "--yes-remote"],
			{},
		);
		const reverted = await runMigration(revertOpts, { fetchImpl: fetchMock, env: {}, log: () => {} });
		expect(reverted).toMatchObject({ status: "updated", pending: false });
		expect(putPayloads).toHaveLength(2);
		expect(putPayloads[1].body).toEqual({ widget: null });
		expect(currentWidget).toBeNull();
	});

	it("refuses --apply on a remote URL without --yes-remote before making any network call", async () => {
		const fetchMock = vi.fn();
		await expect(
			runMigration(parseOptions(["-u", "https://admin.growgen.xyz", "--apply"], {}), {
				fetchImpl: fetchMock,
				env: {},
				log: () => {},
			}),
		).rejects.toThrow(/--yes-remote/);
		expect(fetchMock).not.toHaveBeenCalled();
	});

	it("fails clearly on Cloudflare Access 302 redirect and non-JSON responses", async () => {
		const redirectFetch = vi.fn(async (_url: string, init?: RequestInit) => {
			expect(init?.redirect).toBe("manual");
			return new Response("", {
				status: 302,
				headers: { location: "https://team.cloudflareaccess.com/cdn-cgi/access/login" },
			});
		});

		await expect(
			runMigration(parseOptions(["-u", "https://admin.growgen.xyz", "-t", "tok"], {}), {
				fetchImpl: redirectFetch,
				env: {},
				log: () => {},
			}),
		).rejects.toThrow(/302 redirect to team\.cloudflareaccess\.com: not authenticated/);

		const htmlFetch = vi.fn(async () => new Response("<html>login</html>", { status: 200, headers: { "content-type": "text/html" } }));
		await expect(
			runMigration(parseOptions(["-u", "https://admin.growgen.xyz", "-t", "tok"], {}), {
				fetchImpl: htmlFetch,
				env: {},
				log: () => {},
			}),
		).rejects.toThrow(/expected JSON/);
	});

	it("fails if post-PUT verification sees an unexpected widget value", async () => {
		const fetchMock = vi.fn(async (_url: string, init?: RequestInit) => {
			if (init?.method === "PUT") return jsonResponse({ data: { ok: true } });
			return jsonResponse({ data: { item: { fields: [{ slug: "doc", type: "string", widget: null }] } } });
		});

		await expect(
			runMigration(parseOptions(["-u", "http://localhost:4322", "-t", "tok", "--apply"], {}), {
				fetchImpl: fetchMock,
				env: {},
				log: () => {},
			}),
		).rejects.toThrow(/verification failed/);
	});
});
