import type { Location, MetadataEntry } from "./types.ts";

export const NOMINATIM_ENDPOINT = "https://nominatim.openstreetmap.org/search";
export const NOMINATIM_USER_AGENT = "growgen.xyz-derive/1.0 (+https://growgen.xyz)";

export type GeocodeProvider = "google" | "nominatim";

export interface GeocodeCityResult {
  location: Location;
  provider: GeocodeProvider;
}

export interface GeocodeCityOptions {
  googleApiKey?: string;
  /** Fall back to OpenStreetMap Nominatim when Google is unconfigured or returns no result (default true). */
  allowNominatim?: boolean;
  /** Called right before issuing a Nominatim HTTP request (used for 1 req/s rate limiting). */
  beforeNominatim?: () => Promise<void> | void;
}

function toFiniteLocation(lat: unknown, lng: unknown): Location | undefined {
  if (lat === "" || lng === "" || lat === null || lng === null || lat === undefined || lng === undefined) {
    return undefined;
  }
  const latitude = typeof lat === "number" ? lat : Number(lat);
  const longitude = typeof lng === "number" ? lng : Number(lng);
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return undefined;
  return { latitude, longitude };
}

export async function geocodeWithGoogle(
  city: string,
  googleApiKey: string,
): Promise<Location | undefined> {
  try {
    const searchData = await fetch(
      `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(city)}&key=${encodeURIComponent(googleApiKey)}`,
    );
    if (searchData.ok === false) {
      console.error(`❌ Google geocoding HTTP ${searchData.status} for city: ${city}`);
      return undefined;
    }
    const searchDataJson = (await searchData.json()) as {
      status?: string;
      results?: { geometry?: { location?: { lat?: unknown; lng?: unknown } } }[];
    };
    const raw = searchDataJson.results?.[0]?.geometry?.location;
    const location = toFiniteLocation(raw?.lat, raw?.lng);
    if (location) return location;
    const detail = searchDataJson.status ? ` (${searchDataJson.status})` : "";
    console.error(`❌ Failed to fetch location for city: ${city}${detail}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`❌ Error fetching location for city: ${city}`, message);
  }
  return undefined;
}

export async function geocodeWithNominatim(
  city: string,
  options: { beforeRequest?: () => Promise<void> | void } = {},
): Promise<Location | undefined> {
  try {
    if (options.beforeRequest) await options.beforeRequest();
    const res = await fetch(
      `${NOMINATIM_ENDPOINT}?q=${encodeURIComponent(city)}&format=json&limit=1`,
      {
        headers: {
          "User-Agent": NOMINATIM_USER_AGENT,
          Accept: "application/json",
        },
      },
    );
    if (res.ok === false) {
      console.error(`❌ Nominatim geocoding HTTP ${res.status} for city: ${city}`);
      return undefined;
    }
    const data = (await res.json()) as { lat?: unknown; lon?: unknown }[];
    const first = Array.isArray(data) ? data[0] : undefined;
    const location = toFiniteLocation(first?.lat, first?.lon);
    if (location) return location;
    console.error(`❌ Nominatim returned no location for city: ${city}`);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    console.error(`❌ Error fetching Nominatim location for city: ${city}`, message);
  }
  return undefined;
}

/**
 * Geocode a single city label. Uses Google Geocoding when `googleApiKey` is set, and falls back to
 * OpenStreetMap Nominatim (free, keyless) when unconfigured or when Google yields no result.
 */
export async function geocodeCity(
  city: string,
  options: GeocodeCityOptions = {},
): Promise<GeocodeCityResult | undefined> {
  const { googleApiKey, allowNominatim = true, beforeNominatim } = options;
  if (googleApiKey) {
    const loc = await geocodeWithGoogle(city, googleApiKey);
    if (loc) return { location: loc, provider: "google" };
  }
  if (allowNominatim) {
    const loc = await geocodeWithNominatim(city, { beforeRequest: beforeNominatim });
    if (loc) return { location: loc, provider: "nominatim" };
  }
  return undefined;
}

export async function geocodeCities(
  cityList: string[],
  googleApiKey: string | undefined,
  old?: MetadataEntry,
): Promise<{ city: string[]; locations: Location[] } | undefined> {
  if (!googleApiKey) {
    console.error(
      "❌ GOOGLE_API_KEY is missing, skipping geocoding and keeping empty/previous locations.",
    );
    return { city: cityList, locations: old?.locations ?? [] };
  }

  if (old?.city && JSON.stringify(old.city) === JSON.stringify(cityList)) {
    return { city: old.city, locations: old.locations ?? [] };
  }

  const locations: Location[] = [];
  for (let i = 0; i < cityList.length; i++) {
    const city = cityList[i];
    const location = await geocodeWithGoogle(city, googleApiKey);
    if (location) locations.push(location);
  }

  return { city: cityList, locations };
}
