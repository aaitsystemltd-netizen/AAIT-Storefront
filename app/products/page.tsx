import type { Metadata } from "next";
import { products, catalogDate, catalogLinks, labels } from "../../lib/catalog";
import { commerce } from "../../lib/commerce/adapter";
import { CatalogBrowser } from "./catalog-browser";
export const metadata:Metadata={title:"商品目錄 | TKO101",description:"瀏覽 TKO101 電腦硬件商品目錄，搜尋顯示卡、記憶體、SSD、電源供應器及散熱產品。"};
export default function ProductsPage(){
 return <main className="shell"><header className="header"><a className="logo" href="/">TKO<span>101</span></a><nav aria-label="主選單"><a href="/">首頁</a><a href="/pc-builder">自選砌機</a>{commerce.storeUrl()&&<a href={commerce.storeUrl()!}>網上商店 ↗</a>}</nav></header><section className="catalog-page"><p className="eyebrow">HARDWARE / PRODUCT CATALOG</p><h1>商品<span>目錄</span></h1><p className="catalog-notice">共 {products.length} 件已上架商品 · 資料更新：{catalogDate}。價格是匯出時的參考價，並非即時庫存或結帳價格。商品圖片尚待對應，請到原商店核對商品及購買。</p><CatalogBrowser products={products} labels={labels} links={catalogLinks()} storeUrl={commerce.storeUrl()}/></section></main>;
}
