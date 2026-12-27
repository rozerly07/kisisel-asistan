import Shell from "@/components/Shell";
import { getContent } from "@/lib/content";
import { UI } from "@/lib/ui";

export default async function NotFound() {
  const c = await getContent();
  return (
    <Shell c={c} lang="tr" current={null} otherHref="/en">
      <section className="page-head nf"><div className="wrap"><h1>{UI.tr.nfTitle}</h1><p>{UI.tr.nfText}</p><p lang="en">{UI.en.nfTitle}.</p><p className="acts"><a className="btn gold" href="/tr">{UI.tr.nfHome}</a></p></div></section>
    </Shell>
  );
}
