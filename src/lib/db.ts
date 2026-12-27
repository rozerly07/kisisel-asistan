import "server-only";
import postgres from "postgres";
import { SEED } from "./seed";
import type { Item, ItemType } from "./schema";

declare global {
  var __sql: postgres.Sql | undefined;
  var __ready: { version: string; done: Promise<void> } | undefined;
}

/** Başlangıç içeriği güncellendiğinde artırılır: kurulum adımı yeniden çalışır, önbellek yenilenir. */
export const DATA_VERSION = "v3";

function client() {
  const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!url) throw new Error("DATABASE_URL tanımlı değil");
  // prepare: false, Neon'un bağlantı havuzuyla uyumlu çalışması için
  return (globalThis.__sql ??= postgres(url, { prepare: false, max: Number(process.env.DB_MAX) || 3, idle_timeout: 20, connect_timeout: 10, onnotice: () => {} }));
}

/** Tabloları oluşturur, veritabanı boşsa başlangıç içeriğini yükler. */
async function init(sql: postgres.Sql) {
  await sql.begin(async (tx) => {
    await tx`select pg_advisory_xact_lock(727001)`;
    await tx`create table if not exists items (
      id serial primary key, type text not null, slug text not null default '', sort int not null default 0,
      published boolean not null default true, data jsonb not null, updated_at timestamptz not null default now())`;
    await tx`create table if not exists media (
      id text primary key, mime text not null, name text not null default '', bytes bytea not null, created_at timestamptz not null default now())`;
    await tx`create table if not exists messages (
      id serial primary key, name text not null, email text not null, phone text not null default '', company text not null default '',
      message text not null, lang text not null, is_read boolean not null default false, created_at timestamptz not null default now())`;
    await tx`create table if not exists attempts (kind text not null, who text not null, at timestamptz not null default now())`;
    await tx`create table if not exists meta (key text primary key, value text not null)`;
    const [done] = await tx`select 1 from meta where key = 'seeded'`;
    if (!done) {
      for (const s of SEED) {
        await tx`insert into items (type, slug, sort, published, data) values (${s.type}, ${s.slug}, ${s.sort}, ${s.published}, ${tx.json(s.data)})`;
      }
      await tx`insert into meta values ('seeded', now()::text), ('v2', now()::text), ('v3', now()::text)`;
    }
    // Daha önce kurulmuş veritabanlarına yeni adresi, haritayı ve videoyu ekler; panelden değiştirilmiş değerlere dokunmaz.
    const [v2] = await tx`select 1 from meta where key = 'v2'`;
    if (!v2) {
      const video = "/video/roze-tanitim.mp4";
      const settings = SEED.find((s) => s.type === "ayar")!.data;
      await tx`update items set data = data || ${tx.json({ harita: settings.harita })} where type = 'ayar' and data->>'harita' = 'Merter, Güngören, İstanbul'`;
      await tx`update items set data = data || ${tx.json({ adres: settings.adres })} where type = 'ayar' and data->'adres'->>'tr' = 'Merter, Güngören / İstanbul'`;
      await tx`update items set data = replace(replace(data::text, 'Merter''deki ofisimizde', 'Beyoğlu''ndaki ofisimizde'), 'In our Merter office', 'In our Beyoğlu office')::jsonb where type = 'sayfa' and slug = 'kurumsal'`;
      await tx`update items set data = data || ${tx.json({ video })} where type = 'sayfa' and slug = 'anasayfa' and data->>'video' = ''`;
      await tx`update items set data = data || ${tx.json({ video })} where type = 'galeri' and data->>'video' = '' and data->>'gorsel' = '' and data->'baslik'->>'tr' = 'Tanıtım filmimiz'`;
      await tx`insert into meta values ('v2', now()::text)`;
    }
    // Anasayfanın yeni görseli ve iki dilde tanıtım videosu; panelden değiştirilenlere dokunmaz.
    const [v3] = await tx`select 1 from meta where key = 'v3'`;
    if (!v3) {
      const { gorsel, gorsel_alt } = SEED.find((s) => s.slug === "anasayfa")!.data;
      await tx`update items set data = data || ${tx.json({ gorsel, gorsel_alt })} where type = 'sayfa' and slug = 'anasayfa' and data->>'gorsel' = '/gorseller/anasayfa.jpg'`;
      const video = { tr: "/video/roze-tanitim.mp4", en: "/video/roze-tanitim-en.mp4" };
      await tx`update items set data = data || ${tx.json({ video })} where data->>'video' = ${video.tr}`;
      await tx`insert into meta values ('v3', now()::text)`;
    }
  });
}

export async function db() {
  const sql = client();
  if (globalThis.__ready?.version !== DATA_VERSION) {
    const done = init(sql).catch((e) => {
      globalThis.__ready = undefined;
      throw e;
    });
    globalThis.__ready = { version: DATA_VERSION, done };
  }
  await globalThis.__ready!.done;
  return sql;
}

export async function listItems(type?: ItemType): Promise<Item[]> {
  const sql = await db();
  const rows = await sql<Item[]>`select id, type, slug, sort, published, data, updated_at::text from items
    ${type ? sql`where type = ${type}` : sql``} order by type, sort, id`;
  return [...rows];
}

/** Son `minutes` dakikadaki deneme sayısını döndürür; istenirse yeni deneme yazar. */
export async function attempts(kind: string, who: string, minutes: number, add: boolean) {
  const sql = await db();
  if (add) await sql`insert into attempts (kind, who) values (${kind}, ${who})`;
  await sql`delete from attempts where at < now() - interval '1 day'`;
  const [r] = await sql`select count(*)::int as n from attempts where kind = ${kind} and who = ${who} and at > now() - ${minutes} * interval '1 minute'`;
  return r.n as number;
}
