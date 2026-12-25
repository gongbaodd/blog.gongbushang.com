import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import {
  NOMINATIM_ENDPOINT,
  NOMINATIM_USER_AGENT,
  geocodeCities,
  geocodeCity,
  geocodeWithNominatim,
} from "./geocode.ts";
import type { MetadataEntry } from "./types.ts";

describe("geocodeCities", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  test("returns previous locations when API key is missing", async () => {
    const old: MetadataEntry = {
      file: "2024/test",
      hash: "abc",
      city: ["Tokyo"],
      locations: [{ latitude: 35.6762, longitude: 139.6503 }],
    };

    const result = await geocodeCities(["Tokyo"], undefined, old);

    expect(result).toEqual({
      city: ["Tokyo"],
      locations: old.locations,
    });
  });

  test("returns empty locations when API key is missing and no previous data", async () => {
    const result = await geocodeCities(["Tokyo"], undefined);

    expect(result).toEqual({
      city: ["Tokyo"],
      locations: [],
    });
  });

  test("reuses cached locations when city list is unchanged", async () => {
    const old: MetadataEntry = {
      file: "2024/test",
      hash: "abc",
      city: ["Tokyo", "Osaka"],
      locations: [
        { latitude: 35.6762, longitude: 139.6503 },
        { latitude: 34.6937, longitude: 135.5023 },
      ],
    };

    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);

    const result = await geocodeCities(["Tokyo", "Osaka"], "test-key", old);

    expect(result).toEqual({
      city: old.city,
      locations: old.locations,
    });
    expect(fetchMock).not.toHaveBeenCalled();
  });

  test("fetches coordinates for each city", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn((url: string) => {
        const address = new URL(url).searchParams.get("address");
        if (address === "Tokyo") {
          return Promise.resolve({
            json: () =>
              Promise.resolve({
                results: [{ geometry: { location: { lat: 35.6762, lng: 139.6503 } } }],
              }),
          });
        }
        if (address === "Osaka") {
          return Promise.resolve({
            json: () =>
              Promise.resolve({
                results: [{ geometry: { location: { lat: 34.6937, lng: 135.5023 } } }],
              }),
          });
        }
        return Promise.resolve({ json: () => Promise.resolve({ results: [] }) });
      }),
    );

    const result = await geocodeCities(["Tokyo", "Osaka"], "test-key");

    expect(result).toEqual({
      city: ["Tokyo", "Osaka"],
      locations: [
        { latitude: 35.6762, longitude: 139.6503 },
        { latitude: 34.6937, longitude: 135.5023 },
      ],
    });
  });

  test("skips cities with empty geocode results", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          json: () => Promise.resolve({ results: [] }),
        }),
      ),
    );

    const result = await geocodeCities(["Unknown City"], "test-key");

    expect(result).toEqual({
      city: ["Unknown City"],
      locations: [],
    });
  });

  test("continues when fetch throws", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.reject(new Error("network down"))),
    );

    const result = await geocodeCities(["Tokyo"], "test-key");

    expect(result).toEqual({
      city: ["Tokyo"],
      locations: [],
    });
  });
});

describe("geocodeWithNominatim & geocodeCity (GON-521)", () => {
  beforeEach(() => {
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  test("fetches coordinates from Nominatim with a User-Agent header", async () => {
    const fetchMock = vi.fn(() =>
      Promise.resolve({
        ok: true,
        json: () => Promise.resolve([{ lat: "48.2083537", lon: "16.3725042" }]),
      }),
    );
    vi.stubGlobal("fetch", fetchMock);

    const loc = await geocodeWithNominatim("Vienna, Austria");

    expect(loc).toEqual({ latitude: 48.2083537, longitude: 16.3725042 });
    expect(fetchMock).toHaveBeenCalledWith(
      `${NOMINATIM_ENDPOINT}?q=Vienna%2C%20Austria&format=json&limit=1`,
      { headers: { "User-Agent": NOMINATIM_USER_AGENT, Accept: "application/json" } },
    );
  });

  test("returns undefined on Nominatim HTTP errors or invalid coordinates", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: false, status: 429, json: () => Promise.resolve([]) })),
    );
    expect(await geocodeWithNominatim("Budapest, Hungary")).toBeUndefined();

    vi.stubGlobal(
      "fetch",
      vi.fn(() => Promise.resolve({ ok: true, json: () => Promise.resolve([{ lat: "", lon: "" }]) })),
    );
    expect(await geocodeWithNominatim("Budapest, Hungary")).toBeUndefined();
  });

  test("geocodeCity uses Nominatim when googleApiKey is unset", async () => {
    const beforeNominatim = vi.fn();
    vi.stubGlobal(
      "fetch",
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve([{ lat: "47.4818490", lon: "19.1449053" }]),
        }),
      ),
    );

    const result = await geocodeCity("Budapest, Hungary", { beforeNominatim });

    expect(beforeNominatim).toHaveBeenCalledTimes(1);
    expect(result).toEqual({
      location: { latitude: 47.481849, longitude: 19.1449053 },
      provider: "nominatim",
    });
  });

  test("geocodeCity prefers Google when key is set and falls back to Nominatim if Google returns no result", async () => {
    const fetchMock = vi.fn((url: string) => {
      if (url.includes("maps.googleapis.com")) {
        return Promise.resolve({ ok: true, json: () => Promise.resolve({ status: "ZERO_RESULTS", results: [] }) });
      }
      return Promise.resolve({
        ok: true,
        json: () => Promise.resolve([{ lat: "48.2083537", lon: "16.3725042" }]),
      });
    });
    vi.stubGlobal("fetch", fetchMock);

    const result = await geocodeCity("Vienna, Austria", { googleApiKey: "test-key" });

    expect(result).toEqual({
      location: { latitude: 48.2083537, longitude: 16.3725042 },
      provider: "nominatim",
    });
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});
