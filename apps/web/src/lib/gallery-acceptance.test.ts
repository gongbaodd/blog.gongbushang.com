// @ts-expect-error -- @types/jsdom is not installed; typed minimally below for astro check
import { JSDOM as RawJSDOM } from "jsdom";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { ALL_ROUTE_HREF, ROUTES } from "@/src/consts";
import GalleryCalendar from "@/src/components/GalleryCalendar";
import MantineFooter from "@/src/footer/MantineFooter";
import {
  buildGalleryCalendar,
  galleryTargetKey,
  type GalleryCalendarDocTarget,
} from "@/src/lib/gallery";
import { resolveGalleryDocDateInfo } from "@/src/lib/gallery-doc";
import { legacy, type GalleryEntry } from "@/src/lib/legacy-data";

interface MinimalDomWindow {
  document: Document;
  HTMLElement: typeof HTMLElement;
  Element: typeof Element;
  Node: typeof Node;
  MouseEvent: typeof MouseEvent;
  KeyboardEvent: typeof KeyboardEvent;
  Event: typeof Event;
  getComputedStyle: typeof getComputedStyle;
  matchMedia: (query: string) => {
    matches: boolean;
    media: string;
    onchange: null;
    addListener: () => void;
    removeListener: () => void;
    addEventListener: () => void;
    removeEventListener: () => void;
    dispatchEvent: () => boolean;
  };
  ResizeObserver: new () => {
    observe: () => void;
    unobserve: () => void;
    disconnect: () => void;
  };
  requestAnimationFrame: (cb: FrameRequestCallback) => number;
  cancelAnimationFrame: (id: number) => void;
  scrollTo: () => void;
  close: () => void;
}

const JSDOM = RawJSDOM as new (
  html: string,
  opts?: { url?: string },
) => { window: MinimalDomWindow };

const WEB_ROOT = resolve(import.meta.dirname, "../..");

function buildLegacyPodcastMap(): Map<string, string> {
  return new Map(legacy.podcast.map((ep) => [ep.id, ep.pubDate]));
}

function buildLegacyTargets(): Map<string, GalleryCalendarDocTarget> {
  const targets = new Map<string, GalleryCalendarDocTarget>();
  for (const ep of legacy.podcast) {
    targets.set(galleryTargetKey({ kind: "podcast", id: ep.id }), {
      kind: "podcast",
      href: `/podcast/${encodeURIComponent(ep.id)}/`,
      title: ep.title,
    });
  }
  for (const g of legacy.gallery) {
    const info = resolveGalleryDocDateInfo(g.doc, () => undefined);
    if (info?.parsed.kind === "post") {
      const { year, month, day, slug } = info.parsed;
      targets.set(galleryTargetKey(info.parsed), {
        kind: "post",
        href: `/${year}/${month}/${day}/${slug}/`,
        title: slug,
      });
    }
  }
  return targets;
}

