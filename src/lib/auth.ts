import "server-only";
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";

const COOKIE = "roze_oturum";
const HOURS = 12;
const sha = (s: string) => createHash("sha256").update(s).digest();
const same = (a: string, b: string) => timingSafeEqual(sha(a), sha(b));

export const authConfigured = () => !!process.env.ADMIN_USERNAME && !!process.env.ADMIN_PASSWORD;

function sign(exp: string) {
  // Parola değişince eski oturumlar kendiliğinden geçersiz olur.
  const key = sha(`${process.env.ADMIN_USERNAME}|${process.env.ADMIN_PASSWORD}|${process.env.DATABASE_URL || process.env.POSTGRES_URL}`);
  return createHmac("sha256", key).update(`panel.${exp}`).digest("hex");
}
export function checkPassword(user: string, pass: string) {
  if (!authConfigured()) return false;
  const u = same(user, process.env.ADMIN_USERNAME!);
  const p = same(pass, process.env.ADMIN_PASSWORD!);
  return u && p;
}
export async function startSession() {
  const exp = String(Date.now() + HOURS * 3600_000);
  (await cookies()).set(COOKIE, `${exp}.${sign(exp)}`, {
    httpOnly: true, secure: process.env.NODE_ENV === "production" && !!process.env.VERCEL, sameSite: "lax", path: "/panel", maxAge: HOURS * 3600,
  });
}
export async function endSession() {
  (await cookies()).set(COOKIE, "", { path: "/panel", maxAge: 0 });
}
export async function isAdmin() {
  if (!authConfigured()) return false;
  const [exp, mac] = ((await cookies()).get(COOKIE)?.value ?? "").split(".");
  return !!exp && !!mac && Number(exp) > Date.now() && same(mac, sign(exp));
}
export async function requireAdmin() {
  if (!(await isAdmin())) redirect("/panel/giris");
}
/** Ziyaretçiyi IP adresini saklamadan ayırt etmek için özet değer. */
export async function visitorKey() {
  const ip = ((await headers()).get("x-forwarded-for") ?? "yerel").split(",")[0].trim();
  return createHmac("sha256", sha(process.env.DATABASE_URL ?? "roze")).update(ip).digest("hex").slice(0, 24);
}
