import { shoplineUrl } from "./shopline.mjs";

export type Category = "gpu" | "cpu" | "ram" | "ssd";

export interface CommerceAdapter {
  storeUrl(): string | null;
  categoryUrl(category: Category): string | null;
}

const paths: Record<Category, string | undefined> = {
  gpu: process.env.SHOPLINE_GPU_PATH,
  cpu: process.env.SHOPLINE_CPU_PATH,
  ram: process.env.SHOPLINE_RAM_PATH,
  ssd: process.env.SHOPLINE_SSD_PATH,
};

export const commerce: CommerceAdapter = {
  storeUrl: () => shoplineUrl(process.env.SHOPLINE_STORE_URL),
  categoryUrl: (category) =>
    shoplineUrl(process.env.SHOPLINE_STORE_URL, paths[category] || "/"),
};
