// Gallery data access (hero gallery image + trace SVG URLs + single-year calendar builder).
// Images live in the EmDash `gallery` collection (MIG-3); scripts/derive/index.ts reads them (plus cached trace SVGs)
// into src/generated/legacy-data.json and writes traces as static files under public/api/gallery/trace/.
// IMPORTANT: Never import ./listing or ./content here (listing.ts imports from this module).
import { legacy, type GalleryEntry } from "./legacy-data";
import { blurredCloudinaryUrl, optimizeCloudinaryUrl } from "./cloudinary";
import {
  GALLERY_CALENDAR_MONTH_DAYS,
  resolveGalleryDocDateInfo,
  type ParsedGalleryDoc,
} from "./gallery-doc";

export type { GalleryEntry };

export const getGalleryEntries = (): GalleryEntry[] =>
  legacy.gallery.map((e) => ({ ...e, image: optimizeCloudinaryUrl(e.image) }));

export const getGalleryEntry = (id: string): GalleryEntry | undefined =>
  getGalleryEntries().find((e) => e.id === id);

/** `08/26/jinghong` -> `/api/gallery/trace/08-26-jinghong.svg` (the PORT-3 static copy). */
export const getGalleryTraceUrl = (id: string): string =>
  `/api/gallery/trace/${id.replaceAll("/", "-")}.svg`;

/** True when the trace SVG for `id` is a placeholder rect (an image that was never traced), not a real trace. */
export const isPlaceholderTrace = (id: string): boolean =>
  (legacy.placeholderTraceFiles ?? []).includes(`${id.replaceAll("/", "-")}.svg`);

/**
 * Hero gallery image props. A real trace is the placeholder background; for a placeholder trace the hero falls back to
 * `colorSet.bgColor` plus a blurred Cloudinary rendition (the trace URL itself keeps resolving).
 */
export function buildHeroGalleryImage(
  entry: GalleryEntry,
  opts: { url?: string; hasTrace: boolean; placeholder: boolean },
) {
  return {
    url: opts.url ?? entry.image,
    traceUrl: opts.hasTrace && !opts.placeholder ? getGalleryTraceUrl(entry.id) : undefined,
    lqipUrl: opts.placeholder ? blurredCloudinaryUrl(entry.image) : undefined,
    colorSet: entry.colorSet,
  };
}

export const toHeroGalleryImage = (entry: GalleryEntry) =>
  buildHeroGalleryImage(entry, { hasTrace: true, placeholder: isPlaceholderTrace(entry.id) });

export interface GalleryCalendarDocTarget {
  kind: "post" | "podcast";
  href: string;
  title?: string;
}

export interface GalleryCalendarImage {
  id: string;
  doc: string;
  /** YYYY-MM-DD in Europe/Tallinn */
  dateText: string;
  /** ParticleHero gallery image payload: { url, traceUrl?, lqipUrl?, colorSet? } */
  heroImage: ReturnType<typeof buildHeroGalleryImage>;
  target?: GalleryCalendarDocTarget;
}

export interface GalleryCalendarDay {
  /** 1..12 */
  month: number;
  /** 1..GALLERY_CALENDAR_MONTH_DAYS[month - 1] */
  day: number;
  /** MM-DD */
  monthDay: string;
  image: GalleryCalendarImage | null;
}

export interface GalleryCalendarMonth {
  /** 1..12 */
  month: number;
  /** "January" .. "December" */
  name: string;
  days: GalleryCalendarDay[];
}

export interface BuildGalleryCalendarOptions {
  podcastPubDates?: ReadonlyMap<string, Date | string | null | undefined>;
  traceFiles?: ReadonlySet<string> | readonly string[];
  placeholderTraceFiles?: ReadonlySet<string> | readonly string[];
  targets?: ReadonlyMap<string, GalleryCalendarDocTarget>;
}

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;

export function galleryTargetKey(parsed: ParsedGalleryDoc): string {
  return parsed.kind === "podcast"
    ? `podcast:${parsed.id}`
    : `post:${parsed.year}/${parsed.month}/${parsed.day}/${parsed.slug}`;
}

