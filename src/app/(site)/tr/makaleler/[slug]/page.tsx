import { notFound } from "next/navigation";
import { Article } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { articleMetadata, findArticle } from "@/lib/metadata";
import { articleHref } from "@/lib/schema";

// Türkçe tek makale sayfası: /tr/makaleler/makalenin-basligi
type Props = { params: Promise<{ slug: string }> };
export const generateMetadata = async ({ params }: Props) => articleMetadata((await params).slug, "tr");

export default async function Makale({ params }: Props) {
  const article = await findArticle((await params).slug, "tr");
  if (!article) notFound();
  return (
    <Shell c={await getContent()} lang="tr" current="makaleler" otherHref={articleHref(article, "en")}>
      <Article a={article} lang="tr" />
    </Shell>
  );
}
