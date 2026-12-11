import { shoplineUrl } from "./shopline.mjs";
import { categoryLink } from "./category-links.mjs";

export type Category = "gpu" | "cpu" | "ram" | "ssd" | "psu" | "motherboard" | "case" | "cooling";
const origin = process.env.SHOPLINE_STORE_URL ?? "https://www.tko101.com.hk";
const paths: Record<Category, string | undefined> = {
  gpu: process.env.SHOPLINE_GPU_PATH,
  cpu: process.env.SHOPLINE_CPU_PATH,
  ram: process.env.SHOPLINE_RAM_PATH,
  ssd: process.env.SHOPLINE_SSD_PATH,
  psu: process.env.SHOPLINE_PSU_PATH ?? "/categories/corsair-psu",
  motherboard: process.env.SHOPLINE_MOTHERBOARD_PATH,
  case: process.env.SHOPLINE_CASE_PATH,
  cooling: process.env.SHOPLINE_COOLING_PATH,
};

export const commerce = {
  storeUrl: () => shoplineUrl(origin),
  categoryUrl: (category: Category) => {
    // The verified default PSU path belongs to TKO101 only.
    const path = category === "psu" && !process.env.SHOPLINE_PSU_PATH &&
      shoplineUrl(origin) !== "https://www.tko101.com.hk/" ? undefined : paths[category];
    return categoryLink(origin, path);
  },
};
