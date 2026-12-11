"use client";
import { useState } from "react";
import { inquiryUrl } from "../../lib/contact";
export function QuoteForm() {
  const [use,setUse] = useState("電競遊戲");
  const [budget,setBudget] = useState("");
  const [notes,setNotes] = useState("");
  const valid = budget.trim() !== "" && Number.isFinite(Number(budget)) && Number(budget) > 0;
  return <form className="quote-form" onSubmit={e=>{e.preventDefault(); if(valid) window.location.assign(inquiryUrl("你好，我想查詢自選砌機報價。\n用途："+use+"\n預算：HK$"+budget+"\n其他需求："+(notes.trim()||"待商議")));}}>
    <h2>建立報價需求</h2><label>用途<select value={use} onChange={e=>setUse(e.target.value)}>{["電競遊戲","3D 創作 / 工作站","AI 工作站","日常及辦公","其他"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label>預算（HKD）<input type="number" min="1" step="1" required value={budget} onChange={e=>setBudget(e.target.value)} placeholder="例如 10000"/></label>
    <label>其他硬件需求（選填）<textarea value={notes} onChange={e=>setNotes(e.target.value)} maxLength={500} placeholder="遊戲、軟件、機箱尺寸、已有零件等"/></label>
    <button className="primary" disabled={!valid} type="submit">在 WhatsApp 開啟報價查詢 ↗</button><small>資料只在你的瀏覽器組成查詢訊息；由你在 WhatsApp 確認及發送。</small>
  </form>;
}
