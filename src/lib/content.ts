import "server-only";
import { unstable_cache } from "next/cache";
import { DATA_VERSION, listItems } from "./db";
import { SEED } from "./seed";
import type { Data, Item, ItemType, PageSlug } from "./schema";

const cached = unstable_cache(() => listItems(), [`icerik-${DATA_VERSION}`], { tags: ["content"], revalidate: 3600 });

export type Content = { of: (type: ItemType) => Item[]; page: (slug: PageSlug) => Data; settings: Data };

export async function getContent(): Promise<Content> {
  let items: Item[];
  try {
    items = await cached();
  } catch (e) {
    // Veritabanına ulaşılamazsa site kapanmasın: başlangıç içeriğini göster.
    console.error("İçerik veritabanından okunamadı, başlangıç içeriği gösteriliyor:", e);
    items = SEED.map((s, i) => ({ ...s, id: i + 1, updated_at: "" }));
  }
  const live = items.filter((i) => i.published);
  return {
    of: (type) => live.filter((i) => i.type === type),
    page: (slug) => items.find((i) => i.type === "sayfa" && i.slug === slug)?.data ?? {},
    settings: items.find((i) => i.type === "ayar")?.data ?? {},
  };
}
