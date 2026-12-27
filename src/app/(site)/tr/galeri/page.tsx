import { GalleryGrid, PageHead, PagePhoto, PageText } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe Galeri sayfası: /tr/galeri
export const generateMetadata = () => pageMetadata("galeri", "tr");

export default async function Galeri() {
  const c = await getContent(), d = c.page("galeri");
  return (
    <Shell c={c} lang="tr" current="galeri">
      <PageHead d={d} lang="tr" />
      <PagePhoto d={d} lang="tr" />
      <PageText d={d} lang="tr" />
      <GalleryGrid c={c} lang="tr" />
    </Shell>
  );
}
