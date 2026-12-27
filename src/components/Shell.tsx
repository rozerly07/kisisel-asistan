import Motion from "./Motion";
import Nav from "./Nav";
import NavDust from "./NavDust";
import TopSun from "./TopSun";
import type { Content } from "@/lib/content";
import { PAGES, pageHref, t, type Lang, type PageSlug } from "@/lib/schema";
import { UI } from "@/lib/ui";

export default function Shell({ c, lang, current, otherHref, children }: { c: Content; lang: Lang; current: PageSlug | null; otherHref?: string; children: React.ReactNode }) {
  const u = UI[lang], s = c.settings, other: Lang = lang === "tr" ? "en" : "tr";
  const links = PAGES.map((p) => ({ href: pageHref(p.slug, lang), label: t(c.page(p.slug), "menu", lang), current: p.slug === current }));
  const tel = t(s, "telefon", lang), mail = t(s, "eposta", lang);
  return (
    <>
      <Motion />
      <a className="skip" href="#icerik">{u.skip}</a>
      <header className="top">
        <div className="wrap top-in">
          <a className="logo" href={pageHref("anasayfa", lang)}><img src="/marka/roze-logo-siyah-zemin.svg" width="372" height="144" alt={`${t(s, "firma", lang)}, ${u.home}`} /></a>
          <Nav links={links} other={{ href: otherHref ?? pageHref(current ?? "anasayfa", other), label: u.other, lang: other }} labels={{ menu: u.menu, close: u.close, nav: u.mainNav }} />
        </div>
        <NavDust />
      </header>
      <main id="icerik">{children}</main>
      <footer className="foot">
        <div className="wrap foot-in">
          <div>
            <img src="/marka/roze-logo-siyah-zemin.svg" width="372" height="144" alt={t(s, "firma", lang)} loading="lazy" />
            <p className="foot-slogan">{t(s, "slogan", lang)}</p>
            <p>{t(s, "tanim", lang)}</p>
          </div>
          <ul>{links.map((l) => <li key={l.href}><a href={l.href}>{l.label}</a></li>)}</ul>
          <address>
            {t(s, "adres", lang)}<br />
            <a href={`tel:${tel.replace(/[^+\d]/g, "")}`}>{tel}</a>
            {mail && <><br /><a href={`mailto:${mail}`}>{mail}</a></>}
            <br />{t(s, "saatler", lang)}
          </address>
        </div>
        <TopSun label={u.toTop} />
        <p className="wrap foot-note">© {new Date().getFullYear()} {t(s, "firma", lang)}. {t(s, "dipnot", lang)}</p>
      </footer>
    </>
  );
}
