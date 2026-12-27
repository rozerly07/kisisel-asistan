import { ContactArea, ContactMap, PageHead, PagePhoto } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// Türkçe İletişim sayfası: /tr/iletisim
export const generateMetadata = () => pageMetadata("iletisim", "tr");

export default async function Iletisim() {
  const c = await getContent(), d = c.page("iletisim");
  return (
    <Shell c={c} lang="tr" current="iletisim">
      <PageHead d={d} lang="tr" />
      <PagePhoto d={d} lang="tr" />
      <ContactArea c={c} lang="tr" />
      <ContactMap c={c} lang="tr" />
    </Shell>
  );
}
