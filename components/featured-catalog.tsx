import { products, catalogDate, catalogLinks } from "../lib/catalog";
import { commerce } from "../lib/commerce/adapter";
import { ProductCard } from "./product-card";
export function FeaturedCatalog(){
 const links=catalogLinks();const store=commerce.storeUrl();
 const selected=["gpu","ram","ssd","psu"].flatMap(c=>products.filter(p=>p.category===c).slice(0,2));
 return <section className="catalog-section" id="products"><div className="catalog-heading"><div><p className="eyebrow">02 / PRODUCT CATALOG</p><h2>精選硬件</h2></div><a className="secondary" href="/products">瀏覽全部 {products.length} 件商品 ↗</a></div><p className="catalog-notice">商品資料更新：{catalogDate}。價格為匯出快照，圖片為分類示意；實際價格及供應以 SHOPLINE 為準。</p><div className="catalog-grid">{selected.map((p,i)=><ProductCard key={i} product={p} categoryUrl={links[p.category]} storeUrl={store}/>)}</div></section>;
}
