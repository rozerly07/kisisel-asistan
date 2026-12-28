"use client";
import { useActionState, useState } from "react";
import { sendMessage, type ContactState } from "@/lib/contact-action";
import { UI } from "@/lib/ui";
import type { Lang } from "@/lib/schema";

export default function ContactForm({ lang }: { lang: Lang }) {
  const [round, setRound] = useState(0); // her artışta boş bir form açılır
  return <Form key={round} lang={lang} focus={round > 0} again={() => setRound(round + 1)} />;
}

// Form kısalınca sayfa kayar; teşekkür yazısı ekranda kalsın.
const show = (el: HTMLElement | null) => el?.scrollIntoView({ block: "center" });

function Form({ lang, focus, again }: { lang: Lang; focus: boolean; again: () => void }) {
  const u = UI[lang];
  const [state, action, pending] = useActionState<ContactState, FormData>(sendMessage, { status: "idle" });
  if (state.status === "sent") return (
    <div className="form-done" ref={show}>
      <p role="status">{u.sent}</p>
      <button type="button" className="btn gold" onClick={again}>{u.sendAgain}</button>
    </div>
  );
  const v = state.values ?? {};
  return (
    <form action={action} className="form">
      <input type="hidden" name="lang" value={lang} />
      <p className="hp" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></p>
      <label>{u.name}<input name="name" required minLength={2} maxLength={120} autoComplete="name" autoFocus={focus} defaultValue={v.name} /></label>
      <label>{u.email}<input name="email" type="email" required maxLength={200} autoComplete="email" defaultValue={v.email} /></label>
      <label><span>{u.phone} <small>({u.optional})</small></span><input name="phone" type="tel" maxLength={40} autoComplete="tel" defaultValue={v.phone} /></label>
      <label><span>{u.company} <small>({u.optional})</small></span><input name="company" maxLength={160} autoComplete="organization" defaultValue={v.company} /></label>
      <label className="wide">{u.message}<textarea name="message" rows={6} required minLength={10} maxLength={4000} defaultValue={v.message} /></label>
      <div className="wide form-end">
        <button className="btn gold" disabled={pending}>{pending ? u.sending : u.send}</button>
        <small>{u.privacy}</small>
      </div>
      <p className="wide form-error" role="alert">{state.status !== "idle" && u[state.status]}</p>
    </form>
  );
}
