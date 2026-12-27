import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Jost } from "next/font/google";
import "../../site.css";

const head = Cormorant_Garamond({ subsets: ["latin", "latin-ext"], weight: ["600"], variable: "--head", display: "swap" });
const body = Jost({ subsets: ["latin", "latin-ext"], weight: ["400", "500"], variable: "--body", display: "swap" });

const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const metadata: Metadata = {
  metadataBase: new URL(host ? `https://${host}` : "http://localhost:3000"),
  icons: { icon: [{ url: "/favicon.svg", type: "image/svg+xml" }, { url: "/favicon.ico", sizes: "any" }], apple: "/apple-touch-icon.png" },
};
export const viewport: Viewport = { themeColor: "#070707" };

export default async function Layout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  return (
    <html lang={lang === "en" ? "en" : "tr"} className={`${head.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
