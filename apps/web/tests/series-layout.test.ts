import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { JSDOM } from "jsdom";
import postcss from "postcss";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import tailwindcss from "tailwindcss";
import { describe, expect, it } from "vitest";
import { GridWithMenu } from "@/src/components/GridWithMenu";
import { SeriesHeader } from "@/src/components/SeriesHeader";
import { FILTER_ENTRY } from "@/src/consts-list";
import { toClientPost, type ListEntry } from "@/src/lib/listing-core";
import BlogPlock from "@/src/masonry/BlogPlock";
import { DIST_CLIENT } from "./built-paths";

const WEB_ROOT = fileURLToPath(new URL("..", import.meta.url));

function makeFixtureEntries(): ListEntry[] {
  return [
    {
      id: "2026/11/01/series-part-one",
      title: "Series Part One",
      date: new Date("2026-11-01T12:00:00Z"),
      data: {
        category: "tech",
        tag: ["architecture"],
        series: { slug: "test-series", name: "Test Series", number: 1 },
      },
    },
    {
      id: "2026/11/08/series-part-two",
      title: "Series Part Two",
      date: new Date("2026-11-08T12:00:00Z"),
      data: {
        category: "tech",
        tag: ["testing"],
        series: { slug: "test-series", name: "Test Series", number: 2 },
      },
    },
  ];
}

function renderSeriesGridColumn(options: { heading: string; intro?: string; filter: string }) {
  const posts = makeFixtureEntries().map((entry, idx) =>
    toClientPost(entry, `Excerpt for part ${idx + 1}`),
  );
  const gridContent = createElement(
    "div",
    { className: "flex w-full min-w-0 flex-col gap-6", "data-series-column": true },
    createElement(SeriesHeader, { heading: options.heading, intro: options.intro }),
    createElement(
      "div",
      { className: "w-full min-w-0", "data-series-grid": true },
      createElement(BlogPlock, {
        totalCount: posts.length,
        initialPosts: posts,
        entryType: FILTER_ENTRY.SERIES,
        filter: options.filter,
      }),
    ),
  );

  const html = renderToString(
    createElement(GridWithMenu, {
      menuCol: { base: 12, md: 1.2 },
      contentCol: { base: 12, md: 10.8 },
      gridContent,
    }),
  );

  const dom = new JSDOM(html);
  return { html, dom, document: dom.window.document, Node: dom.window.Node };
}

function collectHtmlFiles(dir: string): string[] {
  if (!existsSync(dir)) return [];
  const results: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) results.push(...collectHtmlFiles(full));
    else if (entry.isFile() && entry.name.endsWith(".html")) results.push(full);
  }
  return results.sort();
}

