// İçerik türleri: hem yönetim panelindeki formlar hem de site bu tanımı kullanır.
export type Lang = "tr" | "en";
export const LANGS: Lang[] = ["tr", "en"];
export type Loc = { tr: string; en: string };
export type Value = string | Loc;
export type Data = Record<string, Value>;
export type ItemType = "sayfa" | "hizmet" | "danisman" | "galeri" | "makale" | "ayar";
export type Item = { id: number; type: ItemType; slug: string; sort: number; published: boolean; data: Data; updated_at: string };

export type Field = {
  key: string;
  label: string;
  kind: "text" | "textarea" | "rich" | "image" | "date" | "url";
  loc?: boolean;
  required?: boolean;
  help?: string;
  only?: string[]; // yalnızca bu sayfalarda göster (sayfa slug'ı)
};
export type TypeDef = { title: string; one: string; intro: string; fixed: boolean; titleKey: string; fields: Field[] };

const image: Field = { key: "gorsel", label: "Fotoğraf", kind: "image" };
const alt: Field = { key: "gorsel_alt", label: "Fotoğrafta ne görünüyor?", kind: "text", loc: true, help: "Görme engelli ziyaretçiler ve arama motorları için kısa açıklama." };

export const TYPES: Record<ItemType, TypeDef> = {
  sayfa: {
    title: "Sayfalar", one: "sayfa", titleKey: "baslik", fixed: true,
    intro: "Sitedeki 7 sayfanın başlık, giriş yazısı, metin ve fotoğrafları.",
    fields: [
      { key: "menu", label: "Menüdeki adı", kind: "text", loc: true, required: true },
      { key: "baslik", label: "Sayfa başlığı", kind: "text", loc: true, required: true },
      { key: "giris", label: "Giriş yazısı", kind: "textarea", loc: true },
      { key: "bolum_baslik", label: "Metin bölümünün başlığı", kind: "text", loc: true, only: ["anasayfa", "kurumsal"] },
      { key: "metin", label: "Sayfa metni", kind: "rich", loc: true, help: "Başlık, liste ve tablo ekleyebilirsiniz." },
      image, alt,
      { key: "video", label: "Video bağlantısı", kind: "url", loc: true, only: ["anasayfa"], help: "Göstermek istediğiniz videonun bağlantısını yapıştırın. İkisi de boşsa video bölümü sitede görünmez." },
      { key: "video_baslik", label: "Video bölümünün başlığı", kind: "text", loc: true, only: ["anasayfa"] },
      { key: "video_metin", label: "Video açıklaması", kind: "textarea", loc: true, only: ["anasayfa"] },
    ],
  },
  hizmet: {
    title: "Hizmetler", one: "hizmet", titleKey: "baslik", fixed: false,
    intro: "Hizmetler sayfasında ve anasayfada görünen danışmanlık hizmetleri.",
    fields: [
      { key: "baslik", label: "Hizmet adı", kind: "text", loc: true, required: true },
      { key: "ozet", label: "Kısa tanıtım (anasayfada görünür)", kind: "textarea", loc: true, required: true },
      { key: "metin", label: "Ayrıntılı açıklama", kind: "rich", loc: true },
      image, alt,
    ],
  },
  danisman: {
    title: "Danışmanlar", one: "danışman", titleKey: "ad", fixed: false,
    intro: "Danışmanlarımız sayfasındaki kişiler.",
    fields: [
      { key: "ad", label: "Ad soyad", kind: "text", required: true },
      { key: "unvan", label: "Unvan", kind: "text", loc: true, required: true },
      { key: "bilgi", label: "Kısa bilgi", kind: "textarea", loc: true, required: true },
      image,
    ],
  },
  galeri: {
    title: "Galeri", one: "galeri öğesi", titleKey: "baslik", fixed: false,
    intro: "Galerideki fotoğraf ve videolar. Video adresi girilen öğe video olarak gösterilir.",
    fields: [
      { key: "baslik", label: "Başlık", kind: "text", loc: true, required: true },
      { key: "aciklama", label: "Açıklama", kind: "textarea", loc: true, required: true },
      image,
      { key: "video", label: "Video bağlantısı", kind: "url", loc: true, help: "Video ekliyorsanız bağlantısını yapıştırın. Fotoğraf ekliyorsanız boş bırakın." },
    ],
  },
  makale: {
    title: "Makaleler", one: "makale", titleKey: "baslik", fixed: false,
    intro: "Blog yazıları. Her yazının kategorisi ve etiketleri vardır.",
    fields: [
      { key: "baslik", label: "Başlık", kind: "text", loc: true, required: true },
      { key: "ozet", label: "Özet", kind: "textarea", loc: true, required: true },
      { key: "metin", label: "Yazı", kind: "rich", loc: true, required: true },
      { key: "kategori", label: "Kategori", kind: "text", loc: true, required: true },
      { key: "etiketler", label: "Etiketler", kind: "text", loc: true, required: true, help: "Virgülle ayırın. Örnek: turquality, ihracat, hazır giyim" },
      { key: "tarih", label: "Tarih", kind: "date", required: true },
      image, alt,
    ],
  },
  ayar: {
    title: "İletişim ve genel", one: "ayar", titleKey: "firma", fixed: true,
    intro: "Slogan, adres, telefon ve sitenin her sayfasında görünen bilgiler.",
    fields: [
      { key: "firma", label: "Firma adı", kind: "text", loc: true, required: true },
      { key: "slogan", label: "Slogan", kind: "text", loc: true, required: true },
      { key: "tanim", label: "Kısa firma tanımı", kind: "textarea", loc: true },
      { key: "adres", label: "Adres", kind: "textarea", loc: true, required: true },
      { key: "saatler", label: "Çalışma saatleri", kind: "text", loc: true },
      { key: "telefon", label: "Telefon", kind: "text", required: true },
      { key: "eposta", label: "E-posta", kind: "text", help: "Boş bırakılırsa sitede görünmez." },
      { key: "harita", label: "Haritada gösterilecek yer", kind: "text", required: true, help: "Google Haritalar'da aratılan metin. Örnek: İstanbul Modern, Beyoğlu, İstanbul" },
      { key: "dipnot", label: "Alt bilgi notu", kind: "text", loc: true },
    ],
  },
};
export const TYPE_ORDER: ItemType[] = ["sayfa", "makale", "galeri", "hizmet", "danisman", "ayar"];
export const isType = (v: string): v is ItemType => Object.hasOwn(TYPES, v);

