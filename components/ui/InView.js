"use client";

import { useEffect, useRef } from "react";

/** Carries data-waiting until it scrolls into view, so CSS can hold an entrance back until then. */
export default function InView({ as: Tag = "div", threshold = 0.35, ...props }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    el.dataset.waiting = "";
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      delete el.dataset.waiting;
    }, { threshold });
    observer.observe(el);
    return () => { observer.disconnect(); delete el.dataset.waiting; };
  }, [threshold]);

  return <Tag ref={root} {...props} />;
}
