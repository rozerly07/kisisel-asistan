import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ContactForm from "@/components/ContactForm";
import Shell from "@/components/Shell";
import Video from "@/components/Video";
import { getContent, type Content } from "@/lib/content";
import { wrapTables } from "@/lib/html";
import { PAGES, pageHref, slugify, t, youtubeId, type Data, type Item, type Lang, type PageSlug } from "@/lib/schema";
import { UI } from "@/lib/ui";

export const dynamic = "force-dynamic";
type Props = { params: Promise<{ lang: string; path?: string[] }> };

const articleSlug = (a: Item, lang: Lang) => slugify(t(a.data, "baslik", lang)) || String(a.id);
const articleHref = (a: Item, lang: Lang) => `${pageHref("makaleler", lang)}/${articleSlug(a, lang)}`;

async function resolve(params: Props["params"]) {
  const { lang, path = [] } = await params;
  if (lang !== "tr" && lang !== "en") return null;
  const page = PAGES.find((p) => p[lang] === (path[0] ?? ""));
  if (!page || path.length > (page.slug === "makaleler" ? 2 : 1)) return null;
  const c = await getContent();
  const article = path[1] ? c.of("makale").find((a) => articleSlug(a, lang) === decodeURIComponent(path[1])) : undefined;
  if (path[1] && !article) return null;
  const href = (l: Lang) => (article ? articleHref(article, l) : pageHref(page.slug, l));
  return { lang: lang as Lang, slug: page.slug as PageSlug, c, article, href };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const r = await resolve(params);
  if (!r) return { title: "404", robots: { index: false } };
  const { lang, slug, c, article, href } = r;
  const d = article?.data ?? c.page(slug), firm = t(c.settings, "firma", lang);
  const title = slug === "anasayfa" ? `${firm} | ${t(c.settings, "slogan", lang)}` : `${t(d, "baslik", lang)} | ${firm}`;
  const description = t(d, article ? "ozet" : "giris", lang);
  const image = t(d, "gorsel", lang) || t(c.page("anasayfa"), "gorsel", lang);
  return {
    title, description,
    alternates: { canonical: href(lang), languages: { tr: href("tr"), en: href("en") } },
    openGraph: { title, description, locale: lang === "tr" ? "tr_TR" : "en_GB", images: image ? [image] : [] },
  };
}

function Photo({ d, lang, eager, k = "gorsel_alt" }: { d: Data; lang: Lang; eager?: boolean; k?: string }) {
  const src = t(d, "gorsel", lang);
  return src ? <img src={src} alt={t(d, k, lang)} loading={eager ? "eager" : "lazy"} decoding="async" /> : <span className="no-photo" aria-hidden="true" />;
}
const Rich = ({ html }: { html: string }) => (html ? <div className="rich" dangerouslySetInnerHTML={{ __html: wrapTables(html) }} /> : null);
const tags = (d: Data, lang: Lang) => t(d, "etiketler", lang).split(",").map((x) => x.trim()).filter(Boolean);
const fmt = (d: string, lang: Lang) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString(lang === "tr" ? "tr-TR" : "en-GB", { day: "numeric", month: "long", year: "numeric" }) : "");

