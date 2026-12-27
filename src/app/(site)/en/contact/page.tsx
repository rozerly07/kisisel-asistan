import { ContactArea, ContactMap, PageHead, PagePhoto } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";

// İngilizce Contact sayfası: /en/contact
export const generateMetadata = () => pageMetadata("iletisim", "en");

export default async function Contact() {
  const c = await getContent(), d = c.page("iletisim");
  return (
    <Shell c={c} lang="en" current="iletisim">
      <PageHead d={d} lang="en" />
      <PagePhoto d={d} lang="en" />
      <ContactArea c={c} lang="en" />
      <ContactMap c={c} lang="en" />
    </Shell>
  );
}
