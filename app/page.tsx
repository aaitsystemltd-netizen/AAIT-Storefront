import { commerce, type Category } from "../lib/commerce/adapter";

const categories: { id: Category; en: string; zh: string; number: string }[] = [
  {id:"gpu", en:"GRAPHICS", zh:"顯示卡", number:"01"},
  {id:"cpu", en:"PROCESSORS", zh:"處理器", number:"02"},
  {id:"ram", en:"MEMORY", zh:"記憶體", number:"03"},
  {id:"ssd", en:"STORAGE", zh:"固態硬碟", number:"04"},
];

export default function Home() {
  const store = commerce.storeUrl();
  return <main className="shell">
    <header className="header">
      <a className="logo" href="/">AAI<span>.</span>T<span>.</span></a>
      <nav aria-label="主選單"><a href="#hardware">硬件</a><a href="#services">門市服務</a>{store && <a href={store}>網上商店 ↗</a>}</nav>
    </header>
    <section className="hero">
      <div className="hero-copy">
        <p className="eyebrow">WAN CHAI / HONG KONG / EST. 2001</p>
        <h1>BUILD YOUR<br/><span>OWN WORLD.</span></h1>
        <p className="intro">由灣仔出發，打造你的專屬電腦。探索硬件、電腦組裝及門市服務。</p>
        <div className="actions">{store ? <a className="primary" href={store}>進入網上商店 ↗</a> : <span className="notice">網上商店連接設定中</span>}<a className="secondary" href="#hardware">探索硬件 ↓</a></div>
      </div>
      <div className="visual" aria-hidden="true"><div className="orbit"/><div className="orbit orbit2"/><div className="tower"><i/><i/><i/><b>AAI.T.</b></div><span className="visual-label">CUSTOM / PC / SYSTEMS</span></div>
    </section>
    <section id="hardware"><p className="eyebrow">01 / HARDWARE</p><h2>探索硬件</h2><div className="grid">
      {categories.map(c => {const href=commerce.categoryUrl(c.id);const content=<><small>{c.number} / {c.en}</small><strong>{c.zh}</strong><span>{href?"前往商店 ↗":"待連接商店"}</span></>;return href?<a className="tile" key={c.id} href={href}>{content}</a>:<div className="tile" key={c.id}>{content}</div>})}
    </div></section>
    <section id="services" className="services"><p className="eyebrow">02 / SERVICES</p><h2>灣仔電腦城・門市服務</h2><div className="grid"><article className="tile"><strong>自選砌機</strong><span>按用途、預算與硬件需求選配</span></article><article className="tile"><strong>電腦維修</strong><span>硬件故障與系統問題診斷</span></article><article className="tile"><strong>電腦除塵</strong><span>門市保養服務</span></article></div></section>
    <footer>AA I.T. System Limited · Hong Kong {store && <a href={store}>SHOPLINE 網上商店 ↗</a>}</footer>
  </main>;
}
