"use client";

import { useLayoutEffect, useRef, useState } from "react";
import Photo from "@/components/ui/Photo";

/** The sheet under the main navigation on wide screens. */
export default function MegaMenu({ section }) {
  const body = useRef(null);
  const [height, setHeight] = useState("auto");

  useLayoutEffect(() => {
    const observer = new ResizeObserver(() => setHeight(body.current.offsetHeight));
    observer.observe(body.current);
    return () => observer.disconnect();
  }, []);

  const { label, groups, feature } = section;
  // Two groups leave room to spare, so the photo card takes it. Four groups fill the row without it.
  const columns = { 2: "grid-cols-[1fr_1fr_28rem]", 3: "grid-cols-[1fr_1fr_1fr_18rem]", 4: "grid-cols-4" }[groups.length];
  return (
    <div className="mega overflow-hidden bg-mist text-navy" style={{ height }}>
      <div ref={body}>
        <div key={label} className={`mega-body wrap grid gap-4 pb-8 pt-6 ${columns}`}>
          {groups.map((g) => (
            <section key={g.title} aria-labelledby={`mega-${g.title}`} className="rounded-2xl bg-white p-3">
              <h2 id={`mega-${g.title}`} className="display-sm px-3 pb-2 pt-2.5 text-xl leading-tight">{g.title}</h2>
              <ul>
                {g.items.map((i) => (
                  <li key={i.label}>
                    <a href={i.href} className="group/item block rounded-lg px-3 py-2 text-base font-medium leading-snug transition-colors duration-150 hover:bg-navy hover:text-white focus-visible:bg-navy focus-visible:text-white focus-visible:outline-gold focus-visible:-outline-offset-3">
                      <span className="block transition-transform duration-150 group-hover/item:translate-x-1">
                        {i.label}
                        {i.note && <span className="block text-sm font-normal text-slate transition-colors duration-150 group-hover/item:text-haze group-focus-visible/item:text-haze">{i.note}</span>}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
          {groups.length < 4 && <a href={feature.href} className="on-dark group relative isolate flex min-h-72 flex-col justify-end overflow-hidden rounded-2xl bg-navy p-6 text-white focus-visible:-outline-offset-4">
            <div className="zoom absolute inset-0 -z-10"><Photo stretch name={feature.image} focus={feature.focus} sizes="28rem" className="h-full" /></div>
            <div aria-hidden="true" className="panel-shade absolute inset-0 -z-10" />
            <p className="display-sm text-balance text-xl leading-snug">{feature.title}</p>
            <p className="mt-2 flex items-center gap-2 font-semibold text-gold">
              {feature.link}
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-x-1"><path d="M3 10h13M11 5l5 5-5 5" fill="none" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </p>
          </a>}
        </div>
      </div>
    </div>
  );
}
