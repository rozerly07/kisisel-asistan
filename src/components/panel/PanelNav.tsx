"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
export default function PanelNav({ links }: { links: { href: string; label: string; badge?: number }[] }) {
  const path = usePathname();
  return <nav aria-label="Panel menüsü">{links.map((l) => (
    <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? "page" : undefined}>{l.label}{!!l.badge && <b>{l.badge}</b>}</Link>
  ))}</nav>;
}
