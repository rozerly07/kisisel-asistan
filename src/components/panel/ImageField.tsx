"use client";
import { useRef, useState } from "react";

/** Büyük telefon fotoğraflarını yüklemeden önce tarayıcıda küçültür. */
async function shrink(file: File): Promise<Blob> {
  const bmp = await createImageBitmap(file);
  const k = Math.min(1, 2000 / Math.max(bmp.width, bmp.height));
  const cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * k); cv.height = Math.round(bmp.height * k);
  const cx = cv.getContext("2d")!;
  cx.fillStyle = "#fff"; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(bmp, 0, 0, cv.width, cv.height);
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error("dönüştürülemedi"))), "image/jpeg", 0.88));
}
export default function ImageField({ name, value }: { name: string; value: string }) {
  const [url, setUrl] = useState(value), [msg, setMsg] = useState(""), [busy, setBusy] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  async function pick(file?: File) {
    if (!file) return;
    setBusy(true); setMsg("Fotoğraf yükleniyor");
    try {
      const body = new FormData();
      body.append("file", await shrink(file), file.name);
      const r = await fetch("/panel/yukle", { method: "POST", body });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error);
      setUrl(j.url); setMsg("Fotoğraf yüklendi. Sitede görünmesi için kaydedin.");
    } catch (e) {
      setMsg(e instanceof Error && e.message && !/decode|bitmap/i.test(e.message) ? e.message : "Bu dosya fotoğraf olarak açılamadı. JPG veya PNG deneyin.");
    } finally { setBusy(false); if (input.current) input.current.value = ""; }
  }
  return (
    <div className="imgf">
      <input type="hidden" name={name} value={url} />
      {url ? <img src={url} alt="Seçili fotoğraf" /> : <span className="thumb none">Fotoğraf yok</span>}
      <div>
        <button type="button" className="btn small" disabled={busy} onClick={() => input.current?.click()}>{url ? "Fotoğrafı değiştir" : "Fotoğraf yükle"}</button>
        {url && <button type="button" className="btn small ghost" onClick={() => { setUrl(""); setMsg("Fotoğraf kaldırıldı. Sitede görünmesi için kaydedin."); }}>Kaldır</button>}
        <input ref={input} type="file" accept="image/*" hidden onChange={(e) => pick(e.target.files?.[0])} />
        <p role="status">{msg}</p>
      </div>
    </div>
  );
}
