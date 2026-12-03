// GON-281: BlogCarousel lays out its header and carousel in a responsive CSS Grid so 4+ digit
// post counts ("View All 1000 Posts") stay side-by-side on desktop (>= 88em) without wrapping,
// stack cleanly below 88em, and leave non-titled carousels (e.g. PodcastDiscover) unaffected.
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import postcss from "postcss";
import { afterEach, describe, expect, it } from "vitest";
import PodcastDiscover from "@/src/components/PodcastDiscover";
import CustomMantineProvider from "@/src/stores/CustomMantineProvider";
import type { IPost } from "@/src/card/PostCard";
import type { IPodcastEpisode } from "@/src/stores/podcast";
import { Carousel, HistoryCarousel, LatestCarousel } from "./BlogCarousel";
import { $history } from "./history";
import { $latest, $totalCounts } from "./latest";

const samplePosts: IPost[] = [
  {
    id: "blog/2026/sample-1",
    href: "/2026/12/01/sample-1/",
    title: "Sample Post 1",
    date: new Date("2026-12-01T00:00:00Z"),
    dateText: "2026-12-01",
    excerpt: "Excerpt 1",
    data: {
      category: "blog",
      layout: "md",
      bgClass: "bg-1",
      bgColor: "#2c3e50",
      titleColor: "--mantine-color-white",
    },
  },
];

const sampleEpisodes: IPodcastEpisode[] = [
  {
    id: "ep-1",
    title: "Episode 1",
    link: "/podcast/ep-1",
    pubDate: "2026-12-01",
    duration: "30:00",
    summary: "Summary",
    colorSet: { bgColor: "#2c3e50", titleColor: "--mantine-color-white" },
  },
];

afterEach(() => {
  $latest.set([]);
  $totalCounts.set(0);
  $history.set([]);
});

describe("BlogCarousel layout structure (GON-281)", () => {
  it("renders LatestCarousel with grid layout and 4-digit / 5-digit post counts", () => {
    const html1000 = renderToString(
      createElement(LatestCarousel, { initialPosts: samplePosts, totalCount: 1000 }),
    );
    expect(html1000).toContain("Latest Posts");
    expect(html1000).toContain("View All 1000 Posts");
    expect(html1000).toContain("titledLayout");
    expect(html1000).toContain("header");
    expect(html1000).toContain("titled");

    const html10000 = renderToString(
      createElement(LatestCarousel, { initialPosts: samplePosts, totalCount: 10000 }),
    );
    expect(html10000).toContain("View All 10000 Posts");
    expect(html10000).toContain("titledLayout");
  });

  it("renders HistoryCarousel with the matching titled grid layout", () => {
    const html = renderToString(createElement(HistoryCarousel, { initialPosts: samplePosts }));
    expect(html).toContain("Time Machine");
    expect(html).toContain("View Archive");
    expect(html).toContain("titledLayout");
    expect(html).toContain("header");
    expect(html).toContain("titled");
  });

  it("leaves standalone Carousel and PodcastDiscover without titled layout classes", () => {
    const carouselHtml = renderToString(
      createElement(CustomMantineProvider, null, createElement(Carousel, { posts: samplePosts })),
    );
    expect(carouselHtml).toContain("carousel");
    expect(carouselHtml).not.toContain("titledLayout");
    expect(carouselHtml).not.toContain("titled");

    const podcastHtml = renderToString(
      createElement(PodcastDiscover, { episodes: sampleEpisodes }),
    );
    expect(podcastHtml).toContain("More to discover");
    expect(podcastHtml).toContain("carousel");
    expect(podcastHtml).not.toContain("titledLayout");
    expect(podcastHtml).not.toContain("titled");
  });
});

describe("BlogCarousel.module.css responsive grid rules (GON-281)", () => {
  const cssPath = fileURLToPath(new URL("./BlogCarousel.module.css", import.meta.url));
  const css = readFileSync(cssPath, "utf8");
  const root = postcss.parse(css);

  function declsFor(selector: string, mediaParams?: string): Record<string, string> {
    const result: Record<string, string> = {};
    root.walkRules((rule) => {
      if (rule.selector !== selector) return;
      const parentMedia =
        rule.parent?.type === "atrule" && rule.parent.name === "media"
          ? rule.parent.params
          : undefined;
      if (parentMedia !== mediaParams) return;
      rule.walkDecls((decl) => {
        result[decl.prop] = decl.value;
      });
    });
    return result;
  }

  it("does not hardcode a 12em width subtraction", () => {
    expect(css).not.toContain("12em");
    expect(css).not.toMatch(/calc\(\s*100%\s*-/);
  });

  it("stacks single-column with minmax(0, 1fr) and gap below 88em", () => {
    const base = declsFor(".titledLayout");
    expect(base.display).toBe("grid");
    expect(base["grid-template-columns"]).toBe("minmax(0, 1fr)");
    expect(base.gap).toBe("var(--mantine-spacing-md)");
  });

  it("lays out header and carousel side-by-side with stretch alignment at >= 88em", () => {
    const desktop = declsFor(".titledLayout", "screen and (min-width: 88em)");
    expect(desktop["grid-template-columns"]).toBe("auto minmax(0, 1fr)");
    expect(desktop["align-items"]).toBe("stretch");
  });

  it("allows .carousel.titled to shrink without overflowing its grid track", () => {
    const titled = declsFor(".carousel.titled");
    expect(titled["min-width"]).toBe("0");
    expect(titled["max-width"]).toBe("100%");
  });

  it("keeps base .carousel styling unaffected for non-titled callers", () => {
    const baseCarousel = declsFor(".carousel");
    expect(baseCarousel["border-radius"]).toBe("var(--mantine-radius-md)");
    expect(baseCarousel.flex).toBeUndefined();
    expect(baseCarousel["max-width"]).toBeUndefined();
  });
});