describe.skipIf(legacy.gallery.length === 0)(
  "gallery acceptance against real legacy-data.json (GON-512)",
  () => {
    it("flattens all 76 entries into 12 months / 366 days with one-image-or-null per MM-DD and deterministic collision winners", () => {
      const podcastPubDates = buildLegacyPodcastMap();
      const opts = {
        podcastPubDates,
        traceFiles: legacy.traceFiles,
        placeholderTraceFiles: legacy.placeholderTraceFiles,
        targets: buildLegacyTargets(),
      };

      const calendar = buildGalleryCalendar(legacy.gallery, opts);
      const reversed = buildGalleryCalendar([...legacy.gallery].reverse(), opts);

      expect(legacy.gallery).toHaveLength(76);
      expect(calendar).toHaveLength(12);

      const allDays = calendar.flatMap((m) => m.days);
      expect(allDays).toHaveLength(366);
      expect(calendar[1]!.days).toHaveLength(29);

      const occupied = allDays.filter((d) => d.image !== null);
      const empty = allDays.filter((d) => d.image === null);
      // 76 entries across 63 unique MM-DD slots (8 colliding MM-DDs)
      expect(occupied).toHaveLength(63);
      expect(empty).toHaveLength(303);

      // Reversed input order must pick identical winners for every single day
      expect(reversed.flatMap((m) => m.days).map((d) => d.image?.id ?? null)).toEqual(
        allDays.map((d) => d.image?.id ?? null),
      );

      const byMonthDay = new Map(allDays.map((d) => [d.monthDay, d]));

      // Entry id != doc date: 10/18/koktokay has doc /2020/10/26/..., leaving 10-18 empty
      expect(byMonthDay.get("10-18")?.image).toBeNull();
      // 7-way collision on 10-26 resolves to newest addedAt (10/26/turku)
      expect(byMonthDay.get("10-26")?.image?.id).toBe("10/26/turku");

      // Podcast entry 10/30/helsinki resolves to 2026-10-29 in Europe/Tallinn and wins 10-29 over 10/29/beijing
      const oct29 = byMonthDay.get("10-29")?.image;
      expect(oct29).toMatchObject({
        id: "10/30/helsinki",
        doc: "/podcast/ep-e3rbr0g",
        dateText: "2026-10-29",
        target: {
          kind: "podcast",
          href: "/podcast/ep-e3rbr0g/",
        },
      });
      expect(byMonthDay.get("10-30")?.image).toBeNull();

      // Placeholder trace falls back to lqipUrl; real trace uses traceUrl
      const nov25 = byMonthDay.get("11-25")?.image;
      expect(nov25?.id).toBe("11/25/beijing");
      expect(nov25?.heroImage.traceUrl).toBeUndefined();
      expect(nov25?.heroImage.lqipUrl).toContain("w_48,e_blur:1000");

      const aug26 = byMonthDay.get("08-26")?.image;
      expect(aug26?.id).toBe("08/26/jinghong");
      expect(aug26?.heroImage.traceUrl).toBe("/api/gallery/trace/08-26-jinghong.svg");
      expect(aug26?.heroImage.lqipUrl).toBeUndefined();

      for (const day of occupied) {
        expect(day.image!.heroImage.url).toContain("f_auto,q_auto");
      }
    });
  },
);

describe("gallery Europe/Tallinn timezone boundaries (GON-512)", () => {
  const cases = [
    {
      name: "winter UTC+2 just before Tallinn midnight",
      pubDate: "2026-10-29T21:59:59Z",
      expectedYmd: "2026-10-29",
      expectedMonthDay: "10-29",
    },
    {
      name: "winter UTC+2 at Tallinn midnight rollover",
      pubDate: "2026-10-29T22:00:00Z",
      expectedYmd: "2026-10-30",
      expectedMonthDay: "10-30",
    },
    {
      name: "summer DST UTC+3 just before Tallinn midnight",
      pubDate: "2026-08-26T20:59:59Z",
      expectedYmd: "2026-08-26",
      expectedMonthDay: "08-26",
    },
    {
      name: "summer DST UTC+3 at Tallinn midnight rollover",
      pubDate: "2026-08-26T21:00:00Z",
      expectedYmd: "2026-08-27",
      expectedMonthDay: "08-27",
    },
    {
      name: "leap-year Feb 28 -> Feb 29 rollover in Tallinn",
      pubDate: "2024-02-28T22:00:00Z",
      expectedYmd: "2024-02-29",
      expectedMonthDay: "02-29",
    },
    {
      name: "non-leap Feb 28 -> Mar 01 rollover in Tallinn",
      pubDate: "2026-02-28T22:00:00Z",
      expectedYmd: "2026-03-01",
      expectedMonthDay: "03-01",
    },
    {
      name: "year-end Dec 31 -> Jan 01 rollover in Tallinn",
      pubDate: "2026-12-31T22:00:00Z",
      expectedYmd: "2027-01-01",
      expectedMonthDay: "01-01",
    },
  ] as const;

  it.each(cases)(
    "places podcast entry by $name ($pubDate -> $expectedMonthDay)",
    ({ pubDate, expectedYmd, expectedMonthDay }) => {
      const entry: GalleryEntry = {
        id: "tz/boundary/ep",
        file: "tz/boundary/ep",
        hash: "h",
        image: "https://res.cloudinary.com/demo/image/upload/v1/tz.jpg",
        doc: "/podcast/tz-ep",
      };

      const calendar = buildGalleryCalendar([entry], {
        podcastPubDates: new Map([["tz-ep", pubDate]]),
      });

      const allDays = calendar.flatMap((m) => m.days);
      const occupied = allDays.filter((d) => d.image !== null);
      expect(occupied).toHaveLength(1);
      expect(occupied[0]!.monthDay).toBe(expectedMonthDay);
      expect(occupied[0]!.image?.dateText).toBe(expectedYmd);
    },
  );
});

