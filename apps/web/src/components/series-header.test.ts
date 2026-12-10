// @ts-expect-error -- @types/jsdom is not installed; typed minimally below for astro check
import { JSDOM as RawJSDOM } from "jsdom";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { SeriesHeader, type ISeriesHeaderProps } from "./SeriesHeader";

interface MinimalJSDOM {
  window: {
    document: Document;
    Node: typeof Node;
  };
}

const JSDOM = RawJSDOM as new (html: string) => MinimalJSDOM;

function renderHeader(props: ISeriesHeaderProps) {
  const html = renderToString(createElement(SeriesHeader, props));
  const dom = new JSDOM(html);
  const { document, Node } = dom.window;
  return {
    html,
    document,
    Node,
    header: document.querySelector("header[data-series-header]"),
    title: document.querySelector("h1[data-series-title]"),
    description: document.querySelector("p[data-series-description]"),
  };
}

describe("SeriesHeader", () => {
  it("renders h1[data-series-title] before p[data-series-description] inside a flex-col header", () => {
    const { header, title, description, Node } = renderHeader({
      heading: "Compiler Notes",
      intro: "Step-by-step notes on parsing and type checking.",
    });

    expect(header).not.toBeNull();
    expect(title).not.toBeNull();
    expect(description).not.toBeNull();

    expect(header!.classList.contains("flex")).toBe(true);
    expect(header!.classList.contains("flex-col")).toBe(true);
    expect(header!.classList.contains("w-full")).toBe(true);
    expect(header!.classList.contains("gap-2")).toBe(true);

    expect(Array.from(header!.children)).toEqual([title, description]);
    expect(
      title!.compareDocumentPosition(description!) & Node.DOCUMENT_POSITION_FOLLOWING,
    ).not.toBe(0);
    expect(title!.textContent).toBe("Compiler Notes");
    expect(description!.textContent).toBe("Step-by-step notes on parsing and type checking.");
  });

  it("applies responsive alignment, wrapping, and readability classes and preserves multiline text", () => {
    const multilineIntro = "Line one of series intro.\n\nLine two with https://example.com/path";
    const { header, title, description } = renderHeader({
      heading: "Distributed Systems",
      intro: multilineIntro,
    });

    expect(header!.classList.contains("px-4")).toBe(true);
    expect(header!.classList.contains("md:px-0")).toBe(true);

    for (const cls of ["break-words", "text-2xl", "font-bold", "tracking-tight", "sm:text-3xl"]) {
      expect(title!.classList.contains(cls)).toBe(true);
    }

    for (const cls of [
      "max-w-3xl",
      "whitespace-pre-line",
      "break-words",
      "text-sm",
      "leading-relaxed",
      "text-[var(--mantine-color-dimmed)]",
      "sm:text-base",
    ]) {
      expect(description!.classList.contains(cls)).toBe(true);
    }

    expect(description!.textContent).toBe(multilineIntro);
  });

  it.each([undefined, "", "   \n\t  "])(
    "degrades cleanly when intro is %j: renders title and omits description",
    (intro) => {
      const { header, title, description, document } = renderHeader({
        heading: "Travelogue",
        intro,
      });

      expect(header).not.toBeNull();
      expect(title).not.toBeNull();
      expect(title!.textContent).toBe("Travelogue");
      expect(description).toBeNull();
      expect(document.querySelector("p")).toBeNull();
    },
  );

  it("trims heading and intro and returns null when both are empty or whitespace-only", () => {
    const trimmed = renderHeader({
      heading: "  Weekly Digest  ",
      intro: "\n  First line\nSecond line  \t",
    });
    expect(trimmed.title!.textContent).toBe("Weekly Digest");
    expect(trimmed.description!.textContent).toBe("First line\nSecond line");

    for (const emptyProps of [
      {},
      { heading: undefined, intro: undefined },
      { heading: "", intro: "" },
      { heading: "   \n  ", intro: "\t   " },
    ]) {
      const empty = renderHeader(emptyProps);
      expect(empty.html).toBe("");
      expect(empty.header).toBeNull();
    }

    const introOnly = renderHeader({ heading: "   ", intro: "  Description only  " });
    expect(introOnly.header).not.toBeNull();
    expect(introOnly.title).toBeNull();
    expect(introOnly.description!.textContent).toBe("Description only");
  });
});
