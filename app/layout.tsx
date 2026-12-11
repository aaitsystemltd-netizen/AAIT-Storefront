import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "TKO101 | 香港電腦及自選砌機",
  description: "TKO101 香港電腦硬件、網上購物、自選砌機及門市技術服務。",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="zh-Hant-HK"><body>{children}</body></html>;
}
