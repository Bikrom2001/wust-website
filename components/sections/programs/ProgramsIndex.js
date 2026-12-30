"use client";

import { useState } from "react";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { F1Note, Go, degrees, intro } from "./shared";

/** Degree names set large. The photo beside them follows the one that is pointed at. */
export default function ProgramsIndex() {
  const [active, setActive] = useState(0);

  return (
    <section aria-labelledby="programs-index" className="band overflow-hidden bg-white">
      <div className="wrap grid gap-x-14 gap-y-8 lg:grid-cols-[1fr_26rem] xl:grid-cols-[1fr_32rem]">
        <div>
          <p className="flex items-center gap-3 text-lg font-semibold"><span className="grid size-11 place-items-center rounded-lg bg-navy text-white"><NavIcon name="cap" className="size-6 stroke-[1.75]" /></span><span id="programs-index" role="heading" aria-level="2" className="display text-title">Find Your Program</span></p>
          <p className="mt-3 text-lg text-slate">{intro}</p>
          <ul className="mt-7 border-t border-line">
            {degrees.map((p, i) => (
              <li key={p.code} className="border-b border-line">
                <a href={p.href} data-active={i === active || undefined} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} className="index-row group">
                  <span className="size-16 shrink-0 overflow-hidden rounded-lg lg:hidden"><Photo stretch name={p.image} focus={p.focus} sizes="64px" className="h-full" /></span>
                  <span className="grow">
                    <span className="display-sm block text-xl leading-tight sm:text-2xl xl:text-[1.875rem]">{p.short}</span>
                    <F1Note program={p} className="mt-0.5 opacity-80" />
                  </span>
                  <span className="shrink-0 font-semibold max-sm:hidden">{p.levelName}</span>
                  <Go className="size-6" />
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div aria-hidden="true" className="on-dark relative isolate overflow-hidden rounded-2xl bg-navy text-white max-lg:hidden">
          {degrees.map((p, i) => (
            <div key={p.code} data-open={i === active || undefined} className="index-photo">
              <Photo stretch name={p.image} focus={p.focus} sizes="512px" className="h-full" />
              <div className="panel-shade absolute inset-0" />
              <div className="absolute inset-x-0 bottom-0 p-7">
                <p className="font-semibold text-gold">{p.detailLabel}</p>
                <p className="mt-2.5 flex flex-wrap gap-2">{p.topics.slice(0, 4).map((t) => <span key={t} className="rounded-md bg-white/15 px-3 py-1.5 font-semibold leading-snug backdrop-blur-sm">{t}</span>)}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
