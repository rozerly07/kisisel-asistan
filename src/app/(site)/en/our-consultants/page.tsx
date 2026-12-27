import { PageHead, PagePhoto, PageText, TeamList } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Our consultants sayfası: /en/our-consultants
export const generateMetadata = () => pageMetadata("danismanlarimiz", "en");

export default async function OurConsultants() {
  const c = await getContent(), d = c.page("danismanlarimiz");
  return (
    <Shell c={c} lang="en" current="danismanlarimiz">
      <PageHead d={d} lang="en" />
      <PagePhoto d={d} lang="en" />
      <PageText d={d} lang="en" />
      <TeamList c={c} lang="en" />
    </Shell>
  );
}
