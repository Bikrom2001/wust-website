"use client";

import { useEffect, useRef } from "react";

const show = (n) => Math.round(n).toLocaleString("en-US");

/** A number that counts up once, when it scrolls into view. Without JavaScript or with reduced motion it simply shows the final figure. */
export default function CountUp({ to, duration = 1400 }) {
  const digits = useRef(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = digits.current;
    let frame;
    el.textContent = "0";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const step = (now) => {
        const t = Math.min((now - start) / duration, 1);
        el.textContent = show(to * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); el.textContent = show(to); };
  }, [to, duration]);

  // Screen readers get the final figure, never the counting.
  return <><span className="sr-only">{show(to)}</span><span ref={digits} aria-hidden="true">{show(to)}</span></>;
}
