"use server";
import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { checkPassword, authConfigured, endSession, requireAdmin, startSession, visitorKey } from "@/lib/auth";
import { attempts, db, listItems } from "@/lib/db";
import { cleanHtml } from "@/lib/html";
import { isType, slugify, t, TYPES, videoSource, type Data } from "@/lib/schema";

export type LoginState = { error?: string; user?: string };
export async function login(_: LoginState, form: FormData): Promise<LoginState> {
  const user = String(form.get("user") ?? ""), pass = String(form.get("pass") ?? "");
  if (!authConfigured()) return { error: "Panel kullanıcısı henüz tanımlanmamış. ADMIN_USERNAME ve ADMIN_PASSWORD ayarlarını ekleyin." };
  const who = await visitorKey();
  if ((await attempts("giris", who, 15, false)) >= 8) return { error: "Çok fazla hatalı deneme yapıldı. 15 dakika sonra yeniden deneyin.", user };
  if (!checkPassword(user, pass)) {
    await attempts("giris", who, 15, true);
    return { error: "Kullanıcı adı veya parola hatalı.", user };
  }
  await startSession();
  redirect("/panel");
}
export async function logout() {
  await endSession();
  redirect("/panel/giris");
}

export type SaveState = { ok?: number; error?: string };
export async function saveItem(_: SaveState, form: FormData): Promise<SaveState> {
  await requireAdmin();
  const type = String(form.get("_type")), id = Number(form.get("_id")) || 0;
  if (!isType(type)) return { error: "Bilinmeyen içerik türü." };
  const def = TYPES[type];
  if (!id && def.fixed) return { error: "Bu bölüme yeni kayıt eklenemez." };

  const data: Data = {};
  for (const f of def.fields) {
    const names = f.loc ? [`${f.key}.tr`, `${f.key}.en`] : [f.key];
    if (names.some((n) => !form.has(n))) continue; // bu sayfada gösterilmeyen alan
    const vals = names.map((n) => {
      const raw = String(form.get(n)).trim();
      return f.kind === "rich" ? cleanHtml(raw) : raw;
    });
    if (f.required && vals.some((v) => !v)) return { error: `"${f.label}" alanı${f.loc ? " iki dilde de" : ""} doldurulmalı.` };
    if (f.kind === "url" && vals.some((v) => v && !videoSource(v))) return { error: "Bu video bağlantısı açılamadı. Videoyu YouTube'da açıp Paylaş düğmesindeki bağlantıyı kopyalayın ve buraya yapıştırın." };
    if (f.kind === "image" && vals[0] && !/^\/(media|gorseller)\/[\w.-]+$/.test(vals[0])) return { error: "Fotoğraf adresi geçersiz." };
    data[f.key] = f.loc ? { tr: vals[0], en: vals[1] } : vals[0];
  }
  const sort = Math.trunc(Number(form.get("_sort"))) || 0;
  const published = def.fixed || form.get("_published") === "on";

  if (type === "makale") {
    const others = (await listItems("makale")).filter((x) => x.id !== id);
    for (const l of ["tr", "en"] as const)
      if (others.some((o) => slugify(t(o.data, "baslik", l)) === slugify(t(data, "baslik", l)))) return { error: "Aynı başlıkta başka bir makale var. Başlığı değiştirin." };
  }

  const sql = await db();
  if (!id) {
    const [r] = await sql`insert into items (type, sort, published, data) values (${type}, ${sort}, ${published}, ${sql.json(data)}) returning id`;
    updateTag("content");
    redirect(`/panel/${type}/${r.id}?eklendi=1`);
  }
  const res = def.fixed
    ? await sql`update items set data = data || ${sql.json(data)}, updated_at = now() where id = ${id} and type = ${type}`
    : await sql`update items set data = data || ${sql.json(data)}, sort = ${sort}, published = ${published}, updated_at = now() where id = ${id} and type = ${type}`;
  if (!res.count) return { error: "Bu kayıt artık yok. Listeye dönüp yeniden deneyin." };
  updateTag("content");
  return { ok: Date.now() };
}

export async function deleteItem(form: FormData) {
  await requireAdmin();
  const type = String(form.get("_type")), id = Number(form.get("_id"));
  if (!isType(type) || TYPES[type].fixed) return;
  const sql = await db();
  await sql`delete from items where id = ${id} and type = ${type}`;
  updateTag("content");
  redirect(`/panel/${type}`);
}

export async function messageAction(form: FormData) {
  await requireAdmin();
  const id = Number(form.get("id")), sql = await db();
  if (form.get("do") === "sil") await sql`delete from messages where id = ${id}`;
  else await sql`update messages set is_read = not is_read where id = ${id}`;
  redirect("/panel/mesajlar");
}
