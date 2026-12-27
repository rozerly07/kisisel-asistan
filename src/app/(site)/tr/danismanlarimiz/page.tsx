import { PageHead, PagePhoto, PageText, TeamList } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe Danışmanlarımız sayfası: /tr/danismanlarimiz
export const generateMetadata = () => pageMetadata("danismanlarimiz", "tr");

export default async function Danismanlarimiz() {
  const c = await getContent(), d = c.page("danismanlarimiz");
  return (
    <Shell c={c} lang="tr" current="danismanlarimiz">
      <PageHead d={d} lang="tr" />
      <PagePhoto d={d} lang="tr" />
      <PageText d={d} lang="tr" />
      <TeamList c={c} lang="tr" />
    </Shell>
  );
}
