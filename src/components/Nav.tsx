"use client";
import { useEffect, useState } from "react";

type Link = { href: string; label: string; current: boolean };
export default function Nav({ links, other, labels }: { links: Link[]; other: { href: string; label: string; lang: string }; labels: { menu: string; close: string; nav: string } }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const key = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const wide = matchMedia("(min-width: 1080px)");
    const close = () => setOpen(false);
    document.body.style.overflow = "hidden";
    addEventListener("keydown", key);
    wide.addEventListener("change", close);
    return () => { document.body.style.overflow = ""; removeEventListener("keydown", key); wide.removeEventListener("change", close); };
  }, [open]);
  return (
    <>
      <a className="lang" href={other.href} hrefLang={other.lang} lang={other.lang}>{other.label}</a>
      <button className="burger" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
        <span aria-hidden="true" className={open ? "bars x" : "bars"} />{open ? labels.close : labels.menu}
      </button>
      <nav id="menu" className={open ? "nav open" : "nav"} aria-label={labels.nav}>
        {links.map((l) => <a key={l.href} href={l.href} aria-current={l.current ? "page" : undefined}>{l.label}</a>)}
      </nav>
    </>
  );
}
