"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Sayfadaki hareketler: kaydırdıkça dönen güneş, sırayla beliren bölümler, alt bölümde doğan güneş. */
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const root = document.documentElement;
    const horizon = document.querySelector<HTMLElement>(".horizon");
    let frame = 0;
    const update = () => {
      frame = 0;
      root.style.setProperty("--y", String(Math.round(scrollY)));
      if (horizon) {
        const r = horizon.getBoundingClientRect();
        horizon.style.setProperty("--rise", Math.min(1, Math.max(0, (innerHeight - r.top) / r.height)).toFixed(3));
      }
    };
    const ask = () => { frame ||= requestAnimationFrame(update); };
    update();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);

    // Yalnızca ekranın altında kalanlar gizlenir; açılışta görünen hiçbir şey yanıp sönmez.
    const targets = [...document.querySelectorAll<HTMLElement>(
      ".about > *, .sec-head, .svc li, .film .wrap > *, .strip figure, .contact-band .wrap > *, .corp > figure, .rich > *, .svc-list figure, .svc-list section > div, .team li, .gallery > figure, .articles article, .contact > div",
    )].filter((el) => el.getBoundingClientRect().top > innerHeight * 0.92 && !el.parentElement?.closest(".reveal"));
    const seen = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target as HTMLElement;
        el.style.setProperty("--d", `${Math.min(i, 5) * 90}ms`);
        el.classList.add("in");
        seen.unobserve(el);
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    targets.forEach((el) => { el.classList.add("reveal"); seen.observe(el); });
    const print = () => targets.forEach((el) => el.classList.add("in"));
    addEventListener("beforeprint", print);
    return () => {
      removeEventListener("scroll", ask); removeEventListener("resize", ask); removeEventListener("beforeprint", print);
      cancelAnimationFrame(frame); seen.disconnect();
      targets.forEach((el) => el.classList.remove("reveal", "in"));
    };
  }, [path]);
  return null;
}
