"use client";
import { useState } from "react";
/** YouTube'u ancak ziyaretçi oynatınca yükler; kapak görseli YouTube'dan gelir. */
export default function Video({ id, title, play }: { id: string; title: string; play: string }) {
  const [on, setOn] = useState(false);
  return (
    <div className="video">
      {on ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`} title={title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen />
      ) : (
        <button onClick={() => setOn(true)} aria-label={`${play}: ${title}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="play" aria-hidden="true"><svg viewBox="0 0 24 24" width="30" height="30"><path d="M7 4.5v15l13-7.5z" fill="currentColor" /></svg></span>
        </button>
      )}
    </div>
  );
}
