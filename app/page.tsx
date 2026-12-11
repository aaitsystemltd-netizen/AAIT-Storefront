import { commerce, type Category } from "../lib/commerce/adapter";
import { contact, inquiryUrl } from "../lib/contact";
import { HardwareIcon } from "../components/hardware-icon";
import { FeaturedCatalog } from "../components/featured-catalog";

const categories: { id: Category; en: string; zh: string; description: string }[] = [
  {id:"gpu", en:"GRAPHICS", zh:"顯示卡", description:"遊戲・創作・AI"},
  {id:"cpu", en:"PROCESSORS", zh:"處理器", description:"桌上型電腦平台"},
  {id:"ram", en:"MEMORY", zh:"記憶體", description:"DDR4 / DDR5"},
  {id:"ssd", en:"STORAGE", zh:"固態硬碟", description:"M.2 NVMe / SATA"},
  {id:"psu", en:"POWER", zh:"電源供應器", description:"電源及功率選配"},
  {id:"motherboard", en:"MAINBOARDS", zh:"主機板", description:"平台及擴充選擇"},
  {id:"case", en:"CHASSIS", zh:"機箱", description:"尺寸・風道・外觀"},
  {id:"cooling", en:"COOLING", zh:"散熱", description:"風冷 / 水冷"},
];
const services = [
  { href:"/pc-builder", title:"自選砌機", desc:"按用途、預算及硬件需求提交報價查詢" },
  { href:"/services/repair", title:"電腦維修", desc:"硬件故障與系統問題診斷" },
  { href:"/services/cleaning", title:"電腦除塵", desc:"門市保養與散熱檢查查詢" },
];
export default function Home() {
  const store = commerce.storeUrl();
  return <main className="shell">
    <header className="header">
      <a className="logo" href="/">TKO<span>101</span></a>
      <nav aria-label="主選單"><a href="#hardware">硬件</a><a href="/products">商品目錄</a><a href="/pc-builder">自選砌機</a><a href="#services">門市服務</a>{store && <a href={store}>網上商店 ↗</a>}</nav>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">HONG KONG / PC HARDWARE / TKO101</p>
        <h1>BUILD YOUR<br/><span>OWN WORLD.</span></h1>
        <p className="intro">探索 TKO101，打造你的專屬電腦。探索硬件、電腦組裝及門市服務。</p>
        <div className="actions"><a className="primary" href="/products">探索商品 ↗</a><a className="secondary" href="/pc-builder">自選砌機</a>{store && <a className="secondary" href={store}>進入網上商店 ↗</a>}</div>
      </div>
      <div className="visual" aria-hidden="true"><div className="orbit"/><div className="orbit orbit2"/><div className="tower"><i/><i/><i/><b>TKO101</b></div><span className="visual-label">CUSTOM / PC / SYSTEMS</span></div>
    </section>
    <section id="hardware"><p className="eyebrow">01 / HARDWARE</p><h2>探索硬件</h2><p className="intro">網店已上架的分類可直接瀏覽，其餘硬件歡迎向門市查詢。</p><div className="hardware-grid">
      {categories.map((c,i) => {const href=commerce.categoryUrl(c.id);return <a className="tile hardware-tile" key={c.id} href={href || inquiryUrl("你好，我想查詢 TKO101 "+c.zh+" 的型號、價格及庫存。")}><small>{String(i+1).padStart(2,"0")} / {c.en}</small><HardwareIcon type={c.id}/><strong>{c.zh}</strong><span>{c.description}</span><span className="tile-action">{href ? (c.id === "psu" && href.endsWith("/categories/corsair-psu") ? "瀏覽 CORSAIR PSU ↗" : "瀏覽 SHOPLINE 分類 ↗") : "WhatsApp 查詢 ↗"}</span></a>})}
    </div></section>
    <FeaturedCatalog/>
    <section className="brands" aria-label="硬件品牌"><p className="eyebrow">HARDWARE BRANDS</p><p className="intro">硬件品牌選配方向・型號及供應以門市確認為準</p><div className="brand-strip">{["ASUS","AMD","Intel","NVIDIA","MSI","CORSAIR","Kingston","LIAN LI"].map(b=><span key={b}>{b}</span>)}</div></section>
    <section id="services" className="services"><p className="eyebrow">02 / SERVICES</p><h2>門市技術服務</h2><div className="grid">{services.map(s=><a key={s.href} className="tile" href={s.href}><strong>{s.title}</strong><span>{s.desc}</span><span className="tile-action">了解服務 ↗</span></a>)}</div></section>
    <footer><span>TKO101 · 技術服務聯絡：AA I.T. System Limited</span><a href={"tel:"+contact.phone}>AAI.T. 服務電話 2757 6567</a><a href={inquiryUrl("你好，我想查詢 TKO101 電腦產品及服務。")}>AAI.T. 服務 WhatsApp ↗</a>{store && <a href={store}>TKO101 SHOPLINE 網上商店 ↗</a>}</footer>
  </main>;
}