describe("series page column layout (GON-502)", () => {
  describe("runtime DOM-order integration (GridWithMenu + SeriesHeader + BlogPlock)", () => {
    it("renders Title -> Description -> post grid in strict vertical column order", () => {
      const { document, Node } = renderSeriesGridColumn({
        heading: "Test Series",
        intro: "First paragraph of series intro.\nSecond paragraph of series intro.",
        filter: "test-series-with-intro",
      });

      const column = document.querySelector("[data-series-column]");
      const header = document.querySelector("header[data-series-header]");
      const title = document.querySelector("h1[data-series-title]");
      const description = document.querySelector("p[data-series-description]");
      const grid = document.querySelector("[data-series-grid]");

      expect(column).not.toBeNull();
      expect(header).not.toBeNull();
      expect(title).not.toBeNull();
      expect(description).not.toBeNull();
      expect(grid).not.toBeNull();

      for (const cls of ["flex", "w-full", "min-w-0", "flex-col", "gap-6"]) {
        expect(column!.classList.contains(cls)).toBe(true);
      }

      expect(Array.from(column!.children)).toEqual([header, grid]);
      expect(
        title!.compareDocumentPosition(description!) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).not.toBe(0);
      expect(
        description!.compareDocumentPosition(grid!) & Node.DOCUMENT_POSITION_FOLLOWING,
      ).not.toBe(0);

      expect(title!.textContent).toBe("Test Series");
      expect(description!.textContent).toBe(
        "First paragraph of series intro.\nSecond paragraph of series intro.",
      );
      expect(grid!.textContent).toContain("Series Part One");
      expect(grid!.textContent).toContain("Series Part Two");
      expect(grid!.querySelector('a[href="/2026/11/01/series-part-one"]')).not.toBeNull();
    });

    it("degrades cleanly to Title -> post grid when series description is omitted", () => {
      const { document, Node } = renderSeriesGridColumn({
        heading: "No Intro Series",
        intro: undefined,
        filter: "test-series-without-intro",
      });

      const column = document.querySelector("[data-series-column]");
      const header = document.querySelector("header[data-series-header]");
      const title = document.querySelector("h1[data-series-title]");
      const description = document.querySelector("p[data-series-description]");
      const grid = document.querySelector("[data-series-grid]");

      expect(column).not.toBeNull();
      expect(header).not.toBeNull();
      expect(title).not.toBeNull();
      expect(description).toBeNull();
      expect(grid).not.toBeNull();

      expect(Array.from(column!.children)).toEqual([header, grid]);
      expect(title!.compareDocumentPosition(grid!) & Node.DOCUMENT_POSITION_FOLLOWING).not.toBe(0);
      expect(grid!.textContent).toContain("Series Part One");
    });
  });

  describe("template structure & caller isolation", () => {
    it("BlogListPage.astro uses separate hasHeader / !hasHeader slot branches with SeriesHeader before BlogPlock", () => {
      const template = readFileSync(join(WEB_ROOT, "src/components/BlogListPage.astro"), "utf8");

      expect(template).toContain('import { SeriesHeader } from "./SeriesHeader";');
      expect(template).toMatch(/hasHeader\s*=\s*Boolean\(/);
      expect(template).toMatch(/\{\s*hasHeader\s*&&\s*\(/);
      expect(template).toMatch(/\{\s*!hasHeader\s*&&\s*\(/);

      const hasHeaderIdx = template.search(/\{\s*hasHeader\s*&&\s*\(/);
      const notHasHeaderIdx = template.search(/\{\s*!hasHeader\s*&&\s*\(/);
      expect(hasHeaderIdx).toBeGreaterThan(-1);
      expect(notHasHeaderIdx).toBeGreaterThan(hasHeaderIdx);

      const headerBranch = template.slice(hasHeaderIdx, notHasHeaderIdx);
      expect(headerBranch).toContain('slot="gridContent"');
      expect(headerBranch).toContain("data-series-column");
      expect(headerBranch).toContain("flex-col");
      expect(headerBranch).toContain("min-w-0");
      expect(headerBranch).toContain("gap-6");

      const seriesHeaderPos = headerBranch.indexOf("<SeriesHeader");
      const seriesGridPos = headerBranch.indexOf("data-series-grid");
      const blogPlockInHeaderPos = headerBranch.indexOf("<BlogPlock");
      expect(seriesHeaderPos).toBeGreaterThan(-1);
      expect(seriesGridPos).toBeGreaterThan(seriesHeaderPos);
      expect(blogPlockInHeaderPos).toBeGreaterThan(seriesGridPos);

      const fallbackBranch = template.slice(notHasHeaderIdx);
      expect(fallbackBranch).toContain("<BlogPlock");
      expect(fallbackBranch).toContain('slot="gridContent"');
      expect(fallbackBranch).not.toContain("SeriesHeader");
      expect(fallbackBranch).not.toContain("data-series-column");
      expect(fallbackBranch).not.toContain("data-series-grid");
    });

    it("series/[filter].astro passes heading, intro, and existing GON-493 SEO/content/grid props", () => {
      const seriesPage = readFileSync(join(WEB_ROOT, "src/pages/series/[filter].astro"), "utf8");

      for (const prop of [
        "heading={displayName}",
        "intro={seriesMeta?.description}",
        "seo={seo}",
        "content={",
        "posts={posts}",
        "totalCount={posts.length}",
        "filter={filter!}",
        "entryType={FILTER_ENTRY.SERIES}",
      ]) {
        expect(seriesPage).toContain(prop);
      }
    });

    it.each([
      "src/pages/[filter].astro",
      "src/pages/year/[filter].astro",
      "src/pages/tag/[filter].astro",
      "src/pages/world/[city].astro",
      "src/pages/lab.astro",
    ])("non-series caller %s does not pass heading or intro to BlogListPage", (relPath) => {
      const source = readFileSync(join(WEB_ROOT, relPath), "utf8");
      expect(source).toContain("BlogListPage");
      expect(source).not.toMatch(/\bheading\s*=/);
      expect(source).not.toMatch(/\bintro\s*=/);
    });

    it("has no /series index page (src/pages/series.astro or src/pages/series/index.astro)", () => {
      expect(existsSync(join(WEB_ROOT, "src/pages/series.astro"))).toBe(false);
      expect(existsSync(join(WEB_ROOT, "src/pages/series/index.astro"))).toBe(false);
    });
  });

  describe("Tailwind CSS compilation", () => {
    it("emits all series header and column layout utilities from SeriesHeader.tsx and BlogListPage.astro", async () => {
      const tailwindConfigModule = (await import(
        new URL("../tailwind.config.mjs", import.meta.url).href
      )) as { default: Record<string, unknown> };

      const config = {
        ...tailwindConfigModule.default,
        content: [
          fileURLToPath(new URL("../src/components/SeriesHeader.tsx", import.meta.url)),
          fileURLToPath(new URL("../src/components/BlogListPage.astro", import.meta.url)),
        ],
      };

      const globalsPath = fileURLToPath(new URL("../src/styles/globals.css", import.meta.url));
      const globalsCss = readFileSync(globalsPath, "utf8");
      const result = await postcss([tailwindcss(config as never)]).process(globalsCss, {
        from: globalsPath,
      });

      const css = result.css;
      for (const selectorFragment of [
        ".flex",
        ".flex-col",
        ".gap-6",
        ".gap-2",
        ".px-4",
        ".md\\:px-0",
        ".whitespace-pre-line",
        ".break-words",
        ".max-w-3xl",
        ".text-\\[var\\(--mantine-color-dimmed\\)\\]",
      ]) {
        expect(css).toContain(selectorFragment);
      }
    });
  });

  const hasBuild = existsSync(DIST_CLIENT);

  describe.skipIf(!hasBuild)("built HTML layout verification (dist/client)", () => {
    it("renders [data-series-column] with Title -> (optional Description) -> BlogPlock on every /series/* page", () => {
      const seriesHtmlFiles = collectHtmlFiles(join(DIST_CLIENT, "series"));
      expect(seriesHtmlFiles.length).toBeGreaterThan(0);

      for (const htmlFile of seriesHtmlFiles) {
        const html = readFileSync(htmlFile, "utf8");
        const dom = new JSDOM(html);
        const { document, Node } = dom.window;

        const column = document.querySelector("[data-series-column]");
        const title = column?.querySelector("h1[data-series-title]") ?? null;
        const description = column?.querySelector("p[data-series-description]") ?? null;
        const gridIsland =
          column?.querySelector('[data-series-grid] astro-island[component-url*="BlogPlock"]') ??
          null;

        expect(column, `${htmlFile}: missing [data-series-column]`).not.toBeNull();
        expect(title, `${htmlFile}: missing h1[data-series-title]`).not.toBeNull();
        expect(
          gridIsland,
          `${htmlFile}: missing [data-series-grid] BlogPlock island`,
        ).not.toBeNull();

        if (description) {
          expect(
            title!.compareDocumentPosition(description) & Node.DOCUMENT_POSITION_FOLLOWING,
            `${htmlFile}: title must precede description`,
          ).not.toBe(0);
          expect(
            description.compareDocumentPosition(gridIsland!) & Node.DOCUMENT_POSITION_FOLLOWING,
            `${htmlFile}: description must precede BlogPlock`,
          ).not.toBe(0);
        } else {
          expect(
            title!.compareDocumentPosition(gridIsland!) & Node.DOCUMENT_POSITION_FOLLOWING,
            `${htmlFile}: title must precede BlogPlock`,
          ).not.toBe(0);
        }
      }
    });

    it("does not render series header/column markup on non-series list pages", () => {
      const candidateFiles: string[] = [];
      for (const exact of ["all/index.html", "tech/index.html", "lab/index.html"]) {
        const full = join(DIST_CLIENT, exact);
        if (existsSync(full)) candidateFiles.push(full);
      }
      for (const group of ["year", "tag", "world"]) {
        const first = collectHtmlFiles(join(DIST_CLIENT, group))[0];
        if (first) candidateFiles.push(first);
      }

      expect(candidateFiles.length).toBeGreaterThan(0);

      for (const htmlFile of candidateFiles) {
        const html = readFileSync(htmlFile, "utf8");
        const dom = new JSDOM(html);
        const { document } = dom.window;

        expect(
          document.querySelectorAll(
            "[data-series-column], [data-series-header], [data-series-title], [data-series-description]",
          ).length,
          `${htmlFile}: unexpected series layout elements`,
        ).toBe(0);
        expect(
          document.querySelector('astro-island[component-url*="BlogPlock"]'),
          `${htmlFile}: expected BlogPlock island`,
        ).not.toBeNull();
      }
    });
  });
});
