"use client";

import { useEffect, useRef } from "react";

const digits = [..."0123456789"];

/** Digits that roll into place like an odometer when they scroll into view. Without JavaScript the final figure simply shows. Styles: .roll in app/globals.css. */
export default function RollNumber({ value }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    el.dataset.waiting = "";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      delete el.dataset.waiting;
    }, { threshold: 0.6 });
    observer.observe(el);
    return () => { observer.disconnect(); delete el.dataset.waiting; };
  }, [value]);

  // Screen readers get the figure itself, never the ten stacked digits.
  return (
    <>
      <span className="sr-only">{value}</span>
      <span ref={root} aria-hidden="true" className="roll">
        {[...value].map((char, i) => digits.includes(char) ? (
          <span key={i} className="roll-digit" style={{ "--digit": char, "--order": i }}>
            <span className="invisible">{char}</span>
            <span className="roll-strip">{digits.map((d) => <span key={d}>{d}</span>)}</span>
          </span>
        ) : <span key={i}>{char}</span>)}
      </span>
    </>
  );
}
