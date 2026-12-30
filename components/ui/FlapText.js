"use client";

import { useEffect, useRef } from "react";

const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

/** A line of split-flap tiles, like a departure board. Each tile flips through a few characters and stops on its own, left to right. */
export default function FlapText({ value, size = value.length }) {
  const root = useRef(null);
  const text = value.toUpperCase().padEnd(size);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tiles = [...root.current.children];
    let timer;
    const settle = () => tiles.forEach((tile, i) => { tile.textContent = text[i]; });
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      let tick = 0;
      timer = setInterval(() => {
        tick += 1;
        tiles.forEach((tile, i) => {
          const last = 6 + i * 3;
          if (tick > last) return;
          tile.textContent = tick === last ? text[i] : letters[Math.floor(Math.random() * letters.length)];
          tile.animate([{ transform: "rotateX(-75deg)", filter: "brightness(0.6)" }, { transform: "none", filter: "none" }], { duration: 75 });
        });
        if (tick > 6 + tiles.length * 3) clearInterval(timer);
      }, 80);
    }, { threshold: 0.6 });
    observer.observe(root.current);
    return () => { observer.disconnect(); clearInterval(timer); settle(); };
  }, [text]);

  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={root} aria-hidden="true" className="flaps">{[...text].map((char, i) => <span key={i}>{char}</span>)}</span>
    </>
  );
}
