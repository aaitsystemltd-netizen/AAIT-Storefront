import { ServicePage } from "../../components/service-page";
import { QuoteForm } from "./quote-form";
export const metadata = { title:"自選砌機報價 | AAI.T." };
export default function Page() {
  return <ServicePage title="自選砌機" eyebrow="CUSTOM PC / QUOTE" description="按你的預算及實際用途，向門市提交配置需求。現階段為人工報價查詢，並非即時庫存或自動相容性驗證。" items={["電競遊戲","創作與工作站","日常及辦公"]} message="你好，我想查詢自選砌機報價。"><QuoteForm/></ServicePage>;
}