interface CalendarCandidate {
  entry: GalleryEntry;
  addedAt: string;
  addedAtMs: number;
  dateText: string;
  monthDay: string;
  parsed: ParsedGalleryDoc;
}

function toSet(input?: ReadonlySet<string> | readonly string[]): ReadonlySet<string> {
  if (!input) return new Set();
  return input instanceof Set ? input : new Set(input);
}

function compareCandidates(a: CalendarCandidate, b: CalendarCandidate): number {
  const aHas = a.addedAt.length > 0;
  const bHas = b.addedAt.length > 0;
  if (aHas !== bHas) return aHas ? 1 : -1;

  if (aHas && bHas) {
    const aValid = !Number.isNaN(a.addedAtMs);
    const bValid = !Number.isNaN(b.addedAtMs);
    if (aValid && bValid) {
      if (a.addedAtMs !== b.addedAtMs) return a.addedAtMs > b.addedAtMs ? 1 : -1;
    } else if (aValid !== bValid) {
      return aValid ? 1 : -1;
    } else if (a.addedAt !== b.addedAt) {
      return a.addedAt > b.addedAt ? 1 : -1;
    }
  }

  if (a.dateText !== b.dateText) return a.dateText > b.dateText ? 1 : -1;
  if (a.entry.id !== b.entry.id) return a.entry.id < b.entry.id ? 1 : -1;
  return 0;
}

/**
 * Flatten gallery entries into a single year-agnostic 12-month / 366-day calendar (including Feb 29).
 * Each `MM-DD` slot contains at most one ParticleHero image (or `null` when empty).
 */
export function buildGalleryCalendar(
  entries: readonly GalleryEntry[],
  opts: BuildGalleryCalendarOptions = {},
): GalleryCalendarMonth[] {
  const traceSet = toSet(opts.traceFiles);
  const placeholderSet = toSet(opts.placeholderTraceFiles);
  const podcastPubDates = opts.podcastPubDates;
  const targets = opts.targets;

  const winners = new Map<string, CalendarCandidate>();

  for (const entry of entries) {
    const imageUrl = typeof entry.image === "string" ? entry.image.trim() : "";
    if (!imageUrl) continue;

    const info = resolveGalleryDocDateInfo(entry.doc, (id) => podcastPubDates?.get(id));
    if (!info) continue;

    const addedAt = typeof entry.addedAt === "string" ? entry.addedAt.trim() : "";
    const candidate: CalendarCandidate = {
      entry: { ...entry, image: optimizeCloudinaryUrl(imageUrl) },
      addedAt,
      addedAtMs: addedAt ? Date.parse(addedAt) : Number.NaN,
      dateText: info.ymd,
      monthDay: info.monthDay,
      parsed: info.parsed,
    };

    const existing = winners.get(info.monthDay);
    if (!existing || compareCandidates(candidate, existing) > 0) {
      winners.set(info.monthDay, candidate);
    }
  }

  return GALLERY_CALENDAR_MONTH_DAYS.map((dayCount, idx) => {
    const month = idx + 1;
    const mm = String(month).padStart(2, "0");
    const days: GalleryCalendarDay[] = [];

    for (let day = 1; day <= dayCount; day += 1) {
      const dd = String(day).padStart(2, "0");
      const monthDay = `${mm}-${dd}`;
      const winner = winners.get(monthDay);

      if (!winner) {
        days.push({ month, day, monthDay, image: null });
        continue;
      }

      const traceFile = `${winner.entry.id.replaceAll("/", "-")}.svg`;
      const target =
        targets?.get(galleryTargetKey(winner.parsed)) ?? targets?.get(winner.entry.doc);

      days.push({
        month,
        day,
        monthDay,
        image: {
          id: winner.entry.id,
          doc: winner.entry.doc,
          dateText: winner.dateText,
          heroImage: buildHeroGalleryImage(winner.entry, {
            url: winner.entry.image,
            hasTrace: traceSet.has(traceFile),
            placeholder: placeholderSet.has(traceFile),
          }),
          ...(target ? { target } : {}),
        },
      });
    }

    return {
      month,
      name: MONTH_NAMES[idx]!,
      days,
    };
  });
}
