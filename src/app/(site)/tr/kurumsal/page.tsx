import { PageHead, Photo, Rich } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { t } from "@/lib/schema";

// Türkçe Kurumsal sayfası: /tr/kurumsal
export const generateMetadata = () => pageMetadata("kurumsal", "tr");

export default async function Kurumsal() {
  const c = await getContent(), d = c.page("kurumsal");
  return (
    <Shell c={c} lang="tr" current="kurumsal">
      <PageHead d={d} lang="tr" />
      <div className="wrap corp">
        <figure><Photo d={d} lang="tr" eager /></figure>
        <h2>{t(d, "bolum_baslik", "tr")}</h2>
        <Rich html={t(d, "metin", "tr")} />
      </div>
    </Shell>
  );
}
