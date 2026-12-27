"use client";
import { useEffect, useRef, useState } from "react";
import type { VideoSource } from "@/lib/schema";

type Props = { source: VideoSource; title: string; play: string; poster?: string; auto?: boolean };

/** Sitenin kendi videosu doğrudan oynar; YouTube ise ancak ziyaretçi oynatınca yüklenir. */
export default function Video({ source, title, play, poster, auto }: Props) {
  const [on, setOn] = useState(false);
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v || !auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let stopped = false; // ziyaretçi durdurduysa kendiliğinden yeniden başlatma
    let ours = false;
    const onPause = () => { if (!ours && !v.ended) stopped = true; ours = false; };
    v.addEventListener("pause", onPause);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !stopped && !v.ended) v.play().catch(() => {});
      else if (!e.isIntersecting && !v.paused) { ours = true; v.pause(); }
    }, { threshold: 0.5 });
    io.observe(v);
    return () => { io.disconnect(); v.removeEventListener("pause", onPause); };
  }, [auto]);

  if (source.kind === "file") return (
    <div className="video"><video ref={ref} src={source.src} poster={poster || source.src.replace(/\.\w+$/, ".jpg")} controls muted={auto} playsInline preload="metadata" aria-label={title} /></div>
  );
  return (
    <div className="video">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${source.id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`${play}: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${source.id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>
        </button>
      )}
    </div>
  );
}
