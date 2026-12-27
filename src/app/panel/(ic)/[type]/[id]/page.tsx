import Link from "next/link";
import { notFound } from "next/navigation";
import ItemForm from "@/components/panel/ItemForm";
import { requireAdmin } from "@/lib/auth";
import { listItems } from "@/lib/db";
import { isType, pageHref, t, TYPES, type ItemType, type PageSlug } from "@/lib/schema";

const PUBLIC: Record<Exclude<ItemType, "sayfa">, PageSlug> = { hizmet: "hizmetler", danisman: "danismanlarimiz", galeri: "galeri", makale: "makaleler", ayar: "iletisim" };
export default async function Page({ params, searchParams }: { params: Promise<{ type: string; id: string }>; searchParams: Promise<{ eklendi?: string }> }) {
  await requireAdmin();
  const { type, id } = await params, { eklendi } = await searchParams;
  if (!isType(type)) notFound();
  const def = TYPES[type], items = await listItems(type), isNew = id === "yeni";
  const item = items.find((i) => String(i.id) === id);
  if (isNew ? def.fixed : !item) notFound();
  const slug = (type === "sayfa" ? item!.slug : PUBLIC[type]) as PageSlug;
  return (
    <>
      {type !== "ayar" && <p className="crumb"><Link href={`/panel/${type}`}>{def.title}</Link></p>}
      <h1>{isNew ? `Yeni ${def.one}` : type === "ayar" ? def.title : t(item!.data, type === "sayfa" ? "menu" : def.titleKey, "tr")}</h1>
      <ItemForm key={id} type={type} id={item?.id ?? 0} fixed={def.fixed} one={def.one}
        fields={def.fields.filter((f) => !f.only || f.only.includes(item?.slug ?? ""))}
        data={item?.data ?? {}} sort={item?.sort ?? Math.max(0, ...items.map((i) => i.sort)) + 1} published={item?.published ?? true}
        view={{ tr: pageHref(slug, "tr"), en: pageHref(slug, "en") }} added={!!eklendi} />
    </>
  );
}
