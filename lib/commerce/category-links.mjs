import { shoplineUrl } from "./shopline.mjs";

/** A missing category is an inquiry, not a link to the shop homepage.
 * @param {string | undefined} origin
 * @param {string | undefined} path
 */
export function categoryLink(origin, path) {
  if (!path || path.trim() === "" || path.trim() === "/") return null;
  const href = shoplineUrl(origin, path);
  if (!href) return null;
  const url = new URL(href);
  return url.pathname === "/" ? null : href;
}
