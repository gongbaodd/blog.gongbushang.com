import { beforeEach, describe, expect, it, vi } from "vitest";
import { buildGalleryCalendar, galleryTargetKey, type GalleryCalendarDocTarget } from "./gallery";
import type { GalleryEntry } from "./legacy-data";

const legacyMock = vi.hoisted(() => ({
  legacy: {
    source: "test",
    posts: {},
    podcast: [] as Array<{ id: string; title: string; link: string; pubDate: string }>,
    podcastRelated: {},
    gallery: [] as GalleryEntry[],
    traceFiles: [] as string[],
    placeholderTraceFiles: [] as string[],
  },
}));

const contentMock = vi.hoisted(() => ({
  posts: [] as Array<{
    id: string;
    date: string;
    body: string;
    cmsTitle: string;
    viewPath?: string;
    data: { type: "post"; category: string; adsense: boolean };
  }>,
}));

vi.mock("./legacy-data", () => ({
  legacy: legacyMock.legacy,
  postRecord: () => undefined,
}));

vi.mock("./content", () => ({
  getAllPosts: async () => contentMock.posts,
  postExcerpt: async () => "",
}));

const IMG_BASE = "https://res.cloudinary.com/demo/image/upload/v1/gallery";

function makeEntry(
  overrides: Partial<GalleryEntry> & Pick<GalleryEntry, "id" | "doc">,
): GalleryEntry {
  return {
    file: overrides.id,
    hash: "abc",
    image: `${IMG_BASE}/${overrides.id.replaceAll("/", "-")}.jpg`,
    colorSet: { bgColor: "#123456", titleColor: "--mantine-color-white" },
    ...overrides,
  };
}

describe("buildGalleryCalendar (GON-512)", () => {
  it("produces 12 months and 366 days including Feb 29, with null for empty days", () => {
    const calendar = buildGalleryCalendar([]);
    expect(calendar).toHaveLength(12);
    expect(calendar.map((m) => [m.month, m.name, m.days.length])).toEqual([
      [1, "January", 31],
      [2, "February", 29],
      [3, "March", 31],
      [4, "April", 30],
      [5, "May", 31],
      [6, "June", 30],
      [7, "July", 31],
      [8, "August", 31],
      [9, "September", 30],
      [10, "October", 31],
      [11, "November", 30],
      [12, "December", 31],
    ]);

    const allDays = calendar.flatMap((m) => m.days);
    expect(allDays).toHaveLength(366);
    expect(allDays.every((d) => d.image === null)).toBe(true);
    expect(calendar[1]!.days[28]).toEqual({
      month: 2,
      day: 29,
      monthDay: "02-29",
      image: null,
    });
  });

  it("places entries by resolved doc date (not entry.id) and resolves podcast dates in Europe/Tallinn", () => {
    const entries: GalleryEntry[] = [
      // entry.id says 10/18, but doc says 2020/10/26 -> must land on 10-26.
      makeEntry({
        id: "10/18/koktokay",
        doc: "/2020/10/26/koktokay",
        addedAt: "2026-01-01T00:00:00.000Z",
      }),
      // Leap day entry
      makeEntry({
        id: "02/29/leap",
        doc: "/2020/02/29/leap-day/",
        addedAt: "2026-01-01T00:00:00.000Z",
      }),
      // Podcast entry: 2026-10-29T22:30:00Z -> 2026-10-30 in Europe/Tallinn (UTC+2)
      makeEntry({
        id: "10/30/helsinki",
        doc: "/podcast/ep-e3rbr0g",
        addedAt: "2026-11-02T09:10:38.001Z",
      }),
    ];

    const podcastPubDates = new Map<string, string>([["ep-e3rbr0g", "2026-10-29T22:30:00Z"]]);

    const targets = new Map<string, GalleryCalendarDocTarget>([
      [
        galleryTargetKey({
          kind: "post",
          year: "2020",
          month: "10",
          day: "26",
          slug: "koktokay",
        }),
        { kind: "post", href: "/2020/10/26/koktokay/", title: "Koktokay" },
      ],
      [
        galleryTargetKey({ kind: "podcast", id: "ep-e3rbr0g" }),
        { kind: "podcast", href: "/podcast/ep-e3rbr0g/", title: "Helsinki" },
      ],
    ]);

    const calendar = buildGalleryCalendar(entries, {
      podcastPubDates,
      traceFiles: ["10-18-koktokay.svg", "10-30-helsinki.svg"],
      placeholderTraceFiles: ["10-30-helsinki.svg"],
      targets,
    });

    const feb29 = calendar[1]!.days[28]!;
    expect(feb29.monthDay).toBe("02-29");
    expect(feb29.image).toMatchObject({
      id: "02/29/leap",
      dateText: "2020-02-29",
    });
    expect(feb29.image?.target).toBeUndefined();

    const oct18 = calendar[9]!.days[17]!;
    expect(oct18.image).toBeNull();

    const oct26 = calendar[9]!.days[25]!;
    expect(oct26.image).toMatchObject({
      id: "10/18/koktokay",
      dateText: "2020-10-26",
      target: { kind: "post", href: "/2020/10/26/koktokay/", title: "Koktokay" },
    });
    expect(oct26.image?.heroImage).toMatchObject({
      url: "https://res.cloudinary.com/demo/image/upload/f_auto,q_auto/v1/gallery/10-18-koktokay.jpg",
      traceUrl: "/api/gallery/trace/10-18-koktokay.svg",
      lqipUrl: undefined,
      colorSet: { bgColor: "#123456", titleColor: "--mantine-color-white" },
    });

    const oct30 = calendar[9]!.days[29]!;
    expect(oct30.image).toMatchObject({
      id: "10/30/helsinki",
      dateText: "2026-10-30",
      target: { kind: "podcast", href: "/podcast/ep-e3rbr0g/", title: "Helsinki" },
    });
    expect(oct30.image?.heroImage.traceUrl).toBeUndefined();
    expect(oct30.image?.heroImage.lqipUrl).toContain("w_48,e_blur:1000");
  });

  it("ignores entries with blank image, invalid doc, impossible calendar date, or missing podcast date", () => {
    const calendar = buildGalleryCalendar([
      makeEntry({ id: "01/01/empty-img", doc: "/2024/01/01/a", image: "   " }),
      makeEntry({ id: "01/02/bad-doc", doc: "/not-valid" }),
      makeEntry({ id: "02/29/bad-leap", doc: "/2025/02/29/non-leap" }),
      makeEntry({ id: "03/03/missing-pod", doc: "/podcast/unknown-ep" }),
    ]);

    expect(calendar.flatMap((m) => m.days).every((d) => d.image === null)).toBe(true);
  });

  it("flattens collisions across years deterministically by addedAt, then dateText, then id", () => {
    const olderAdded = makeEntry({
      id: "08/26/a-older",
      doc: "/2022/08/26/newer-doc",
      addedAt: "2026-01-01T00:00:00.000Z",
    });
    const newerAdded = makeEntry({
      id: "08/26/b-newer",
      doc: "/2019/08/26/older-doc",
      addedAt: "2026-02-01T00:00:00.000Z",
    });

    const tieAddedOlderDoc = makeEntry({
      id: "09/14/z-first",
      doc: "/2019/09/14/old",
      addedAt: "2026-03-01T00:00:00.000Z",
    });
    const tieAddedNewerDoc = makeEntry({
      id: "09/14/a-second",
      doc: "/2023/09/14/new",
      addedAt: "2026-03-01T00:00:00.000Z",
    });

    const fullTieSmallId = makeEntry({
      id: "10/09/alpha",
      doc: "/2021/10/09/same",
      addedAt: "2026-03-01T00:00:00.000Z",
    });
    const fullTieLargeId = makeEntry({
      id: "10/09/zeta",
      doc: "/2021/10/09/same",
      addedAt: "2026-03-01T00:00:00.000Z",
    });

    const forward = buildGalleryCalendar([
      olderAdded,
      newerAdded,
      tieAddedOlderDoc,
      tieAddedNewerDoc,
      fullTieSmallId,
      fullTieLargeId,
    ]);
    const reversed = buildGalleryCalendar([
      fullTieLargeId,
      fullTieSmallId,
      tieAddedNewerDoc,
      tieAddedOlderDoc,
      newerAdded,
      olderAdded,
    ]);

    expect(forward[7]!.days[25]!.image?.id).toBe("08/26/b-newer");
    expect(forward[8]!.days[13]!.image?.id).toBe("09/14/a-second");
    expect(forward[9]!.days[8]!.image?.id).toBe("10/09/alpha");

    expect(reversed[7]!.days[25]!.image?.id).toBe("08/26/b-newer");
    expect(reversed[8]!.days[13]!.image?.id).toBe("09/14/a-second");
    expect(reversed[9]!.days[8]!.image?.id).toBe("10/09/alpha");
  });
});

