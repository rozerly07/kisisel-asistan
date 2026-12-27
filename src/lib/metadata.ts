import "server-only";
import type { Metadata } from "next";
import { getContent } from "./content";
import { articleHref, articleSlug, pageHref, t, type Data, type Item, type Lang, type PageSlug } from "./schema";

async function build(d: Data, lang: Lang, href: (l: Lang) => string, home: boolean, text: string): Promise<Metadata> {
  const c = await getContent(), firm = t(c.settings, "firma", lang);
  const title = home ? `${firm} | ${t(c.settings, "slogan", lang)}` : `${t(d, "baslik", lang)} | ${firm}`;
  const description = t(d, text, lang);
  const image = (!home && t(d, "gorsel", lang)) || "/gorseller/anasayfa.jpg"; // paylaşım önizlemesi
  return {
    title, description,
    alternates: { canonical: href(lang), languages: { tr: href("tr"), en: href("en") } },
    openGraph: { title, description, locale: lang === "tr" ? "tr_TR" : "en_GB", images: image ? [image] : [] },
  };
}

/** Sayfanın tarayıcı başlığı ve arama motoru bilgileri */
export async function pageMetadata(slug: PageSlug, lang: Lang) {
  return build((await getContent()).page(slug), lang, (l) => pageHref(slug, l), slug === "anasayfa", "giris");
}

/** Adresteki makaleyi bulur */
export async function findArticle(slug: string, lang: Lang): Promise<Item | undefined> {
  let name: string;
  try { name = decodeURIComponent(slug); } catch { return undefined; }
  return (await getContent()).of("makale").find((a) => articleSlug(a, lang) === name);
}
export async function articleMetadata(slug: string, lang: Lang): Promise<Metadata> {
  const a = await findArticle(slug, lang);
  return a ? build(a.data, lang, (l) => articleHref(a, l), false, "ozet") : { title: "404", robots: { index: false } };
}
