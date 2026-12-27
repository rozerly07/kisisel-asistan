import type { Metadata } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "../panel.css";
const head = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["600"], variable: "--head", display: "swap" });
const body = Jost({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--body", display: "swap" });
export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Yönetim paneli | Roze Danışmanlık", robots: { index: false, follow: false }, icons: { icon: "/favicon.svg" } };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="tr" className={`${head.variable} ${body.variable}`}><body>{children}</body></html>;
}
