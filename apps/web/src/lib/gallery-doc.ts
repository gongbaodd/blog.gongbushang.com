// Gallery `doc` path validation, parsing, and Tallinn date resolution (GON-277, GON-512).
// Pure & browser/Docker-safe: shared by apps/web and apps/admin (copied in apps/admin/Dockerfile along with ./post-id).
import { postUrlDate } from "./post-id";

/** Post doc path: `/YYYY/MM/DD/<slug>` (optional trailing slash, single non-whitespace slug segment). */
export const GALLERY_POST_DOC_RE = /^\/(\d{4})\/(\d{2})\/(\d{2})\/([^/\s]+)\/?$/;

/** Podcast doc path: `/podcast/<episode-id>` (optional trailing slash, single non-whitespace id segment). */
export const GALLERY_PODCAST_DOC_RE = /^\/podcast\/([^/\s]+)\/?$/;

/** Days per month in the flattened single-year calendar (leap year: 366 slots, includes Feb 29). */
export const GALLERY_CALENDAR_MONTH_DAYS = [
  31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31,
] as const;

export type ParsedGalleryDoc =
  | { kind: "post"; year: string; month: string; day: string; slug: string }
  | { kind: "podcast"; id: string };

export interface GalleryDocDateInfo {
  /** YYYY-MM-DD in Europe/Tallinn */
  ymd: string;
  year: number;
  /** 1..12 */
  month: number;
  /** 1..31 */
  day: number;
  /** MM-DD, zero-padded (e.g., "02-29", "08-26") */
  monthDay: string;
  parsed: ParsedGalleryDoc;
}

/**
 * Parse a gallery `doc` path into its post date+slug or decoded podcast episode id; undefined when invalid.
 * Matches `galleryDocDate` in `apps/web/src/lib/listing.ts`: month must be 01..12 and day 01..31.
 */
export function parseGalleryDoc(doc: unknown): ParsedGalleryDoc | undefined {
  if (typeof doc !== "string") return undefined;
  const pod = GALLERY_PODCAST_DOC_RE.exec(doc);
  if (pod) {
    let id = pod[1];
    try {
      id = decodeURIComponent(id);
    } catch {
      /* keep raw */
    }
    return id.trim().length > 0 ? { kind: "podcast", id } : undefined;
  }
  const post = GALLERY_POST_DOC_RE.exec(doc);
  if (!post) return undefined;
  const month = Number(post[2]);
  const day = Number(post[3]);
  if (month < 1 || month > 12 || day < 1 || day > 31) return undefined;
  return { kind: "post", year: post[1], month: post[2], day: post[3], slug: post[4] };
}

export const isValidGalleryDoc = (doc: unknown): doc is string =>
  parseGalleryDoc(doc) !== undefined;

/** True when `year`/`month`/`day` is a real Gregorian calendar date (including Feb 29 in leap years). */
export function isValidCalendarYmd(year: number, month: number, day: number): boolean {
  if (
    !Number.isInteger(year) ||
    !Number.isInteger(month) ||
    !Number.isInteger(day) ||
    year < 1 ||
    month < 1 ||
    month > 12 ||
    day < 1 ||
    day > 31
  ) {
    return false;
  }
  const dt = new Date(Date.UTC(year, month - 1, day));
  return dt.getUTCFullYear() === year && dt.getUTCMonth() === month - 1 && dt.getUTCDate() === day;
}

const SQL_UTC_TS_RE = /^\d{4}-\d{2}-\d{2}[ T]\d{2}:\d{2}:\d{2}(?:\.\d+)?$/;

/** Normalize SQL UTC timestamps (`YYYY-MM-DD HH:MM:SS(.sss)`) to explicit UTC ISO strings so Date parsing is timezone-safe. */
export function normalizeGalleryTimestamp(
  value: Date | string | null | undefined,
): Date | string | undefined {
  if (value instanceof Date) {
    return Number.isNaN(value.getTime()) ? undefined : value;
  }
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  if (SQL_UTC_TS_RE.test(trimmed)) {
    return `${trimmed.replace(" ", "T")}Z`;
  }
  return trimmed;
}

/** Format a timestamp into `YYYY-MM-DD` in `Europe/Tallinn` (`POST_URL_TZ`); undefined when missing or unparseable. */
export function formatTallinnYmd(value: Date | string | null | undefined): string | undefined {
  const normalized = normalizeGalleryTimestamp(value);
  if (!normalized) return undefined;
  const ymdSlash = postUrlDate(normalized);
  return ymdSlash ? ymdSlash.replaceAll("/", "-") : undefined;
}

/** Resolve a gallery `doc` path to its canonical `Europe/Tallinn` calendar date & `MM-DD` slot. */
export function resolveGalleryDocDateInfo(
  doc: unknown,
  resolvePodcastPubDate: (episodeId: string) => Date | string | null | undefined,
): GalleryDocDateInfo | undefined {
  const parsed = parseGalleryDoc(doc);
  if (!parsed) return undefined;
  if (parsed.kind === "post") {
    const year = Number(parsed.year);
    const month = Number(parsed.month);
    const day = Number(parsed.day);
    if (!isValidCalendarYmd(year, month, day)) return undefined;
    return {
      ymd: `${parsed.year}-${parsed.month}-${parsed.day}`,
      year,
      month,
      day,
      monthDay: `${parsed.month}-${parsed.day}`,
      parsed,
    };
  }

  const ymd = formatTallinnYmd(resolvePodcastPubDate(parsed.id));
  if (!ymd) return undefined;
  const [yStr, mStr, dStr] = ymd.split("-");
  const year = Number(yStr);
  const month = Number(mStr);
  const day = Number(dStr);
  if (!isValidCalendarYmd(year, month, day)) return undefined;
  return {
    ymd,
    year,
    month,
    day,
    monthDay: `${mStr}-${dStr}`,
    parsed,
  };
}
