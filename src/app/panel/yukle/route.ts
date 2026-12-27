import { randomBytes } from "node:crypto";
import sharp from "sharp";
import { isAdmin } from "@/lib/auth";
import { db } from "@/lib/db";

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (!origin || new URL(origin).host !== (req.headers.get("x-forwarded-host") ?? req.headers.get("host"))) return Response.json({ error: "Geçersiz istek." }, { status: 403 });
  if (!(await isAdmin())) return Response.json({ error: "Oturumunuz kapanmış. Yeniden giriş yapın." }, { status: 401 });
  try {
    const file = (await req.formData()).get("file");
    if (!(file instanceof File) || !file.size || file.size > 4_400_000) return Response.json({ error: "Dosya boş veya çok büyük." }, { status: 400 });
    // Yeniden kodlamak hem boyutu küçültür hem fotoğraftaki konum bilgisini siler.
    const bytes = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 60_000_000 }).rotate().resize(1920, 1920, { fit: "inside", withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
    const id = `${randomBytes(9).toString("hex")}.webp`, sql = await db();
    await sql`insert into media (id, mime, name, bytes) values (${id}, 'image/webp', ${file.name.slice(0, 200)}, ${bytes})`;
    return Response.json({ url: `/media/${id}` });
  } catch (e) {
    console.error("Fotoğraf yüklenemedi:", e);
    return Response.json({ error: "Bu dosya fotoğraf olarak açılamadı." }, { status: 400 });
  }
}
