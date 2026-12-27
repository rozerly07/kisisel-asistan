import ContactForm from "@/components/ContactForm";
import HeroSun from "@/components/HeroSun";
import Video from "@/components/Video";
import type { Content } from "@/lib/content";
import { wrapTables } from "@/lib/html";
import { articleHref, pageHref, t, videoSource, type Data, type Item, type Lang } from "@/lib/schema";
import { UI } from "@/lib/ui";

// Sayfaların ortak bölümleri. Her sayfa dosyası bu bölümlerden kendine gerekenleri sıralar;
// yazılar ve fotoğraflar yönetim panelinden gelir.

type Sec = { c: Content; lang: Lang };

export function Photo({ d, lang, eager, k = "gorsel_alt" }: { d: Data; lang: Lang; eager?: boolean; k?: string }) {
  const src = t(d, "gorsel", lang);
  return src ? <img src={src} alt={t(d, k, lang)} loading={eager ? "eager" : "lazy"} decoding="async" /> : <span className="no-photo" aria-hidden="true" />;
}
export const Rich = ({ html }: { html: string }) => (html ? <div className="rich" dangerouslySetInnerHTML={{ __html: wrapTables(html) }} /> : null);
const tags = (d: Data, lang: Lang) => t(d, "etiketler", lang).split(",").map((x) => x.trim()).filter(Boolean);
const fmt = (d: string, lang: Lang) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

export function ContactInfo({ s, lang }: { s: Data; lang: Lang }) {
  const u = UI[lang], tel = t(s, "telefon", lang), mail = t(s, "eposta", lang), hours = t(s, "saatler", lang);
  return (
    <dl className="info">
      <div><dt>{u.address}</dt><dd>{t(s, "adres", lang)}</dd></div>
      <div><dt>{u.phone}</dt><dd><a href={`tel:${tel.replace(/[^+\d]/g, "")}`}>{tel}</a></dd></div>
      {mail && <div><dt>{u.email}</dt><dd><a href={`mailto:${mail}`}>{mail}</a></dd></div>}
      {hours && <div><dt>{u.hours}</dt><dd>{hours}</dd></div>}
    </dl>
  );
}

/** Alt sayfaların siyah başlık alanı */
export function PageHead({ d, lang }: { d: Data; lang: Lang }) {
  return (
    <section className="page-head">
      <span className="head-sun" aria-hidden="true"><img src="/marka/roze-gunes-altin.svg" alt="" /></span>
      <div className="wrap"><h1>{t(d, "baslik", lang)}</h1><p>{t(d, "giris", lang)}</p></div>
    </section>
  );
}

/** Panelden eklenirse sayfanın büyük fotoğrafı */
export function PagePhoto({ d, lang }: { d: Data; lang: Lang }) {
  return t(d, "gorsel", lang) ? <figure className="wrap page-photo"><Photo d={d} lang={lang} eager /></figure> : null;
}

/** Panelden eklenirse sayfanın giriş metni */
export function PageText({ d, lang }: { d: Data; lang: Lang }) {
  const text = t(d, "metin", lang);
  return text ? <div className="wrap lead"><Rich html={text} /></div> : null;
}

/* ---------- Anasayfa bölümleri ---------- */

/** Açılış: slogan ve doğan güneş */
export function Hero({ c, lang }: Sec) {
  const u = UI[lang], d = c.page("anasayfa");
  return (
    <section className="hero">
      <div className="hero-sky">
        <HeroSun />
        <div className="wrap hero-text">
          <h1>{t(d, "baslik", lang)}</h1>
          <p>{t(d, "giris", lang)}</p>
          <p className="acts"><a className="btn gold" href={pageHref("iletisim", lang)}>{u.contactCta}</a><a className="btn line" href={pageHref("hizmetler", lang)}>{u.servicesCta}</a></p>
        </div>
      </div>
      <div className="hero-land"><Photo d={d} lang={lang} eager /></div>
    </section>
  );
}

