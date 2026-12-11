import data from "../data/products.json";
import { commerce, type Category } from "./commerce/adapter";

export type CatalogCategory = "gpu" | "ram" | "ssd" | "cooling" | "psu" | "charger" | "other";
export type Product = { name:string; category:CatalogCategory; price:number|null; maxPrice:number|null; originalPrice:number|null };
export const products = data.products as Product[];
export const catalogDate = data.asOf;
export const labels:Record<CatalogCategory,string>={gpu:"顯示卡",ram:"記憶體",ssd:"固態硬碟",cooling:"散熱及水冷",psu:"電源供應器",charger:"手提電腦火牛",other:"其他商品"};
export function catalogLinks():Record<CatalogCategory,string|null>{
 const result={} as Record<CatalogCategory,string|null>;
 for(const key of Object.keys(labels) as CatalogCategory[]){
  result[key]=key==="charger"||key==="other"?null:commerce.categoryUrl(key as Category);
 }
 return result;
}
