import { shoplineUrl } from "./shopline.mjs";
import { categoryLink } from "./category-links.mjs";

export const TKO101_ORIGIN = "https://www.tko101.com.hk";
export const TKO101_PATHS = Object.freeze({
  gpu: "/categories/gpu-graphic-card",
  cpu: "/categories/cpu-processor",
  ram: "/categories/ram",
  ssd: "/categories/ssd",
  cooling: "/categories/cooler-aio",
  psu: "/categories/power-supply",
});

/**
 * Use merchant-provided default links only on the matching shop origin.
 * Nonempty environment overrides remain available.
 * @param {string | undefined} origin
 * @param {string} category
 * @param {string | undefined} override
 */
export function resolveCategory(origin, category, override) {
  const defaults = /** @type {Record<string, string | undefined>} */ (TKO101_PATHS);
  const path = override?.trim() || (shoplineUrl(origin) === TKO101_ORIGIN + "/" && Object.hasOwn(defaults, category) ? defaults[category] : undefined);
  return categoryLink(origin, path);
}
