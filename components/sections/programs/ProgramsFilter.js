"use client";

import { useState } from "react";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { F1Note, Go, all, bigTitle, schoolIcon } from "./shared";

const filters = ["All programs", ...Object.keys(schoolIcon)];

/** Every program as a compact card, narrowed down by school. */
export default function ProgramsFilter() {
  const [filter, setFilter] = useState(filters[0]);
  const shown = filter === filters[0] ? all : all.filter((p) => p.school === filter);

  return (
    <section aria-labelledby="programs-filter" className="band overflow-hidden bg-mist">
      <div className="wrap">
        <h2 id="programs-filter" className={bigTitle}>Find Your Program</h2>
        <p className="mt-3 text-lg text-slate">Degrees and certificates in business, technology and health sciences.</p>
        <div role="group" aria-label="Show programs from" className="slider -mx-(--gutter) mt-7 flex gap-2.5 overflow-x-auto px-(--gutter) py-1">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)} className="flex min-h-12 shrink-0 items-center gap-2.5 rounded-lg border border-line bg-white px-4 font-semibold transition-colors hover:border-navy aria-pressed:border-navy aria-pressed:bg-navy aria-pressed:text-white">
              <NavIcon name={schoolIcon[f] ?? "cap"} className="size-6 stroke-[1.75]" />{f}
              <span className="rounded-md bg-gold px-1.5 text-[0.9375rem] font-bold leading-6 text-navy">{f === filters[0] ? all.length : all.filter((p) => p.school === f).length}</span>
            </button>
          ))}
        </div>
        <p aria-live="polite" className="sr-only">{shown.length} programs shown</p>
        <ul className="mt-6 grid gap-3.5 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((p, i) => (
            <li key={`${filter}-${p.code}`} className="pop-in" style={{ "--order": i }}>
              <a href={p.href} className="group flex h-full min-h-36 overflow-hidden rounded-2xl bg-white transition-shadow duration-300 hover:shadow-[0_1.25rem_2rem_-1.25rem_rgb(23_38_79/0.55)]">
                <span className="zoom relative w-28 shrink-0 sm:w-36"><span className="absolute inset-0"><Photo stretch name={p.image} focus={p.focus} sizes="144px" className="h-full" /></span></span>
                <span className="flex grow flex-col p-4 sm:p-5">
                  <span className="w-fit rounded-md bg-gold px-2.5 py-0.5 text-[0.9375rem] font-semibold leading-6">{p.levelName}</span>
                  <span className="display-sm mt-2 block text-balance text-xl leading-tight">{p.short}</span>
                  <F1Note program={p} className="mt-1 text-slate" />
                  <span className="mt-auto flex items-center justify-between gap-2 pt-2.5 font-semibold text-slate transition-colors group-hover:text-navy">View program<Go /></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