describe("getGalleryCalendar & listing integration (GON-512)", () => {
  beforeEach(() => {
    vi.resetModules();
    legacyMock.legacy.podcast = [
      {
        id: "ep-1",
        title: "Episode Tallinn",
        link: "/podcast/ep-1",
        pubDate: "Thu, 29 Oct 2026 16:12:13 GMT",
      },
    ];
    legacyMock.legacy.gallery = [
      makeEntry({ id: "05/03/tengchong", doc: "/2019/05/03/tengchong" }),
      makeEntry({ id: "10/30/helsinki", doc: "/podcast/ep-1" }),
      makeEntry({ id: "01/15/orphan", doc: "/2020/01/15/unpublished-draft" }),
    ];
    legacyMock.legacy.traceFiles = ["05-03-tengchong.svg"];
    legacyMock.legacy.placeholderTraceFiles = [];
    contentMock.posts = [
      {
        id: "2019/05/03/tengchong",
        date: "2019-05-03",
        body: "",
        cmsTitle: "Tengchong Travel",
        data: { type: "post", category: "world", adsense: false },
      },
    ];
  });

  it("loads published targets for posts and podcasts while omitting targets for unpublished docs", async () => {
    const { getGalleryCalendar, homeGalleryImage } = await import("./listing");
    const calendar = await getGalleryCalendar();

    const jan15 = calendar[0]!.days[14]!;
    expect(jan15.image?.id).toBe("01/15/orphan");
    expect(jan15.image?.target).toBeUndefined();

    const may03 = calendar[4]!.days[2]!;
    expect(may03.image?.target).toEqual({
      kind: "post",
      href: "/2019/05/03/tengchong/",
      title: "Tengchong Travel",
    });

    const oct29 = calendar[9]!.days[28]!;
    expect(oct29.image?.dateText).toBe("2026-10-29");
    expect(oct29.image?.target).toEqual({
      kind: "podcast",
      href: "/podcast/ep-1/",
      title: "Episode Tallinn",
    });

    // homeGalleryImage keeps working through delegated galleryDocDate
    const hero = homeGalleryImage(new Date("2026-10-29T12:00:00Z"));
    expect(hero?.url).toContain("10-30-helsinki.jpg");
  });
});
