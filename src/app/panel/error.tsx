"use client";
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <main style={{ padding: "3rem 1.5rem", maxWidth: "40rem" }}>
      <h1>Panel şu an açılamadı</h1>
      <p>İçerik veritabanına ulaşılamıyor olabilir. Vercel projesinde Storage bölümünden Neon veritabanının bağlı olduğunu kontrol edin, sonra yeniden deneyin.</p>
      <button className="btn" onClick={reset}>Yeniden dene</button>
    </main>
  );
}
