"use client";
import { useEffect, useRef } from "react";
import { dustGrain } from "@/lib/dust";

type Grain = { x: number; y: number; vx: number; vy: number; age: number; life: number; size: number; seed: number };
const MAX = 240;

/** Anasayfanın güneşi: fare çevresinde gezdikçe ona doğru eğilip döner, polen gibi güneş tozu saçar. */
export default function HeroSun() {
  const sunRef = useRef<HTMLSpanElement>(null);
  const liveRef = useRef<HTMLSpanElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sun = sunRef.current, live = liveRef.current, canvas = canvasRef.current, sky = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!sun || !live || !canvas || !sky || !ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const grain = dustGrain("rgba(255,244,205,1)");
    let w = 0, h = 0, cx = 0, cy = 0, r = 0;
    const measure = () => {
      const box = sky.getBoundingClientRect(), s = sun.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1);
      if (w !== box.width || h !== box.height) {
        w = box.width; h = box.height;
        canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      cx = s.left - box.left + s.width / 2; cy = s.top - box.top + s.height / 2; r = s.width / 2;
    };

    const grains: Grain[] = [];
    /** Güneşin kenarından, verilen yöne doğru bir toz tanesi bırakır. */
    const emit = (angle: number, speed: number) => {
      if (grains.length >= MAX) return;
      const from = r * (0.5 + Math.random() * 0.42);
      const x = cx + Math.cos(angle) * from, y = cy + Math.sin(angle) * from;
      if (y > h + 10) return;
      const v = speed * (0.4 + Math.random() * 0.9);
      grains.push({ x, y, vx: Math.cos(angle) * v, vy: Math.sin(angle) * v, age: 0, life: 3 + Math.random() * 4, size: 5 + Math.random() ** 2 * 15, seed: Math.random() * 6.28 });
    };

    const mouse = { x: 0, y: 0, on: false, angle: 0, travel: 0 };
    let turn = 0; // farenin güneşin çevresinde aldığı açı
    const now = { x: 0, y: 0, turn: 0, scale: 1 };
    const move = (e: PointerEvent) => {
      const box = sky.getBoundingClientRect(), x = e.clientX - box.left, y = e.clientY - box.top;
      const angle = Math.atan2(y - cy, x - cx);
      if (mouse.on) {
        const near = Math.hypot(x - cx, y - cy) < r * 1.35;
        let d = angle - mouse.angle;
        if (d > Math.PI) d -= 2 * Math.PI; else if (d < -Math.PI) d += 2 * Math.PI;
        turn += d * (near ? 0.8 : 0.3);
        mouse.travel += Math.hypot(x - mouse.x, y - mouse.y);
        for (; mouse.travel > 11; mouse.travel -= 11) if (near) emit(angle + (Math.random() - 0.5) * 0.9, 95);
      }
      mouse.x = x; mouse.y = y; mouse.angle = angle; mouse.on = true;
    };
    const leave = () => { mouse.on = false; };
    const burst = (e: PointerEvent) => {
      move(e);
      if (Math.hypot(mouse.x - cx, mouse.y - cy) < r * 1.1) for (let i = 0; i < 36; i++) emit(mouse.angle + (Math.random() - 0.5) * 2.2, 150);
    };

    let frame = 0, last = 0, owed = 0;
    const draw = (time: number) => {
      const dt = Math.min(0.05, (time - last) / 1000 || 0);
      last = time;
      measure();

      const dx = mouse.x - cx, dy = mouse.y - cy, dist = Math.hypot(dx, dy) || 1;
      const pull = mouse.on ? Math.min(1, dist / r) * 34 : 0, k = 1 - Math.exp(-dt * 5);
      now.x += ((dx / dist) * pull - now.x) * k;
      now.y += ((dy / dist) * pull - now.y) * k;
      now.turn += (turn - now.turn) * k;
      now.scale += ((mouse.on && dist < r ? 1.05 : 1) - now.scale) * k;
      live.style.transform = `translate(${now.x.toFixed(2)}px, ${now.y.toFixed(2)}px) rotate(${now.turn.toFixed(4)}rad) scale(${now.scale.toFixed(4)})`;

      for (owed += dt * 11; owed > 1; owed--) emit(-Math.PI * (0.04 + Math.random() * 0.92), 26);
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = "lighter";
      const t = time / 1000;
      for (let i = grains.length - 1; i >= 0; i--) {
        const p = grains[i];
        p.age += dt;
        if (p.age > p.life || p.y < -20) { grains.splice(i, 1); continue; }
        // Hafif bir esinti taneleri savurur, fare yakındakileri nazikçe iter.
        p.vx += Math.sin(t * 0.7 + p.seed + p.y * 0.012) * 16 * dt;
        p.vy += (-9 + Math.cos(t * 0.9 + p.seed * 2) * 9) * dt;
        if (mouse.on) {
          const mx = p.x - mouse.x, my = p.y - mouse.y, m = Math.hypot(mx, my) || 1;
          if (m < 110) { const f = (1 - m / 110) * 190 * dt; p.vx += (mx / m) * f; p.vy += (my / m) * f; }
        }
        const drag = Math.exp(-dt * 0.8);
        p.vx *= drag; p.vy *= drag;
        p.x += p.vx * dt; p.y += p.vy * dt;
        const fade = Math.min(1, p.age * 2.5, (p.life - p.age) / 1.4);
        ctx.globalAlpha = fade * (0.62 + 0.38 * Math.sin(t * 4 + p.seed * 5));
        ctx.drawImage(grain, p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
      }
      frame = requestAnimationFrame(draw);
    };

    // Güneş ekranda değilken hiçbir şey çalışmaz.
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame);
      if (e.isIntersecting) { last = performance.now(); frame = requestAnimationFrame(draw); }
    });
    seen.observe(sky);
    sky.addEventListener("pointermove", move);
    sky.addEventListener("pointerdown", burst);
    sky.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame); seen.disconnect();
      sky.removeEventListener("pointermove", move);
      sky.removeEventListener("pointerdown", burst);
      sky.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <>
      <span ref={sunRef} className="sun" aria-hidden="true"><span ref={liveRef} className="sun-live"><img src="/marka/roze-gunes-altin.svg" alt="" /></span></span>
      <canvas ref={canvasRef} className="dust" aria-hidden="true" />
    </>
  );
}
