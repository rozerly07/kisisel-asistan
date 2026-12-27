import { AboutPart, ContactPart, FilmPart, GalleryPart, Hero, ServicesPart } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe Anasayfa sayfası: /tr
export const generateMetadata = () => pageMetadata("anasayfa", "tr");

export default async function Anasayfa() {
  const c = await getContent();
  return (
    <Shell c={c} lang="tr" current="anasayfa">
      <Hero c={c} lang="tr" />
      <AboutPart c={c} lang="tr" />
      <ServicesPart c={c} lang="tr" />
      <FilmPart c={c} lang="tr" />
      <GalleryPart c={c} lang="tr" />
      <ContactPart c={c} lang="tr" />
    </Shell>
  );
}
