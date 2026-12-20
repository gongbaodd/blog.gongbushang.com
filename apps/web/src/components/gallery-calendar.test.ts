// @ts-expect-error -- @types/jsdom is not installed; typed minimally below for astro check
import { JSDOM as RawJSDOM } from "jsdom";
import { act, createElement } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { buildGalleryCalendar } from "@/src/lib/gallery";
import type { GalleryEntry } from "@/src/lib/legacy-data";
import GalleryCalendar from "./GalleryCalendar";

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

const SAMPLE_ENTRIES: GalleryEntry[] = [
  {
    id: "02/29/leap",
    file: "02/29/leap",
    hash: "h1",
    image: "https://res.cloudinary.com/demo/image/upload/v1/leap.jpg",
    doc: "/2020/02/29/leap-post",
    colorSet: { bgColor: "#224466", titleColor: "--mantine-color-white" },
    addedAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "10/30/helsinki",
    file: "10/30/helsinki",
    hash: "h2",
    image: "https://res.cloudinary.com/demo/image/upload/v1/helsinki.jpg",
    doc: "/podcast/ep-e3rbr0g",
    colorSet: { bgColor: "#664422", titleColor: "--mantine-color-white" },
    addedAt: "2026-11-02T00:00:00.000Z",
  },
  {
    id: "05/01/orphan",
    file: "05/01/orphan",
    hash: "h3",
    image: "https://res.cloudinary.com/demo/image/upload/v1/orphan.jpg",
    doc: "/2022/05/01/unpublished-post",
    colorSet: { bgColor: "#113322", titleColor: "--mantine-color-white" },
    addedAt: "2026-05-01T00:00:00.000Z",
  },
];

describe("GalleryCalendar component (GON-512)", () => {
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

  function makeMonths() {
    return buildGalleryCalendar(SAMPLE_ENTRIES, {
      podcastPubDates: new Map([["ep-e3rbr0g", "Thu, 29 Oct 2026 16:12:13 GMT"]]),
      traceFiles: ["02-29-leap.svg", "10-30-helsinki.svg"],
      placeholderTraceFiles: ["10-30-helsinki.svg"],
      targets: new Map([
        [
          "post:2020/02/29/leap-post",
          { kind: "post", href: "/2020/02/29/leap-post/", title: "Leap Day Story" },
        ],
        [
          "podcast:ep-e3rbr0g",
          { kind: "podcast", href: "/podcast/ep-e3rbr0g/", title: "Helsinki Episode" },
        ],
      ]),
    });
  }

  it("renders 12 months, 366 day cells including Feb 29, non-interactive empty cells, and interactive populated cells", async () => {
    await act(async () => {
      root.render(createElement(GalleryCalendar, { months: makeMonths() }));
    });

    const monthEls = container.querySelectorAll("[data-gallery-month]");
    expect(monthEls).toHaveLength(12);

    const dayCells = container.querySelectorAll("[data-gallery-day]");
    expect(dayCells).toHaveLength(366);

    const summary = container.querySelector("[data-gallery-summary]");
    expect(summary?.textContent).toContain("3 / 366");

    // Empty day is a non-interactive div
    const emptyJan01 = container.querySelector('[data-gallery-day="01-01"]');
    expect(emptyJan01?.tagName).toBe("DIV");
    expect(emptyJan01?.getAttribute("data-empty")).toBe("true");
    expect(emptyJan01?.querySelector("button, a")).toBeNull();

    // Populated Feb 29 is an interactive button with trace placeholder + optimized image
    const feb29Btn = container.querySelector(
      '[data-gallery-day="02-29"]',
    ) as HTMLButtonElement | null;
    expect(feb29Btn?.tagName).toBe("BUTTON");
    expect(feb29Btn?.type).toBe("button");
    expect(feb29Btn?.getAttribute("data-empty")).toBe("false");
    expect(feb29Btn?.style.backgroundImage).toContain("/api/gallery/trace/02-29-leap.svg");
    const feb29Img = feb29Btn?.querySelector("img");
    expect(feb29Img?.getAttribute("src")).toContain("f_auto,q_auto");
  });

  it("opens an enlarged modal with date badges and post/podcast link when clicking a populated day cell", async () => {
    await act(async () => {
      root.render(createElement(GalleryCalendar, { months: makeMonths() }));
    });

    const feb29Btn = container.querySelector('[data-gallery-day="02-29"]') as HTMLButtonElement;
    await act(async () => {
      feb29Btn.click();
    });

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain("Leap Day Story");
    expect(dialog?.querySelector("[data-gallery-modal-month-day]")?.textContent).toBe("02-29");
    expect(dialog?.querySelector("[data-gallery-modal-date]")?.textContent).toBe("2020-02-29");

    const link = dialog?.querySelector("[data-gallery-modal-link]") as HTMLAnchorElement | null;
    expect(link).not.toBeNull();
    expect(link?.getAttribute("href")).toBe("/2020/02/29/leap-post/");
    expect(link?.textContent).toContain("Open post");

    // Close via modal close button, then open podcast cell
    const closeBtn = dialog?.querySelector(
      "button.mantine-Modal-close",
    ) as HTMLButtonElement | null;
    expect(closeBtn).not.toBeNull();
    await act(async () => {
      closeBtn!.click();
    });

    const oct29Btn = container.querySelector('[data-gallery-day="10-29"]') as HTMLButtonElement;
    await act(async () => {
      oct29Btn.click();
    });

    const podDialog = document.body.querySelector('[role="dialog"]');
    expect(podDialog?.textContent).toContain("Helsinki Episode");
    expect(podDialog?.querySelector("[data-gallery-modal-date]")?.textContent).toBe("2026-10-29");
    const podLink = podDialog?.querySelector(
      "[data-gallery-modal-link]",
    ) as HTMLAnchorElement | null;
    expect(podLink?.getAttribute("href")).toBe("/podcast/ep-e3rbr0g/");
    expect(podLink?.textContent).toContain("Open podcast episode");
  });

  it("omits the target link in the modal when target is undefined", async () => {
    await act(async () => {
      root.render(createElement(GalleryCalendar, { months: makeMonths() }));
    });

    const may01Btn = container.querySelector('[data-gallery-day="05-01"]') as HTMLButtonElement;
    await act(async () => {
      may01Btn.click();
    });

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.querySelector("[data-gallery-modal-month-day]")?.textContent).toBe("05-01");
    expect(dialog?.querySelector("[data-gallery-modal-date]")?.textContent).toBe("2022-05-01");
    expect(dialog?.querySelector("[data-gallery-modal-link]")).toBeNull();
    expect(dialog?.querySelector("a")).toBeNull();
    expect(dialog?.querySelector("img")?.getAttribute("src")).toContain("orphan.jpg");
  });
});
