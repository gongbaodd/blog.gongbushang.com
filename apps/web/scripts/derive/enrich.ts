// Cover colours (cache key = cover URL) and city geocodes (cache key = city string), both through the legacy extractors.
import type pg from "pg";
import { geocodeCity } from "./lib/content/geocode.ts";
import { getPaletteColorSet as getColorSet } from "./lib/palette/get-palette.ts"; // colours only: no potrace/Sobel/depth (PORT-8b part 3)
import { loadColors, loadGeocodes, pruneColors, upsertColor, upsertGeocode, type ColorSet, type Location } from "./cache.ts";
import type { DerivedPost } from "./posts.ts";

export interface ColorResult {
	colors: Map<string, ColorSet>;
	reused: number;
	extracted: number;
	failed: string[];
}

/** `extraUrls`: other images that need a colour set (podcast covers the CMS has no color_set for); same cache, same key. */
export async function resolveColors(c: pg.Client, posts: DerivedPost[], extract = true, extraUrls: string[] = []): Promise<ColorResult> {
	const cache = await loadColors(c);
	const urls = [...new Set([...posts.flatMap((p) => (p.cover ? [p.cover.url] : [])), ...extraUrls])];
	const todo = urls.filter((u) => !cache.has(u) && /^https?:\/\//.test(u)); // relative legacy covers (./x.jpg) cannot be fetched
	const failed: string[] = [];
	let extracted = 0;
	if (extract) {
		const queue = [...todo];
		const worker = async () => {
			for (let u = queue.shift(); u; u = queue.shift()) {
				try {
					const cs = await getColorSet(u);
					if (!cs.bgColor && !cs.titleColor) throw new Error("no palette");
					await upsertColor(c, u, cs);
					cache.set(u, cs);
					extracted++;
					console.log(`[derive] colors ${u}`);
				} catch (err) {
					failed.push(u);
					console.warn(`[derive] WARNING: cover colors failed for ${u}: ${(err as Error).message}`);
				}
			}
		};
		await Promise.all(Array.from({ length: Math.min(4, todo.length) }, worker));
	}
	await pruneColors(c, urls);
	return { colors: cache, reused: urls.filter((u) => cache.has(u)).length - extracted, extracted, failed };
}

export interface GeoResult {
	byCity: Map<string, Location>;
	reused: number;
	fetched: number;
	missing: string[];
}

export interface ResolveGeocodesOptions {
	googleApiKey?: string;
	/** Set false to skip network geocoding (cache hits only, e.g. DERIVE_READONLY=1 / DERIVE_SKIP_GEOCODES=1). */
	extract?: boolean;
	/** Minimum delay between consecutive Nominatim requests per OSM usage policy (default 1100 ms; 0 in tests). */
	nominatimDelayMs?: number;
}

const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

export async function resolveGeocodes(
	c: pg.Client,
	posts: DerivedPost[],
	options: ResolveGeocodesOptions | string | undefined = {},
): Promise<GeoResult> {
	const opts: ResolveGeocodesOptions = typeof options === "string" ? { googleApiKey: options } : (options ?? {});
	const googleApiKey = opts.googleApiKey !== undefined ? opts.googleApiKey : process.env.GOOGLE_API_KEY;
	const extract = opts.extract ?? true;
	const nominatimDelayMs = opts.nominatimDelayMs ?? 1100;

	const byCity = await loadGeocodes(c);
	const cities = [...new Set(posts.flatMap((p) => p.cities))];
	const todo = cities.filter((x) => !byCity.has(x));
	let fetched = 0;
	const missing: string[] = [];

	if (!extract) {
		missing.push(...todo);
	} else {
		let lastNominatimAt = 0;
		const beforeNominatim = async () => {
			if (lastNominatimAt > 0 && nominatimDelayMs > 0) {
				const wait = nominatimDelayMs - (Date.now() - lastNominatimAt);
				if (wait > 0) await sleep(wait);
			}
			lastNominatimAt = Date.now();
		};
		for (const city of todo) {
			const r = await geocodeCity(city, { googleApiKey, beforeNominatim });
			if (r) {
				await upsertGeocode(c, city, r.location);
				byCity.set(city, r.location);
				fetched++;
				console.log(`[derive] geocode ${city} -> ${r.location.latitude}, ${r.location.longitude} (${r.provider})`);
			} else {
				missing.push(city);
			}
		}
	}
	if (missing.length) {
		const reason = extract ? "geocoding failed" : "geocoding skipped";
		console.warn(`[derive] WARNING: no location for ${missing.length} city string(s) (${reason}): ${missing.slice(0, 5).join("; ")}`);
	}
	return { byCity, reused: cities.length - todo.length, fetched, missing };
}
