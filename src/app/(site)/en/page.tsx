import { AboutPart, ContactPart, FilmPart, GalleryPart, Hero, ServicesPart } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Home sayfası: /en
export const generateMetadata = () => pageMetadata("anasayfa", "en");

export default async function Home() {
  const c = await getContent();
  return (
    <Shell c={c} lang="en" current="anasayfa">
      <Hero c={c} lang="en" />
      <AboutPart c={c} lang="en" />
      <ServicesPart c={c} lang="en" />
      <FilmPart c={c} lang="en" />
      <GalleryPart c={c} lang="en" />
      <ContactPart c={c} lang="en" />
    </Shell>
  );
}
