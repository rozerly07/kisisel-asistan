import { PageHead, PagePhoto, PageText, ServiceList } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Services sayfası: /en/services
export const generateMetadata = () => pageMetadata("hizmetler", "en");

export default async function Services() {
  const c = await getContent(), d = c.page("hizmetler");
  return (
    <Shell c={c} lang="en" current="hizmetler">
      <PageHead d={d} lang="en" />
      <PagePhoto d={d} lang="en" />
      <PageText d={d} lang="en" />
      <ServiceList c={c} lang="en" />
    </Shell>
  );
}
