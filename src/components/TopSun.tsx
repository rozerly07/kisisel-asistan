"use client";

/** Alt bölümün güneşi: üstüne gelince havalanır, tıklanınca sayfanın başına çıkarır. */
export default function TopSun({ label }: { label: string }) {
  const up = () => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    scrollTo({ top: 0, behavior: calm ? "instant" : "smooth" });
    document.querySelector<HTMLElement>(".logo")?.focus({ preventScroll: true });
  };
  return (
    <div className="horizon">
      <button type="button" className="horizon-btn" onClick={up} aria-label={label} title={label}>
        <span className="horizon-sun"><span className="horizon-lift"><img src="/marka/roze-gunes-altin.svg" alt="" loading="lazy" /></span></span>
      </button>
    </div>
  );
}
