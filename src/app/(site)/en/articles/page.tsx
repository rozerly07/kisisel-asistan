import { ArticleList, PageHead, PagePhoto, PageText } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Articles sayfası: /en/articles
export const generateMetadata = () => pageMetadata("makaleler", "en");

export default async function Articles() {
  const c = await getContent(), d = c.page("makaleler");
  return (
    <Shell c={c} lang="en" current="makaleler">
      <PageHead d={d} lang="en" />
      <PagePhoto d={d} lang="en" />
      <PageText d={d} lang="en" />
      <ArticleList c={c} lang="en" />
    </Shell>
  );
}
