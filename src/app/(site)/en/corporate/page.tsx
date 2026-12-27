import { PageHead, Photo, Rich } from "@/components/Sections";
import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { t } from "@/lib/schema";

// İngilizce Corporate sayfası: /en/corporate
export const generateMetadata = () => pageMetadata("kurumsal", "en");

export default async function Corporate() {
  const c = await getContent(), d = c.page("kurumsal");
  return (
    <Shell c={c} lang="en" current="kurumsal">
      <PageHead d={d} lang="en" />
      <div className="wrap corp">
        <figure><Photo d={d} lang="en" eager /></figure>
        <h2>{t(d, "bolum_baslik", "en")}</h2>
        <Rich html={t(d, "metin", "en")} />
      </div>
    </Shell>
  );
}