function ContactInfo({ s, lang }: { s: Data; lang: Lang }) {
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

function Head({ d, lang }: { d: Data; lang: Lang }) {
  return (
    <section className="page-head">
      <img className="head-sun" src="/marka/roze-gunes-altin.svg" alt="" aria-hidden="true" />
      <div className="wrap"><h1>{t(d, "baslik", lang)}</h1><p>{t(d, "giris", lang)}</p></div>
    </section>
  );
}

function ArticleList({ c, lang }: { c: Content; lang: Lang }) {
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

function Home({ c, lang }: { c: Content; lang: Lang }) {
  const u = UI[lang], d = c.page("anasayfa");
  const vid = youtubeId(t(d, "video", lang));
  const photos = c.of("galeri").filter((g) => t(g.data, "gorsel", lang) && !t(g.data, "video", lang)).slice(0, 5);
  return (
    <>
      <section className="hero">
        <div className="hero-sky">
          <img className="sun" src="/marka/roze-gunes-altin.svg" alt="" aria-hidden="true" />
          <div className="wrap hero-text">
            <h1>{t(d, "baslik", lang)}</h1>
            <p>{t(d, "giris", lang)}</p>
            <p className="acts"><a className="btn gold" href={pageHref("iletisim", lang)}>{u.contactCta}</a><a className="btn line" href={pageHref("hizmetler", lang)}>{u.servicesCta}</a></p>
          </div>
        </div>
        <div className="hero-land"><Photo d={d} lang={lang} eager /></div>
      </section>

      <section className="wrap about">
        <h2>{t(d, "bolum_baslik", lang)}</h2>
        <div><Rich html={t(d, "metin", lang)} /><p><a className="more" href={pageHref("kurumsal", lang)}>{u.aboutMore}</a></p></div>
      </section>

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

      {vid && (
        <section className="film"><div className="wrap">
          <div className="film-text"><h2>{t(d, "video_baslik", lang)}</h2><p>{t(d, "video_metin", lang)}</p></div>
          <Video id={vid} title={t(d, "video_baslik", lang)} play={u.watch} />
        </div></section>
      )}

      <section className="wrap strip-sec">
        <div className="sec-head"><h2>{u.gallery}</h2><a className="more" href={pageHref("galeri", lang)}>{u.allGallery}</a></div>
        <div className="strip">{photos.map((g) => <figure key={g.id}><Photo d={g.data} k="baslik" lang={lang} /></figure>)}</div>
      </section>

      <section className="contact-band"><div className="wrap">
        <div><h2>{t(c.page("iletisim"), "giris", lang)}</h2><a className="btn gold" href={pageHref("iletisim", lang)}>{u.contactCta}</a></div>
        <ContactInfo s={c.settings} lang={lang} />
      </div></section>
    </>
  );
}

function Body({ slug, c, lang }: { slug: PageSlug; c: Content; lang: Lang }) {
  const u = UI[lang], d = c.page(slug), text = t(d, "metin", lang);
  if (slug === "anasayfa") return <Home c={c} lang={lang} />;
  if (slug === "kurumsal") return (
    <><Head d={d} lang={lang} />
      <div className="wrap corp">
        <figure><Photo d={d} lang={lang} eager /></figure>
        <h2>{t(d, "bolum_baslik", lang)}</h2>
        <Rich html={text} />
      </div></>
  );
  return (
    <><Head d={d} lang={lang} />
      {t(d, "gorsel", lang) && <figure className="wrap page-photo"><Photo d={d} lang={lang} eager /></figure>}
      {text && slug !== "iletisim" && <div className="wrap lead"><Rich html={text} /></div>}
      {slug === "hizmetler" && <div className="wrap svc-list">{c.of("hizmet").map((h) => (
        <section key={h.id} id={`h${h.id}`}><figure><Photo d={h.data} lang={lang} /></figure>
          <div><h2>{t(h.data, "baslik", lang)}</h2><Rich html={t(h.data, "metin", lang) || `<p></p>`} /></div></section>))}</div>}
      {slug === "danismanlarimiz" && <ul className="wrap team">{c.of("danisman").map((p) => (
        <li key={p.id}><Photo d={{ ...p.data }} k="ad" lang={lang} /><h2>{t(p.data, "ad", lang)}</h2><p className="role">{t(p.data, "unvan", lang)}</p><p>{t(p.data, "bilgi", lang)}</p></li>))}</ul>}
      {slug === "galeri" && <div className="wrap gallery">{c.of("galeri").map((g) => {
        const id = youtubeId(t(g.data, "video", lang)), title = t(g.data, "baslik", lang);
        if (!id && !t(g.data, "gorsel", lang)) return null;
        return <figure key={g.id} className={id ? "is-video" : ""}>{id ? <Video id={id} title={title} play={u.watch} /> : <Photo d={g.data} k="baslik" lang={lang} />}
          <figcaption><strong>{title}</strong>{t(g.data, "aciklama", lang)}</figcaption></figure>;
      })}</div>}
      {slug === "makaleler" && <ArticleList c={c} lang={lang} />}
      {slug === "iletisim" && <>
        <div className="wrap contact">
          <div><h2>{u.contact}</h2><ContactInfo s={c.settings} lang={lang} /><Rich html={text} /></div>
          <div><h2>{u.formTitle}</h2><ContactForm lang={lang} /></div>
        </div>
        <iframe className="map" title={u.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
          src={`https://www.google.com/maps?q=${encodeURIComponent(t(c.settings, "harita", lang))}&hl=${lang}&z=15&output=embed`} />
      </>}
    </>
  );
}

function Article({ a, lang }: { a: Item; lang: Lang }) {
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

export default async function Page({ params }: Props) {
  const r = await resolve(params);
  if (!r) notFound();
  const { lang, slug, c, article, href } = r;
  return (
    <Shell c={c} lang={lang} current={slug} otherHref={href(lang === "tr" ? "en" : "tr")}>
      {article ? <Article a={article} lang={lang} /> : <Body slug={slug} c={c} lang={lang} />}
    </Shell>
  );
}
