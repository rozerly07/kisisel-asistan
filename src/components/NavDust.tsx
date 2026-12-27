"use client";
import { useEffect, useRef } from "react";
import { dustGrain } from "@/lib/dust";

type Grain = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; seed: number };

/** Menüdeki bir yazının üstüne gelince yazının altından aşağıya güneş tozu dökülür. */
export default function NavDust() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current, bar = canvas?.parentElement, ctx = canvas?.getContext("2d");
    if (!canvas || !bar || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const grain = dustGrain("rgba(255,205,70,1)");
    const grains: Grain[] = [];
    let link: Element | null = null, frame = 0, last = 0, owed = 0, w = 0, h = 0;

    const pour = (count: number) => {
      if (!link) return;
      const box = canvas.getBoundingClientRect(), a = link.getBoundingClientRect();
      for (let i = 0; i < count && grains.length < 200; i++) grains.push({
        x: a.left - box.left + Math.random() * a.width, y: a.bottom - box.top - 1,
        vx: (Math.random() - 0.5) * 18, vy: 8 + Math.random() * 34,
        age: 0, life: 1.3 + Math.random() * 1.5, size: 5 + Math.random() ** 2 * 11, seed: Math.random() * 6.28,
      });
    };
    const draw = (time: number) => {
      const dt = Math.min(0.05, Math.max(0, (time - last) / 1000)), t = time / 1000;
      last = time;
      for (owed += link ? dt * 42 : 0; owed > 1; owed--) pour(1);
      ctx.clearRect(0, 0, w, h);
      for (let i = grains.length - 1; i >= 0; i--) {
        const p = grains[i];
        p.age += dt;
        if (p.age > p.life) { grains.splice(i, 1); continue; }
        p.vy += 38 * dt;
        p.x += (p.vx + Math.sin(t * 2 + p.seed) * 14) * dt;
        p.y += p.vy * dt;
        ctx.globalAlpha = Math.min(1, p.age * 6, (p.life - p.age) * 1.6) * (0.7 + 0.3 * Math.sin(t * 7 + p.seed * 5));
        ctx.drawImage(grain, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      // Dökülecek toz kalmayınca çizim durur.
      frame = link || grains.length ? requestAnimationFrame(draw) : 0;
    };

    const enter = (e: Event) => {
      const a = (e.target as Element).closest(".nav a, .lang");
      if (!a || a === link || (e instanceof PointerEvent && e.pointerType === "touch")) return;
      link = a;
      const dpr = Math.min(2, devicePixelRatio || 1);
      if (w !== canvas.clientWidth || h !== canvas.clientHeight) {
        w = canvas.clientWidth; h = canvas.clientHeight;
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      pour(14);
      if (!frame) { last = performance.now(); frame = requestAnimationFrame(draw); }
    };
    const leave = (e: PointerEvent) => {
      if (link && !(e.relatedTarget instanceof Node && link.contains(e.relatedTarget))) link = null;
    };
    bar.addEventListener("pointerover", enter);
    bar.addEventListener("pointerout", leave);
    return () => {
      cancelAnimationFrame(frame);
      bar.removeEventListener("pointerover", enter);
      bar.removeEventListener("pointerout", leave);
    };
  }, []);
  return <canvas ref={ref} className="nav-dust" aria-hidden="true" />;
}
