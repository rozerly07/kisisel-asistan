"use server";
import { attempts, db } from "./db";
import { visitorKey } from "./auth";

export type ContactState = { status: "idle" | "sent" | "errFields" | "errMany" | "errServer"; values?: Record<string, string> };

export async function sendMessage(_: ContactState, form: FormData): Promise<ContactState> {
  const get = (k: string, max: number) => String(form.get(k) ?? "").trim().slice(0, max);
  const v = { name: get("name", 120), email: get("email", 200), phone: get("phone", 40), company: get("company", 160), message: get("message", 4000) };
  if (get("website", 200)) return { status: "sent" }; // botların doldurduğu gizli alan
  if (v.name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.email) || v.message.length < 10) return { status: "errFields", values: v };
  try {
    if ((await attempts("mesaj", await visitorKey(), 60, true)) > 5) return { status: "errMany", values: v };
    const sql = await db();
    await sql`insert into messages (name, email, phone, company, message, lang)
      values (${v.name}, ${v.email}, ${v.phone}, ${v.company}, ${v.message}, ${form.get("lang") === "en" ? "en" : "tr"})`;
    return { status: "sent" };
  } catch (e) {
    console.error("Mesaj kaydedilemedi:", e);
    return { status: "errServer", values: v };
  }
}
