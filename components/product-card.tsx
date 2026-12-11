import type { Product, CatalogCategory } from "../lib/catalog";
import { HardwareIcon } from "./hardware-icon";
const names:Record<CatalogCategory,string>={gpu:"顯示卡",ram:"記憶體",ssd:"固態硬碟",cooling:"散熱及水冷",psu:"電源供應器",charger:"手提電腦火牛",other:"其他商品"};
const format=(n:number)=>"HK$"+n.toLocaleString("en-HK",{maximumFractionDigits:2});
export function ProductCard({product,categoryUrl,storeUrl}:{product:Product;categoryUrl:string|null;storeUrl:string|null}){
 const icon=product.category==="other"?"case":product.category==="charger"?"psu":product.category;
 return <article className="product-card"><div className="product-art"><HardwareIcon type={icon}/><span>分類示意圖</span></div><div className="product-copy"><small>{names[product.category]}</small><h3>{product.name}</h3><div className="product-price">{product.price===null?"價格請查詢":product.maxPrice!==null&&product.maxPrice!==product.price?format(product.price)+"–"+format(product.maxPrice):format(product.price)}</div>{product.originalPrice!==null&&<span className="product-old">{format(product.originalPrice)}</span>}{categoryUrl?<a className="product-link" href={categoryUrl}>瀏覽 SHOPLINE 分類 ↗</a>:storeUrl?<a className="product-link" href={storeUrl}>前往 SHOPLINE 商店搜尋 ↗</a>:<span className="catalog-count">商店連結待設定</span>}</div></article>;
}
