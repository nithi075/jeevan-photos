export const GREEN = "#4d5b3e";
export const GREEN_DARK = "#3c4830";
export const CREAM = "#eeece3";
export const INK = "#1c1c18";

/**
 * img(source, w, h)
 *
 * - If `source` is a real image (starts with "http", "/", or "data:"),
 *   it's used directly as-is — this is how you plug in your OWN images.
 *
 * - If `source` is just a plain seed word/string (e.g. "hero-cat-1"),
 *   a placeholder image is generated automatically using that seed.
 *
 * Usage examples:
 *   img("hero-cat-1")                        -> placeholder
 *   img("/images/my-photo.jpg")              -> your own local image
 *   img("https://example.com/photo.jpg")     -> your own hosted image
 */
export const img = (source, w = 800, h = 600) => {
  if (!source) {
    return `https://picsum.photos/seed/placeholder/${w}/${h}`;
  }

  const isRealImage =
    source.startsWith("http") ||
    source.startsWith("/") ||
    source.startsWith("data:");

  if (isRealImage) {
    return source;
  }

  return `https://picsum.photos/seed/${source}/${w}/${h}`;
};