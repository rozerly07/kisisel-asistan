import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { messageAction } from "../../actions";
export default async function Page() {
  await requireAdmin();
  const sql = await db();
  const rows = await sql`select * from messages order by created_at desc limit 200`;
  return (
    <>
      <h1>Mesajlar</h1><p className="intro">Sitedeki iletişim formundan gelen mesajlar.</p>
      {!rows.length && <p className="empty">Henüz mesaj yok. İletişim sayfasındaki form gönderildiğinde mesaj burada görünür.</p>}
      <ul className="msgs">{rows.map((m) => (
        <li key={m.id} className={m.is_read ? "" : "new"}>
          <p><strong>{m.name}</strong>{m.company && `, ${m.company}`} <time>{new Date(m.created_at).toLocaleString("tr-TR", { timeZone: "Europe/Istanbul", dateStyle: "medium", timeStyle: "short" })}</time></p>
          <p><a href={`mailto:${m.email}`}>{m.email}</a> {m.phone}</p>
          <p className="body">{m.message}</p>
          <form action={messageAction}><input type="hidden" name="id" value={m.id} />
            <button className="btn small" name="do" value="oku">{m.is_read ? "Okunmadı yap" : "Okundu yap"}</button><button className="btn small ghost" name="do" value="sil">Sil</button></form>
        </li>))}</ul>
    </>
  );
}
