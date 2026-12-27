"use client";
import { useActionState, useState, startTransition } from "react";
import { deleteItem, saveItem, type SaveState } from "@/app/panel/actions";
import { LANGS, type Data, type Field, type Lang } from "@/lib/schema";
import ImageField from "./ImageField";
import RichEditor from "./RichEditor";

type Props = { type: string; id: number; fixed: boolean; one: string; fields: Field[]; data: Data; sort: number; published: boolean; view: Record<Lang, string>; added: boolean };
const NAMES: Record<Lang, string> = { tr: "Türkçe", en: "İngilizce" };

function Control({ f, name, value, label, lang }: { f: Field; name: string; value: string; label: string; lang?: Lang }) {
  if (f.kind === "rich") return <RichEditor name={name} label={label} value={value} />;
  if (f.kind === "image") return <ImageField name={name} value={value} />;
  const p = { name, defaultValue: value, "aria-label": label, lang };
  return f.kind === "textarea" ? <textarea rows={3} {...p} /> : <input type={f.kind === "date" ? "date" : "text"} {...p} />;
}

export default function ItemForm({ type, id, fixed, one, fields, data, sort, published, view, added }: Props) {
  const [s, action, pending] = useActionState<SaveState, FormData>(saveItem, added ? { ok: 1 } : {});
  const [sure, setSure] = useState(false);
  return (
    <>
      {/* onSubmit: kaydettikten sonra alanların sıfırlanmaması için form kendimiz gönderilir */}
      <form className="edit" onSubmit={(e) => { e.preventDefault(); const fd = new FormData(e.currentTarget); startTransition(() => action(fd)); }}>
        <input type="hidden" name="_type" value={type} /><input type="hidden" name="_id" value={id} />
        {fields.map((f) => {
          const v = data[f.key];
          return (
            <fieldset key={f.key} className={f.loc ? "two" : ""}>
              <legend>{f.label}{f.required && <span aria-hidden="true"> *</span>}</legend>
              {f.help && <p className="help">{f.help}</p>}
              {f.loc ? LANGS.map((l) => (
                <div key={l}><span className={`tag ${l}`}>{NAMES[l]}</span>
                  <Control f={f} name={`${f.key}.${l}`} lang={l} label={`${f.label}, ${NAMES[l]}`} value={(typeof v === "string" ? v : v?.[l]) ?? ""} /></div>
              )) : <Control f={f} name={f.key} label={f.label} value={typeof v === "string" ? v : ""} />}
            </fieldset>
          );
        })}
        {!fixed && <fieldset className="row"><legend>Yayın</legend>
          <label>Sıra<input name="_sort" type="number" defaultValue={sort} /></label>
          <label className="check"><input name="_published" type="checkbox" defaultChecked={published} />Sitede göster</label></fieldset>}
        <div className="save">
          <button className="btn" disabled={pending}>{pending ? "Kaydediliyor" : "Kaydet"}</button>
          <p role="status">{pending ? "" : s.error ? <span className="err">{s.error}</span> : s.ok ? <span className="good">Kaydedildi, site güncellendi.</span> : ""}</p>
          <span className="views">Sitede gör: <a href={view.tr} target="_blank">Türkçe</a> <a href={view.en} target="_blank">İngilizce</a></span>
        </div>
      </form>
      {!fixed && !!id && <form action={deleteItem} className="del"><input type="hidden" name="_type" value={type} /><input type="hidden" name="_id" value={id} />
        {sure ? <><p>Bu {one} kalıcı olarak silinecek.</p><button className="btn small danger">Evet, sil</button><button type="button" className="btn small ghost" onClick={() => setSure(false)}>Vazgeç</button></>
          : <button type="button" className="btn small ghost" onClick={() => setSure(true)}>Bu kaydı sil</button>}</form>}
    </>
  );
}
