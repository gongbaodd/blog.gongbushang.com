import { describe, expect, it } from "vitest";
import {
  formatTallinnYmd,
  GALLERY_CALENDAR_MONTH_DAYS,
  isValidCalendarYmd,
  isValidGalleryDoc,
  normalizeGalleryTimestamp,
  parseGalleryDoc,
  resolveGalleryDocDateInfo,
} from "./gallery-doc";

describe("gallery-doc (GON-277)", () => {
  it("parses valid post doc paths with or without a trailing slash", () => {
    expect(parseGalleryDoc("/2020/08/26/jinghong")).toEqual({
      kind: "post",
      year: "2020",
      month: "08",
      day: "26",
      slug: "jinghong",
    });
    expect(
      parseGalleryDoc("/2017/11/25/its-not-a-particularly-worthwhile-qin-and-han-show/"),
    ).toEqual({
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

describe("gallery-doc date & month-day resolution (GON-512)", () => {
  it("defines 12 leap-year months totaling 366 days with Feb 29", () => {
    expect(GALLERY_CALENDAR_MONTH_DAYS).toEqual([31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]);
    expect(GALLERY_CALENDAR_MONTH_DAYS.reduce((a, b) => a + b, 0)).toBe(366);
  });

  it("validates Gregorian calendar dates including leap-year Feb 29 and rejects impossible dates", () => {
    expect(isValidCalendarYmd(2020, 2, 29)).toBe(true);
    expect(isValidCalendarYmd(2024, 2, 29)).toBe(true);
    expect(isValidCalendarYmd(2000, 2, 29)).toBe(true);
    expect(isValidCalendarYmd(2026, 1, 31)).toBe(true);
    expect(isValidCalendarYmd(2026, 4, 30)).toBe(true);

    expect(isValidCalendarYmd(2025, 2, 29)).toBe(false);
    expect(isValidCalendarYmd(1900, 2, 29)).toBe(false);
    expect(isValidCalendarYmd(2024, 2, 30)).toBe(false);
    expect(isValidCalendarYmd(2026, 4, 31)).toBe(false);
    expect(isValidCalendarYmd(2026, 0, 1)).toBe(false);
    expect(isValidCalendarYmd(2026, 13, 1)).toBe(false);
    expect(isValidCalendarYmd(0, 1, 1)).toBe(false);
    expect(isValidCalendarYmd(2024.5, 1, 1)).toBe(false);
  });

  it("normalizes timestamps and formats Europe/Tallinn dates across midnight rollovers", () => {
    expect(normalizeGalleryTimestamp(null)).toBeUndefined();
    expect(normalizeGalleryTimestamp("")).toBeUndefined();
    expect(normalizeGalleryTimestamp("   ")).toBeUndefined();
    expect(normalizeGalleryTimestamp(new Date("invalid"))).toBeUndefined();
    expect(normalizeGalleryTimestamp("2026-10-29 22:30:00")).toBe("2026-10-29T22:30:00Z");

    // 2026-10-29T16:12:13Z -> 2026-10-29 in Europe/Tallinn (UTC+2)
    expect(formatTallinnYmd("Thu, 29 Oct 2026 16:12:13 GMT")).toBe("2026-10-29");
    // 2026-10-29T22:30:00Z -> 2026-10-30 00:30:00 in Europe/Tallinn (UTC+2)
    expect(formatTallinnYmd("2026-10-29 22:30:00")).toBe("2026-10-30");
    // Summer DST (UTC+3): 2026-08-26T21:30:00Z -> 2026-08-27 00:30:00 in Europe/Tallinn
    expect(formatTallinnYmd("2026-08-26T21:30:00Z")).toBe("2026-08-27");
    expect(formatTallinnYmd(new Date("2020-02-29T12:00:00Z"))).toBe("2020-02-29");
    expect(formatTallinnYmd("not-a-date")).toBeUndefined();
  });

  it("resolves post and podcast doc date info", () => {
    const post = resolveGalleryDocDateInfo("/2020/02/29/leap-day/", () => undefined);
    expect(post).toEqual({
      ymd: "2020-02-29",
      year: 2020,
      month: 2,
      day: 29,
      monthDay: "02-29",
      parsed: { kind: "post", year: "2020", month: "02", day: "29", slug: "leap-day" },
    });

    expect(resolveGalleryDocDateInfo("/2025/02/29/non-leap", () => undefined)).toBeUndefined();
    expect(resolveGalleryDocDateInfo("/2026/04/31/bad-april", () => undefined)).toBeUndefined();

    const podcast = resolveGalleryDocDateInfo("/podcast/ep-e3rbr0g", (id) =>
      id === "ep-e3rbr0g" ? "Thu, 29 Oct 2026 16:12:13 GMT" : undefined,
    );
    expect(podcast).toEqual({
      ymd: "2026-10-29",
      year: 2026,
      month: 10,
      day: 29,
      monthDay: "10-29",
      parsed: { kind: "podcast", id: "ep-e3rbr0g" },
    });

    // Tallinn rollover on podcast pubDate
    const rolledPodcast = resolveGalleryDocDateInfo("/podcast/%E4%B8%AD%E6%96%87/", (id) =>
      id === "中文" ? "2026-10-29 22:15:00" : undefined,
    );
    expect(rolledPodcast).toEqual({
      ymd: "2026-10-30",
      year: 2026,
      month: 10,
      day: 30,
      monthDay: "10-30",
      parsed: { kind: "podcast", id: "中文" },
    });

    expect(resolveGalleryDocDateInfo("/podcast/missing", () => undefined)).toBeUndefined();
    expect(resolveGalleryDocDateInfo("/podcast/bad-date", () => "not-a-date")).toBeUndefined();
  });
});
