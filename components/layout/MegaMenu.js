"use client";

import { useLayoutEffect, useRef, useState } from "react";
import NavIcon from "@/components/ui/NavIcon";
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
  const layout = { 2: "grid-cols-[1fr_28rem]", 3: "grid-cols-[1fr_18rem]", 4: "grid-cols-1" }[groups.length];
  const columns = { 2: "grid-cols-2", 3: "grid-cols-3", 4: "grid-cols-4" }[groups.length];
  return (
    <div className="mega overflow-hidden bg-mist text-navy" style={{ height }}>
      <div ref={body}>
        <div key={label} className={`mega-body wrap grid gap-4 pb-8 pt-6 ${layout}`}>
          <div className={`grid divide-x divide-line rounded-2xl bg-white py-4 ${columns}`}>
            {groups.map((g, n) => (
              <section key={g.title} aria-labelledby={`mega-group-${n}`} className="flex flex-col px-4">
                <div className="flex items-center gap-3 px-3 pb-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-navy text-white"><NavIcon name={g.icon} className="size-5.5" /></span>
                  <h2 id={`mega-group-${n}`} className="display-sm text-lg leading-tight">{g.title}</h2>
                </div>
                {/* Rows share the height equally, so a column with fewer links still ends level with its neighbors. */}
                <ul className="grid grow auto-rows-fr">
                  {g.items.map((i) => (
                    <li key={i.label} className="grid border-t border-line">
                      <a href={i.href} className="sweep group/item flex min-h-9.5 items-center justify-between gap-3 rounded-lg px-3 py-1 text-[0.9375rem] font-medium leading-snug [--sweep-color:var(--color-primary)] hover:text-white focus-visible:text-white focus-visible:outline-gold focus-visible:-outline-offset-3">
                        <span className="text-balance">
                          {i.label}
                          {i.note && <span className="block text-sm font-normal text-slate transition-colors duration-150 group-hover/item:text-haze group-focus-visible/item:text-haze">{i.note}</span>}
                        </span>
                        <NavIcon name="arrow" className="sweep-icon size-4 shrink-0 stroke-[2.25] text-field transition-colors duration-150 group-hover/item:text-gold group-focus-visible/item:text-gold" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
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
