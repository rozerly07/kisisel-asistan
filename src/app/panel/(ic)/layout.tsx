import PanelNav from "@/components/panel/PanelNav";
import { requireAdmin } from "@/lib/auth";
import { db } from "@/lib/db";
import { TYPE_ORDER, TYPES } from "@/lib/schema";
import { logout } from "../actions";

export default async function Layout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  const sql = await db();
  const [{ n }] = await sql`select count(*)::int as n from messages where not is_read`;
  const links = [...TYPE_ORDER.map((k) => ({ href: `/panel/${k}`, label: TYPES[k].title })), { href: "/panel/mesajlar", label: "Mesajlar", badge: n as number }];
  return (
    <div className="panel">
      <aside>
        <a href="/panel" className="p-logo"><img src="/marka/roze-logo-siyah-zemin.svg" width="372" height="144" alt="Panel anasayfası" /></a>
        <PanelNav links={links} />
        <div className="side-end"><a href="/tr" target="_blank">Siteyi aç</a><form action={logout}><button>Çıkış yap</button></form></div>
      </aside>
      <main>{children}</main>
    </div>
  );
}
