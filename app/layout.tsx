import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "AAI.T. | 香港電腦及自選砌機",
  description: "AA I.T. System Limited 灣仔電腦城，電腦組裝、硬件及維修服務。",
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="zh-Hant-HK"><body>{children}</body></html>;
}
