import basePath from "../../../lib/base-path.js";

// A site's own IIIF, as Clover reads it. Clover takes a string as a URL only where it
// begins `http://` or `https://`, and decodes anything else as a content state (`isUrl`,
// `core/load.ts`), so a path a page gives, as the docs teach
// (`<Viewer iiifContent="/api/facet/subject/maps.json" />`), never loaded in a Viewer,
// an Image or a Scroll. A root-relative path takes the site's base path, as its links and
// pictures do (`lib/base-path.js`); it, a path relative to the page (`./`, `../`) and one
// relative to the page's scheme (`//host/…`) are then made whole against the page.
// Anything else, a URL, a content state or a resource given as JSON, is passed on as it is.

const RELATIVE = /^(?:\/|\.{1,2}\/)/;

function pageUrl() {
  try {
    return typeof document !== "undefined" && document.baseURI ? document.baseURI : undefined;
  } catch (_) {
    return undefined;
  }
}

/**
 * `value` as a URL Clover loads. `basePath` defaults to the site's (`CANOPY_BASE_PATH`),
 * `page` to the page's address; without a page (on the server), a root-relative path
 * comes back with the base path alone.
 */
export function resolveIiifContent(value, options = {}) {
  if (typeof value !== "string") return value;
  const raw = value.trim();
  if (!RELATIVE.test(raw)) return value;
  const base = basePath.normalizeBasePath(
    options.basePath !== undefined ? options.basePath : basePath.readBasePath(),
  );
  const rooted = raw.startsWith("/") && !raw.startsWith("//");
  const path =
    rooted && base && raw !== base && !raw.startsWith(`${base}/`) ? `${base}${raw}` : raw;
  const page = options.page !== undefined ? options.page : pageUrl();
  if (!page) return path;
  try {
    return new URL(path, page).href;
  } catch (_) {
    return path;
  }
}
