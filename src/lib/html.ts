import "server-only";
import sanitize from "sanitize-html";

/** Panelden gelen metni güvenli etiketlere indirger. */
export function cleanHtml(html: string) {
  return sanitize(html, {
    allowedTags: ["h2", "h3", "p", "strong", "em", "u", "s", "ul", "ol", "li", "a", "blockquote", "br", "hr", "table", "thead", "tbody", "tr", "th", "td"],
    allowedAttributes: { a: ["href"], th: ["colspan", "rowspan"], td: ["colspan", "rowspan"], ol: ["start"] },
    allowedSchemes: ["http", "https", "mailto", "tel"],
  }).replace(/^(<p><\/p>)+$/, "");
}
/** Telefonda tablo satırları alt alta dizilir; her hücre kendi sütun başlığını taşısın diye etiketler. */
export function wrapTables(html: string) {
  return html.replace(/<table[\s\S]*?<\/table>/g, (table) => {
    const rows: string[] = table.match(/<tr[\s\S]*?<\/tr>/g) ?? [];
    const heads = [...(rows[0] ?? "").matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => m[1].replace(/<[^>]+>/g, "").replace(/"/g, "&quot;").trim());
    if (!heads.length || rows[0]?.includes("<td")) return `<div class="table-wrap">${table}</div>`;
    let i = -1;
    const labelled = table.replace(/<tr|<td/g, (tag) => {
      if (tag === "<tr") { i = -1; return tag; }
      i += 1;
      return heads[i] ? `<td data-label="${heads[i]}"` : tag;
    });
    return `<div class="table-wrap stack">${labelled}</div>`;
  });
}