/** Hakkımızda yazısının bir bölümü */
export function AboutPart({ c, lang }: Sec) {
  const u = UI[lang], d = c.page("anasayfa");
  return (
    <section className="wrap about">
      <h2>{t(d, "bolum_baslik", lang)}</h2>
      <div><Rich html={t(d, "metin", lang)} /><p><a className="more" href={pageHref("kurumsal", lang)}>{u.aboutMore}</a></p></div>
    </section>
  );
}

/** Hizmetlerin kısa tanıtımları */
export function ServicesPart({ c, lang }: Sec) {
  const u = UI[lang];
  return (
    <section className="services-home">
      <div className="wrap">
        <div className="sec-head"><h2>{u.services}</h2><a className="more" href={pageHref("hizmetler", lang)}>{u.allServices}</a></div>
        <ul className="svc">
          {c.of("hizmet").map((h) => (
            <li key={h.id}><a href={`${pageHref("hizmetler", lang)}#h${h.id}`}>
              <span className="shot"><Photo d={{ ...h.data, gorsel_alt: "" }} lang={lang} /></span>
              <h3>{t(h.data, "baslik", lang)}</h3><p>{t(h.data, "ozet", lang)}</p>
            </a></li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Gömülü tanıtım videosu */
export function FilmPart({ c, lang }: Sec) {
  const u = UI[lang], d = c.page("anasayfa"), vid = videoSource(t(d, "video", lang));
  if (!vid) return null;
  return (
    <section className="film"><div className="wrap">
      <div className="film-text"><h2>{t(d, "video_baslik", lang)}</h2><p>{t(d, "video_metin", lang)}</p></div>
      <Video source={vid} title={t(d, "video_baslik", lang)} play={u.watch} auto />
    </div></section>
  );
}

/** Galeriden örnek fotoğraflar */
export function GalleryPart({ c, lang }: Sec) {
  const u = UI[lang];
  const photos = c.of("galeri").filter((g) => t(g.data, "gorsel", lang) && !t(g.data, "video", lang)).slice(0, 5);
  return (
    <section className="wrap strip-sec">
      <div className="sec-head"><h2>{u.gallery}</h2><a className="more" href={pageHref("galeri", lang)}>{u.allGallery}</a></div>
      <div className="strip">{photos.map((g) => <figure key={g.id}><a href={`${pageHref("galeri", lang)}#g${g.id}`}><Photo d={g.data} k="baslik" lang={lang} /></a></figure>)}</div>
    </section>
  );
}

/** İletişim bilgileri */
export function ContactPart({ c, lang }: Sec) {
  const u = UI[lang];
  return (
    <section className="contact-band"><div className="wrap">
      <div><h2>{t(c.page("iletisim"), "giris", lang)}</h2><a className="btn gold" href={pageHref("iletisim", lang)}>{u.contactCta}</a></div>
      <ContactInfo s={c.settings} lang={lang} />
    </div></section>
  );
}

/* ---------- Alt sayfa bölümleri ---------- */

/** Hizmetler: fotoğraf, ad ve açıklama */
export function ServiceList({ c, lang }: Sec) {
  return (
    <div className="wrap svc-list">
      {c.of("hizmet").map((h) => (
        <section key={h.id} id={`h${h.id}`}>
          <figure><Photo d={h.data} lang={lang} /></figure>
          <div><h2>{t(h.data, "baslik", lang)}</h2><Rich html={t(h.data, "metin", lang)} /></div>
        </section>
      ))}
    </div>
  );
}

/** Danışmanlar: fotoğraf, unvan ve kısa bilgi */
export function TeamList({ c, lang }: Sec) {
  return (
    <ul className="wrap team">
      {c.of("danisman").map((p) => (
        <li key={p.id}>
          <Photo d={p.data} k="ad" lang={lang} />
          <h2>{t(p.data, "ad", lang)}</h2><p className="role">{t(p.data, "unvan", lang)}</p><p>{t(p.data, "bilgi", lang)}</p>
        </li>
      ))}
    </ul>
  );
}

/** Galeri: başlıklı ve açıklamalı fotoğraflar ve video */
export function GalleryGrid({ c, lang }: Sec) {
  return (
    <div className="wrap gallery">
      {c.of("galeri").map((g) => {
        const video = videoSource(t(g.data, "video", lang)), title = t(g.data, "baslik", lang);
        if (!video && !t(g.data, "gorsel", lang)) return null;
        return (
          <figure key={g.id} id={`g${g.id}`} className={video ? "is-video" : ""}>
            {video ? <Video source={video} title={title} play={UI[lang].watch} /> : <Photo d={g.data} k="baslik" lang={lang} />}
            <figcaption><strong>{title}</strong>{t(g.data, "aciklama", lang)}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

/** Makale listesi: en yeni yazı üstte */
export function ArticleList({ c, lang }: Sec) {
  const u = UI[lang];
  const list = [...c.of("makale")].sort((a, b) => t(b.data, "tarih", lang).localeCompare(t(a.data, "tarih", lang)));
  return (
    <div className="wrap articles">
      {list.map((a) => (
        <article key={a.id}>
          <a className="shot" href={articleHref(a, lang)} tabIndex={-1} aria-hidden="true"><Photo d={{ ...a.data, gorsel_alt: "" }} lang={lang} /></a>
          <div>
            <p className="meta"><span className="cat">{t(a.data, "kategori", lang)}</span><time dateTime={t(a.data, "tarih", lang)}>{fmt(t(a.data, "tarih", lang), lang)}</time></p>
            <h2><a href={articleHref(a, lang)}>{t(a.data, "baslik", lang)}</a></h2>
            <p>{t(a.data, "ozet", lang)}</p>
            <ul className="tags" aria-label={u.tags}>{tags(a.data, lang).map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </article>
      ))}
    </div>
  );
}

/** Tek bir makale: yazı, kategori ve etiketler */
export function Article({ a, lang }: { a: Item; lang: Lang }) {
  const u = UI[lang], d = a.data;
  return (
    <article className="post">
      <header className="page-head"><div className="wrap">
        <p className="meta"><span className="cat">{t(d, "kategori", lang)}</span><time dateTime={t(d, "tarih", lang)}>{fmt(t(d, "tarih", lang), lang)}</time></p>
        <h1>{t(d, "baslik", lang)}</h1><p>{t(d, "ozet", lang)}</p>
      </div></header>
      <div className="wrap post-body">
        <figure><Photo d={d} lang={lang} eager /></figure>
        <Rich html={t(d, "metin", lang)} />
        <dl className="post-foot">
          <div><dt>{u.category}</dt><dd>{t(d, "kategori", lang)}</dd></div>
          <div><dt>{u.tags}</dt><dd><ul className="tags">{tags(d, lang).map((x) => <li key={x}>{x}</li>)}</ul></dd></div>
        </dl>
        <p><a className="more" href={pageHref("makaleler", lang)}>{u.back}</a></p>
      </div>
    </article>
  );
}

/** Adres, telefon ve iletişim formu */
export function ContactArea({ c, lang }: Sec) {
  const u = UI[lang];
  return (
    <div className="wrap contact">
      <div><h2>{u.contact}</h2><ContactInfo s={c.settings} lang={lang} /><Rich html={t(c.page("iletisim"), "metin", lang)} /></div>
      <div><h2>{u.formTitle}</h2><ContactForm lang={lang} /></div>
    </div>
  );
}

/** Google Haritalar */
export function ContactMap({ c, lang }: Sec) {
  const place = encodeURIComponent(t(c.settings, "harita", lang));
  return <iframe className="map" title={UI[lang].map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://www.google.com/maps?q=${place}&hl=${lang}&z=15&output=embed`} />;
}

/** Bulunamayan adresler */
export function Missing({ lang }: { lang: Lang }) {
  const u = UI[lang];
  return (
    <section className="page-head nf"><div className="wrap">
      <h1>{u.nfTitle}</h1><p>{u.nfText}</p>
      <p className="acts"><a className="btn gold" href={`/${lang}`}>{u.nfHome}</a></p>
    </div></section>
  );
}
