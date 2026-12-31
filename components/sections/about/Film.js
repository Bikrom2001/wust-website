"use client";

import { useEffect, useRef, useState } from "react";

/** The silent commencement film. It starts when it comes into view, stops when it leaves, and has a pause button. */
export default function Film({ className = "" }) {
  const video = useRef(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const el = video.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setPaused(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !el.dataset.stopped) el.play().catch(() => {});
      else el.pause();
    }, { threshold: 0.2 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const el = video.current;
    if (el.paused) { delete el.dataset.stopped; el.play().catch(() => {}); setPaused(false); }
    else { el.dataset.stopped = "1"; el.pause(); setPaused(true); }
  };

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <video ref={video} muted loop playsInline preload="none" poster="/video/campus-poster.jpg" aria-label="WUST graduates in caps and gowns at commencement" className="absolute inset-0 size-full object-cover">
        <source src="/video/campus.webm" type="video/webm" />
        <source src="/video/campus.mp4" type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={paused ? "Play the film" : "Pause the film"} className="absolute right-4 top-4 grid size-12 place-items-center rounded-full bg-white text-navy transition-colors hover:bg-gold sm:right-6 sm:top-6">
        <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" fill="currentColor"><path d={paused ? "M6 3.500v13l10.500-6.500z" : "M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z"} /></svg>
      </button>
    </div>
  );
}
