import { ArticleList, PageHead, PagePhoto, PageText } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe Makaleler sayfası: /tr/makaleler
export const generateMetadata = () => pageMetadata("makaleler", "tr");

export default async function Makaleler() {
  const c = await getContent(), d = c.page("makaleler");
  return (
    <Shell c={c} lang="tr" current="makaleler">
      <PageHead d={d} lang="tr" />
      <PagePhoto d={d} lang="tr" />
      <PageText d={d} lang="tr" />
      <ArticleList c={c} lang="tr" />
    </Shell>
  );
}
