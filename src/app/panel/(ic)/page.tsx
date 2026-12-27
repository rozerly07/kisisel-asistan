import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { db, listItems } from "@/lib/db";
import { t, TYPE_ORDER, TYPES } from "@/lib/schema";
export default async function Page() {
  await requireAdmin();
  const items = await listItems(), sql = await db();
  const [{ n }] = await sql`select count(*)::int as n from messages where not is_read`;
  const last = [...items].sort((a, b) => b.updated_at.localeCompare(a.updated_at)).slice(0, 5);
  return (
    <>
      <h1>Yönetim paneli</h1>
      <p className="intro">Sitedeki her içeriği buradan Türkçe ve İngilizce olarak ayrı ayrı değiştirebilirsiniz.</p>
      <ul className="dash">{TYPE_ORDER.map((k) => <li key={k}><Link href={`/panel/${k}`}><strong>{TYPES[k].title}</strong><span>{TYPES[k].intro}</span>{k !== "ayar" && <em>{items.filter((i) => i.type === k).length} kayıt</em>}</Link></li>)}
        <li><Link href="/panel/mesajlar"><strong>Mesajlar</strong><span>İletişim formundan gelen mesajlar.</span><em>{n} okunmamış</em></Link></li></ul>
      <h2>Son değişiklikler</h2>
      <ul className="last">{last.map((i) => <li key={i.id}><Link href={`/panel/${i.type}/${i.id}`}>{t(i.data, TYPES[i.type].titleKey, "tr")}</Link> <span>{TYPES[i.type].title}</span></li>)}</ul>
    </>
  );
}
