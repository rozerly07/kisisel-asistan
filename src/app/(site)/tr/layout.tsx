import Document from "@/components/Document";

export { metadata, viewport } from "@/components/Document";
export const dynamic = "force-dynamic"; // panelde yapılan değişiklik hemen görünsün

export default function Layout({ children }: { children: React.ReactNode }) {
  return <Document lang="tr">{children}</Document>;
}
