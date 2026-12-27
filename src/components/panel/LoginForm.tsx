"use client";
import { useActionState } from "react";
import { login, type LoginState } from "@/app/panel/actions";
export default function LoginForm() {
  const [s, action, pending] = useActionState<LoginState, FormData>(login, {});
  return (
    <form action={action}>
      <label>Kullanıcı adı<input name="user" required autoComplete="username" autoCapitalize="none" defaultValue={s.user} /></label>
      <label>Parola<input name="pass" type="password" required autoComplete="current-password" /></label>
      <p className="err" role="alert">{s.error}</p>
      <button className="btn" disabled={pending}>{pending ? "Giriş yapılıyor" : "Giriş yap"}</button>
    </form>
  );
}
