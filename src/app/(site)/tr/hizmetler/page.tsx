import { PageHead, PagePhoto, PageText, ServiceList } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe Hizmetler sayfası: /tr/hizmetler
export const generateMetadata = () => pageMetadata("hizmetler", "tr");

export default async function Hizmetler() {
  const c = await getContent(), d = c.page("hizmetler");
  return (
    <Shell c={c} lang="tr" current="hizmetler">
      <PageHead d={d} lang="tr" />
      <PagePhoto d={d} lang="tr" />
      <PageText d={d} lang="tr" />
      <ServiceList c={c} lang="tr" />
    </Shell>
  );
}
