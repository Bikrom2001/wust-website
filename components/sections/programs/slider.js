"use client";

import { useEffect, useRef, useState } from "react";

/** Previous and next buttons. `labels` are their names for screen readers. */
export function Arrows({ move, dark = false, labels = ["Previous programs", "More programs"], className = "" }) {
  const look = dark ? "border-white/40 text-white hover:border-gold hover:bg-gold hover:text-navy" : "border-line bg-white text-navy hover:border-navy hover:bg-navy hover:text-white";
  return (
    <div className={`flex shrink-0 gap-2 ${className}`}>
      {[-1, 1].map((step) => (
        <button key={step} type="button" onClick={() => move(step)} aria-label={step < 0 ? labels[0] : labels[1]} className={`grid size-12 place-items-center rounded-lg border transition-colors ${look}`}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${step < 0 ? "rotate-180" : ""}`}><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>
        </button>
      ))}
    </div>
  );
}

/** A sideways-scrolling list: its ref, how far along it is (0 to 1), how much of it shows, and a function that moves it one card. */
export function useSlider() {
  const ref = useRef(null);
  const [view, setView] = useState({ start: 0, size: 1 });

  useEffect(() => {
    const el = ref.current;
    const read = () => setView({ start: el.scrollLeft / el.scrollWidth, size: el.clientWidth / el.scrollWidth });
    const observer = new ResizeObserver(read);
    observer.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => { observer.disconnect(); el.removeEventListener("scroll", read); };
  }, []);

  const move = (step) => {
    const el = ref.current;
    const max = el.scrollWidth - el.clientWidth;
    const card = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const atEdge = step > 0 ? el.scrollLeft > max - 4 : el.scrollLeft < 4;
    el.scrollTo({ left: atEdge ? (step > 0 ? 0 : max) : el.scrollLeft + step * card });
  };

  return { ref, view, move };
}
