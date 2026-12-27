// Siteyi bilgisayarda, ek kurulum ve hesap gerektirmeden açar.
// İçerikler proje klasöründeki .yerel-veri klasöründe saklanan küçük bir veritabanında durur.
import { spawn, exec } from "node:child_process";
import { randomBytes } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { PGlite } from "@electric-sql/pglite";
import { PGLiteSocketServer } from "@electric-sql/pglite-socket";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);

/** Boş bir port bulur; istenen doluysa bir sonrakine geçer. */
async function freePort(port) {
  const free = await new Promise((ok) => {
    const s = createServer().once("error", () => ok(false)).once("listening", () => s.close(() => ok(true)));
    s.listen(port);
  });
  return free ? port : freePort(port + 1);
}

// Panel girişi ilk açılışta bu bilgisayarda üretilir; .env.local dosyası GitHub'a gönderilmez.
if (!existsSync(".env.local")) writeFileSync(".env.local", `ADMIN_USERNAME=roze\nADMIN_PASSWORD=${randomBytes(6).toString("hex")}\n`);
const env = Object.fromEntries(readFileSync(".env.local", "utf8").split(/\r?\n/).filter((l) => /^\w+=/.test(l)).map((l) => [l.slice(0, l.indexOf("=")), l.slice(l.indexOf("=") + 1)]));

const db = await PGlite.create(join(root, ".yerel-veri"));
const dbPort = await freePort(5466), port = await freePort(3000);
const server = new PGLiteSocketServer({ db, port: dbPort, host: "127.0.0.1" });
await server.start();

const next = createRequire(import.meta.url).resolve("next/dist/bin/next");
const child = spawn(process.execPath, [next, "dev", "-H", "localhost", "-p", String(port)], {
  stdio: "inherit",
  env: { ...process.env, DATABASE_URL: `postgres://postgres:postgres@127.0.0.1:${dbPort}/postgres`, DB_MAX: "1" },
});

const url = `http://localhost:${port}`;
setTimeout(async () => {
  for (let i = 0; i < 60; i++) {
    try { await fetch(`${url}/tr`); break; } catch { await new Promise((r) => setTimeout(r, 1000)); }
  }
  console.log(`\n  Site  : ${url}/tr\n  Panel : ${url}/panel\n  Kullanıcı adı: ${env.ADMIN_USERNAME}\n  Parola       : ${env.ADMIN_PASSWORD}\n\n  Kapatmak için bu pencerede Ctrl+C tuşlarına basın.\n`);
  if (process.platform === "win32") exec(`start "" "${url}/tr"`);
}, 1500);

let closing = false;
async function close(code = 0) {
  if (closing) return;
  closing = true;
  child.kill();
  await server.stop().catch(() => {});
  await db.close().catch(() => {});
  process.exit(code);
}
child.on("exit", (c) => close(c ?? 0));
process.on("SIGINT", () => close());
process.on("SIGTERM", () => close());
