// Gallery `doc` path validation and parsing (GON-277). Pure, dependency-free: shared by apps/web (listing.ts)
// and the admin publish-policy plugin (apps/admin/src/post-fields/plugin.ts; copied in apps/admin/Dockerfile).

/** Post doc path: `/YYYY/MM/DD/<slug>` (optional trailing slash, single non-whitespace slug segment). */
export const GALLERY_POST_DOC_RE = /^\/(\d{4})\/(\d{2})\/(\d{2})\/([^/\s]+)\/?$/;

/** Podcast doc path: `/podcast/<episode-id>` (optional trailing slash, single non-whitespace id segment). */
export const GALLERY_PODCAST_DOC_RE = /^\/podcast\/([^/\s]+)\/?$/;

export type ParsedGalleryDoc =
  | { kind: "post"; year: string; month: string; day: string; slug: string }
  | { kind: "podcast"; id: string };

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

export const isValidGalleryDoc = (doc: unknown): doc is string => parseGalleryDoc(doc) !== undefined;