// Sayfaların adresleri sabittir; adları panelden değişir.
export const PAGES = [
  { slug: "anasayfa", tr: "", en: "" },
  { slug: "kurumsal", tr: "kurumsal", en: "corporate" },
  { slug: "hizmetler", tr: "hizmetler", en: "services" },
  { slug: "danismanlarimiz", tr: "danismanlarimiz", en: "our-consultants" },
  { slug: "galeri", tr: "galeri", en: "gallery" },
  { slug: "makaleler", tr: "makaleler", en: "articles" },
  { slug: "iletisim", tr: "iletisim", en: "contact" },
] as const;
export type PageSlug = (typeof PAGES)[number]["slug"];
export function pageHref(slug: PageSlug, lang: Lang) {
  const p = PAGES.find((x) => x.slug === slug)!;
  return p[lang] ? `/${lang}/${p[lang]}` : `/${lang}`;
}

/** Dildeki değeri verir; o dil boşsa Türkçesine düşer. */
export function t(data: Data, key: string, lang: Lang): string {
  const v = data[key];
  if (v == null) return "";
  return typeof v === "string" ? v : v[lang] || v.tr || "";
}
export function slugify(s: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", ö: "o", ş: "s", ü: "u" };
  return s.replace(/İ/g, "i").toLowerCase().replace(/[çğıöşü]/g, (c) => map[c])
    .normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/['’®]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 90);
}
/** Makalenin adresi o dildeki başlığından oluşur. */
export const articleSlug = (a: Item, lang: Lang) => slugify(t(a.data, "baslik", lang)) || String(a.id);
export const articleHref = (a: Item, lang: Lang) => `${pageHref("makaleler", lang)}/${articleSlug(a, lang)}`;

export type VideoSource = { kind: "youtube"; id: string } | { kind: "file"; src: string };
/** YouTube linkini ya da sitenin kendi video dosyasını (/video/ad.mp4) tanır. */
export function videoSource(value: string): VideoSource | null {
  if (/^\/video\/[\w-]+\.(mp4|webm)$/.test(value)) return { kind: "file", src: value };
  const id = youtubeId(value);
  return id ? { kind: "youtube", id } : null;
}
export function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/))([\w-]{11})(?![\w-])/);
  return m ? m[1] : null;
}
