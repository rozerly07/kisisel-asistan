import { GalleryGrid, PageHead, PagePhoto, PageText } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Gallery sayfası: /en/gallery
export const generateMetadata = () => pageMetadata("galeri", "en");

export default async function Gallery() {
  const c = await getContent(), d = c.page("galeri");
  return (
    <Shell c={c} lang="en" current="galeri">
      <PageHead d={d} lang="en" />
      <PagePhoto d={d} lang="en" />
      <PageText d={d} lang="en" />
      <GalleryGrid c={c} lang="en" />
    </Shell>
  );
}
