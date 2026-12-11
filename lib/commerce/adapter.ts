import { shoplineUrl } from "./shopline.mjs";
import { TKO101_ORIGIN, resolveCategory } from "./tko101-categories.mjs";

export type Category = "gpu" | "cpu" | "ram" | "ssd" | "psu" | "motherboard" | "case" | "cooling";
const origin = process.env.SHOPLINE_STORE_URL ?? TKO101_ORIGIN;
const paths: Record<Category, string | undefined> = {
  gpu: process.env.SHOPLINE_GPU_PATH,
  cpu: process.env.SHOPLINE_CPU_PATH,
  ram: process.env.SHOPLINE_RAM_PATH,
  ssd: process.env.SHOPLINE_SSD_PATH,
  psu: process.env.SHOPLINE_PSU_PATH,
  motherboard: process.env.SHOPLINE_MOTHERBOARD_PATH,
  case: process.env.SHOPLINE_CASE_PATH,
  cooling: process.env.SHOPLINE_COOLING_PATH,
};

export const commerce = {
  storeUrl: () => shoplineUrl(origin),
  categoryUrl: (category: Category) => resolveCategory(origin, category, paths[category]),
};
