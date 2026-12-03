import { describe, expect, it } from "vitest";
import { isValidGalleryDoc, parseGalleryDoc } from "./gallery-doc";

describe("gallery-doc (GON-277)", () => {
  it("parses valid post doc paths with or without a trailing slash", () => {
    expect(parseGalleryDoc("/2020/08/26/jinghong")).toEqual({
      kind: "post",
      year: "2020",
      month: "08",
      day: "26",
      slug: "jinghong",
    });
    expect(parseGalleryDoc("/2017/11/25/its-not-a-particularly-worthwhile-qin-and-han-show/")).toEqual({
      kind: "post",
      year: "2017",
      month: "11",
      day: "25",
      slug: "its-not-a-particularly-worthwhile-qin-and-han-show",
    });
  });

  it("parses valid podcast doc paths and decodes percent-encoded ids", () => {
    expect(parseGalleryDoc("/podcast/--e2iv0jd")).toEqual({ kind: "podcast", id: "--e2iv0jd" });
    expect(parseGalleryDoc("/podcast/AI-e2ou3pe/")).toEqual({ kind: "podcast", id: "AI-e2ou3pe" });
    expect(parseGalleryDoc("/podcast/%E4%B8%AD%E6%96%87")).toEqual({ kind: "podcast", id: "中文" });
    // Malformed percent sequence falls back to raw id rather than throwing.
    expect(parseGalleryDoc("/podcast/%E0%A4%A")).toEqual({ kind: "podcast", id: "%E0%A4%A" });
  });

  it("rejects missing, malformed, out-of-range, and multi-segment doc paths", () => {
    for (const bad of [
      undefined,
      null,
      "",
      "   ",
      123,
      "2020/08/26/jinghong",
      "/2020/08/26/",
      "/2020/13/01/jinghong",
      "/2020/00/01/jinghong",
      "/2020/08/00/jinghong",
      "/2020/08/32/jinghong",
      "/2020/08/26/a/b",
      "/fe/2020/08/26/jinghong",
      "/podcast/",
      "/podcast/   ",
      "/podcast/%20",
      "/podcast/a/b",
      " /2020/08/26/jinghong",
      "/2020/08/26/jinghong ",
      "https://growgen.xyz/2020/08/26/jinghong",
    ]) {
      expect(isValidGalleryDoc(bad), `doc=${JSON.stringify(bad)}`).toBe(false);
    }
  });
});