describe("gallery /gallery UI & static route acceptance (GON-512)", () => {
  let dom: { window: MinimalDomWindow };
  let container: HTMLElement;
  let root: Root;

  beforeEach(() => {
    dom = new JSDOM("<!doctype html><html><body></body></html>", {
      url: "https://growgen.xyz/gallery/",
    });
    const win = dom.window;

    win.matchMedia = (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => false,
    });
    win.ResizeObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
    win.requestAnimationFrame = (cb) => setTimeout(() => cb(Date.now()), 0) as unknown as number;
    win.cancelAnimationFrame = (id) => clearTimeout(id);
    win.scrollTo = () => {};

    Object.assign(globalThis, {
      window: win,
      document: win.document,
      HTMLElement: win.HTMLElement,
      Element: win.Element,
      Node: win.Node,
      MouseEvent: win.MouseEvent,
      KeyboardEvent: win.KeyboardEvent,
      Event: win.Event,
      getComputedStyle: win.getComputedStyle.bind(win),
      matchMedia: win.matchMedia,
      ResizeObserver: win.ResizeObserver,
      requestAnimationFrame: win.requestAnimationFrame,
      cancelAnimationFrame: win.cancelAnimationFrame,
      IS_REACT_ACT_ENVIRONMENT: true,
    });

    container = win.document.createElement("div");
    win.document.body.appendChild(container);
    root = createRoot(container);
  });

  afterEach(async () => {
    await act(async () => {
      root.unmount();
    });
    dom.window.close();
  });

  it("keeps empty day cells non-interactive on click and omits broken links when target is absent", async () => {
    const entries: GalleryEntry[] = [
      ...(legacy.gallery.length > 0 ? legacy.gallery : []),
      {
        id: "04/01/missing-target",
        file: "04/01/missing-target",
        hash: "h-missing",
        image: "https://res.cloudinary.com/demo/image/upload/v1/missing-target.jpg",
        doc: "/2023/04/01/unpublished-story",
        colorSet: { bgColor: "#112233", titleColor: "--mantine-color-white" },
        addedAt: "2026-12-01T00:00:00.000Z",
      },
    ];

    const months = buildGalleryCalendar(entries, {
      podcastPubDates: buildLegacyPodcastMap(),
      traceFiles: legacy.traceFiles,
      placeholderTraceFiles: legacy.placeholderTraceFiles,
      // Intentionally omit 2023/04/01/unpublished-story from targets
      targets: buildLegacyTargets(),
    });

    await act(async () => {
      root.render(createElement(GalleryCalendar, { months }));
    });

    // Empty cell click must not open any dialog
    const emptyCell = container.querySelector('[data-gallery-day="01-01"][data-empty="true"]');
    expect(emptyCell?.tagName).toBe("DIV");
    await act(async () => {
      emptyCell?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(document.body.querySelector('[role="dialog"]')).toBeNull();

    // Populated day without target opens modal without any <a> link
    const missingTargetBtn = container.querySelector(
      '[data-gallery-day="04-01"]',
    ) as HTMLButtonElement | null;
    expect(missingTargetBtn?.tagName).toBe("BUTTON");
    await act(async () => {
      missingTargetBtn!.click();
    });

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelector("[data-gallery-modal-month-day]")?.textContent).toBe("04-01");
    expect(dialog?.querySelector("[data-gallery-modal-date]")?.textContent).toBe("2023-04-01");
    expect(dialog?.querySelector("[data-gallery-modal-link]")).toBeNull();
    expect(dialog?.querySelector("a")).toBeNull();
  });

  it.skipIf(legacy.gallery.length === 0)(
    "renders real 63/366 flattened gallery, opens podcast modal on 10-29, and closes on Escape",
    async () => {
      const months = buildGalleryCalendar(legacy.gallery, {
        podcastPubDates: buildLegacyPodcastMap(),
        traceFiles: legacy.traceFiles,
        placeholderTraceFiles: legacy.placeholderTraceFiles,
        targets: buildLegacyTargets(),
      });

      await act(async () => {
        root.render(createElement(GalleryCalendar, { months }));
      });

      expect(container.querySelector("[data-gallery-summary]")?.textContent).toContain("63 / 366");
      expect(container.querySelectorAll('[data-gallery-day][data-empty="false"]')).toHaveLength(63);
      expect(container.querySelectorAll('[data-gallery-day][data-empty="true"]')).toHaveLength(303);

      const oct29Btn = container.querySelector('[data-gallery-day="10-29"]') as HTMLButtonElement;
      await act(async () => {
        oct29Btn.click();
      });

      const dialog = document.body.querySelector('[role="dialog"]');
      expect(dialog).not.toBeNull();
      expect(dialog?.querySelector("[data-gallery-modal-date]")?.textContent).toBe("2026-10-29");
      const link = dialog?.querySelector("[data-gallery-modal-link]") as HTMLAnchorElement | null;
      expect(link?.getAttribute("href")).toBe("/podcast/ep-e3rbr0g/");
      expect(link?.textContent).toContain("Open podcast episode");

      await act(async () => {
        dialog!.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
      });
      // Wait for Mantine Modal exit transition
      await act(async () => {
        await new Promise((r) => setTimeout(r, 250));
      });
      expect(document.body.querySelector('[role="dialog"]')).toBeNull();
    },
  );

  it("declares static prerender for /gallery, registers parity/hydration routes, and links /gallery in footer without altering top nav", async () => {
    const galleryAstro = readFileSync(resolve(WEB_ROOT, "src/pages/gallery.astro"), "utf8");
    expect(galleryAstro).toMatch(/^\s*export\s+const\s+prerender\s*=\s*true\b/m);
    expect(galleryAstro).not.toMatch(/\bnoindex\b/i);

    const parityAllowExtra = readFileSync(
      resolve(WEB_ROOT, "tests/parity-allow-extra.txt"),
      "utf8",
    );
    expect(parityAllowExtra.split(/\r?\n/)).toContain("/gallery/");

    const hydrationRoutes = readFileSync(resolve(WEB_ROOT, "tests/hydration-routes.txt"), "utf8");
    expect(hydrationRoutes.split(/\r?\n/)).toContain("/gallery/");

    // Top nav stays untouched (5 legacy routes)
    expect(ALL_ROUTE_HREF).toHaveLength(5);
    expect(ROUTES.map((r) => r.href)).toEqual(["/", "/all", "/lab", "/world", "/year"]);

    // Footer includes /gallery link
    await act(async () => {
      root.render(createElement(MantineFooter, {}));
    });
    const galleryLink = container.querySelector('a[href="/gallery"]') as HTMLAnchorElement | null;
    expect(galleryLink).not.toBeNull();
    expect(galleryLink?.textContent?.trim()).toBe("Gallery");
  });
});
