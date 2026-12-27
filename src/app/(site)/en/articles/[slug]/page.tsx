import { notFound } from "next/navigation";
import { Article } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { articleMetadata, findArticle } from "@/lib/metadata";
import { articleHref } from "@/lib/schema";

// İngilizce tek makale sayfası: /en/articles/article-title
type Props = { params: Promise<{ slug: string }> };
export const generateMetadata = async ({ params }: Props) => articleMetadata((await params).slug, "en");

export default async function ArticlePage({ params }: Props) {
  const article = await findArticle((await params).slug, "en");
  if (!article) notFound();
  return (
    <Shell c={await getContent()} lang="en" current="makaleler" otherHref={articleHref(article, "tr")}>
      <Article a={article} lang="en" />
    </Shell>
  );
}
