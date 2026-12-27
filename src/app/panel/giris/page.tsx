import { redirect } from "next/navigation";
import LoginForm from "@/components/panel/LoginForm";
import { isAdmin } from "@/lib/auth";
export default async function Page() {
  if (await isAdmin()) redirect("/panel");
  return (
    <main className="login">
      <img src="/marka/roze-logo-siyah-zemin.svg" width="372" height="144" alt="Roze Danışmanlık" />
      <div><h1>Yönetim paneli</h1><LoginForm /></div>
    </main>
  );
}
