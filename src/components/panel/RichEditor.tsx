"use client";
import { EditorContent, useEditor, useEditorState } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { TableKit } from "@tiptap/extension-table";
import { useState } from "react";

export default function RichEditor({ name, label, value }: { name: string; label: string; value: string }) {
  const [html, setHtml] = useState(value);
  const [link, setLink] = useState<string | null>(null);
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [StarterKit.configure({ heading: { levels: [2, 3] }, codeBlock: false, code: false, link: { openOnClick: false } }), TableKit.configure({ table: { resizable: false } })],
    content: value,
    editorProps: { attributes: { "aria-label": label, role: "textbox", "aria-multiline": "true", class: "prose" } },
    onUpdate: ({ editor }) => setHtml(editor.isEmpty ? "" : editor.getHTML()),
  });
  const state = useEditorState({ editor, selector: ({ editor: e }) => e && {
    h2: e.isActive("heading", { level: 2 }), h3: e.isActive("heading", { level: 3 }), b: e.isActive("bold"), i: e.isActive("italic"),
    ul: e.isActive("bulletList"), ol: e.isActive("orderedList"), a: e.isActive("link"), table: e.isActive("table"),
  } });
  const on = state ?? { h2: false, h3: false, b: false, i: false, ul: false, ol: false, a: false, table: false };
  const c = () => editor!.chain().focus();
  const B = ({ act, on, children, title }: { act: () => void; on?: boolean; children: React.ReactNode; title: string }) =>
    <button type="button" title={title} aria-label={title} aria-pressed={!!on} onMouseDown={(e) => e.preventDefault()} onClick={act}>{children}</button>;
  return (
    <div className="editor">
      <input type="hidden" name={name} value={html} />
      {editor && (
        <div className="tools" role="toolbar" aria-label={`${label} araçları`}>
          {B({ act: () => c().toggleHeading({ level: 2 }).run(), on: on.h2, title: "Başlık", children: "Başlık" })}
          {B({ act: () => c().toggleHeading({ level: 3 }).run(), on: on.h3, title: "Alt başlık", children: "Alt başlık" })}
          {B({ act: () => c().toggleBold().run(), on: on.b, title: "Kalın", children: <b>K</b> })}
          {B({ act: () => c().toggleItalic().run(), on: on.i, title: "Eğik", children: <i>E</i> })}
          {B({ act: () => c().toggleBulletList().run(), on: on.ul, title: "Sırasız liste", children: "• Liste" })}
          {B({ act: () => c().toggleOrderedList().run(), on: on.ol, title: "Sıralı liste", children: "1. Liste" })}
          {B({ act: () => (on.a ? c().unsetLink().run() : setLink("https://")), on: on.a, title: on.a ? "Bağlantıyı kaldır" : "Bağlantı ekle", children: "Bağlantı" })}
          {on.table ? <>
            {B({ act: () => c().addRowAfter().run(), title: "Satır ekle", children: "+ Satır" })}
            {B({ act: () => c().deleteRow().run(), title: "Satırı sil", children: "− Satır" })}
            {B({ act: () => c().addColumnAfter().run(), title: "Sütun ekle", children: "+ Sütun" })}
            {B({ act: () => c().deleteColumn().run(), title: "Sütunu sil", children: "− Sütun" })}
            {B({ act: () => c().deleteTable().run(), title: "Tabloyu sil", children: "Tabloyu sil" })}
          </> : B({ act: () => c().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run(), title: "Tablo ekle", children: "Tablo" })}
          {B({ act: () => c().undo().run(), title: "Geri al", children: "Geri al" })}
        </div>
      )}
      {link !== null && <div className="linkbox"><input autoFocus value={link} onChange={(e) => setLink(e.target.value)} aria-label="Bağlantı adresi"
        onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); c().setLink({ href: link }).run(); setLink(null); } if (e.key === "Escape") setLink(null); }} />
        <button type="button" className="btn small" onClick={() => { c().setLink({ href: link }).run(); setLink(null); }}>Ekle</button></div>}
      <EditorContent editor={editor} />
    </div>
  );
}
