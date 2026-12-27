import { db } from "@/lib/db";

export async function GET(_: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const sql = await db();
  const [m] = await sql`select mime, bytes from media where id = ${id}`;
  if (!m) return new Response("Bulunamadı", { status: 404 });
  return new Response(new Uint8Array(m.bytes), {
    headers: { "Content-Type": m.mime, "Cache-Control": "public, max-age=31536000, s-maxage=31536000, immutable" },
  });
}
