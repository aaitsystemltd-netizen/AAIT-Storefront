/**
 * Phase 1: browser handoff only. No API credentials or merchant-specific
 * cart syntax assumptions. All prices, inventory and checkout stay in SHOPLINE.
 * @param {string | undefined} rawOrigin
 * @param {string} [path]
 * @returns {string | null}
 */
export function shoplineUrl(rawOrigin, path = "/") {
  if (!rawOrigin) return null;
  try {
    const origin = new URL(rawOrigin);
    if (origin.protocol !== "https:" || origin.username || origin.password ||
        origin.pathname !== "/" || origin.search || origin.hash) return null;
    if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") ||
        /[\u0000-\u001f\u007f]/.test(path)) return null;
    const destination = new URL(path, origin);
    return destination.origin === origin.origin ? destination.href : null;
  } catch {
    return null;
  }
}
