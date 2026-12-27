import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { requireAdmin } from "@/lib/auth";
import { listItems } from "@/lib/db";
import { isType, t, TYPES, type Item } from "@/lib/schema";

const when = (s: string) => new Date(s).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const enMissing = (i: Item) => TYPES[i.type].fields.some((f) => {
  const v = i.data[f.key];
  return f.loc && f.kind !== "url" && v && typeof v === "object" && v.tr && !v.en;
});
export default async function Page({ params }: { params: Promise<{ type: string }> }) {
  await requireAdmin();
  const { type } = await params;
  if (!isType(type)) notFound();
  const def = TYPES[type], items = await listItems(type);
  if (type === "ayar" && items[0]) redirect(`/panel/ayar/${items[0].id}`);
  const photos = def.fields.some((f) => f.key === "gorsel");
  return (
    <>
      <div className="bar"><div><h1>{def.title}</h1><p className="intro">{def.intro}</p></div>
        {!def.fixed && <Link className="btn" href={`/panel/${type}/yeni`}>Yeni {def.one} ekle</Link>}</div>
      <div className="table"><table>
        <thead><tr>{photos && <th>Fotoğraf</th>}<th>Türkçe</th><th>İngilizce</th><th>Durum</th><th>Son değişiklik</th><th><span className="vh">İşlem</span></th></tr></thead>
        <tbody>{items.map((i) => {
          const key = type === "sayfa" ? "menu" : def.titleKey, href = `/panel/${type}/${i.id}`, src = t(i.data, "gorsel", "tr"), isVideo = type === "galeri" && !src;
          return <tr key={i.id}>
            {photos && <td>{src ? <img className="thumb" src={src} alt="" loading="lazy" /> : <span className="thumb none">{isVideo ? "Video" : "Yok"}</span>}</td>}
            <td><Link href={href}>{t(i.data, key, "tr")}</Link></td>
            <td>{t(i.data, key, "en")}</td>
            <td>{!i.published ? "Gizli" : isVideo && !t(i.data, "video", "tr") ? "Video bağlantısı bekliyor" : enMissing(i) ? "İngilizcesi eksik" : "Yayında"}</td>
            <td>{when(i.updated_at)}</td>
            <td><Link className="btn small" href={href}>Düzenle</Link></td>
          </tr>;
        })}</tbody>
      </table></div>
    </>
  );
}
