"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import CountUp from "@/components/ui/CountUp";
import Globe from "@/components/ui/Globe";
import { campusSpot, globalStats, globalWust, homelands } from "@/data/global";

const places = homelands.map((h) => ({ ...h, note: "Student association" }));
// The figures step in and out down the globe.
const steps = ["", "ml-auto lg:ml-[36%]", ""];

export default function GlobalCampus() {
  const [place, setPlace] = useState(null);
  const [moving, setMoving] = useState(true);

  return (
    <section id="global" aria-labelledby="global-title" className="global-ground relative isolate overflow-hidden lg:grid lg:min-h-[min(38vw,46rem)] lg:grid-cols-2">
      <div className="wrap flex flex-col items-start justify-center pt-14 lg:order-2 lg:py-16 lg:pl-[clamp(3rem,7vw,9rem)]">
        <p className="text-lg font-semibold text-navy lg:text-xl">{globalWust.kicker}</p>
        <h2 id="global-title" className="display mt-2 max-w-[14ch] text-[clamp(2.375rem,1.8rem+2.2vw,3.75rem)] leading-[1.08]">{globalWust.title}</h2>
        <p className="mt-5 max-w-[54ch] text-lg leading-relaxed text-slate">{globalWust.text}</p>
        <div className="mt-7 flex flex-wrap gap-3">
          <Button href={globalWust.primary.href} icon="arrow" tone="brand">{globalWust.primary.label}</Button>
          <Button href={globalWust.secondary.href} icon="arrow" tone="brandLine">{globalWust.secondary.label}</Button>
        </div>
        <ul aria-label="Turn the globe to a country with a student association" className="mt-8 flex flex-wrap items-center gap-2">
          {places.map((p) => (
            <li key={p.name}>
              <button type="button" aria-pressed={place === p} onClick={() => setPlace(place === p ? null : p)} className="flag-chip">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/global/flags/${p.flag}.svg`} alt="" width="22" height="22" loading="lazy" className="size-5.5 rounded-full" />{p.name}
              </button>
            </li>
          ))}
          <li><a href={globalWust.more.href} className="link ml-1 inline-block py-2 font-semibold">{globalWust.more.label}</a></li>
        </ul>
      </div>

      <div className="relative mt-10 h-[30rem] sm:h-[34rem] lg:order-1 lg:mt-0 lg:h-auto">
        <Globe home={campusSpot} place={place} moving={moving} />
        <dl className="pointer-events-none relative flex h-full flex-col justify-between px-(--gutter) py-10 lg:py-[clamp(2.5rem,4vw,5rem)] lg:pl-[max(var(--gutter),22%)] lg:pr-0">
          {globalStats.map((s, i) => (
            <div key={s.label[0]} className={`global-stat ${steps[i]}`}>
              <dt className="order-2 font-semibold leading-tight lg:text-lg lg:leading-tight">{s.label[0]}<br />{s.label[1]}</dt>
              <dd className="display text-[2.75rem] leading-none tabular-nums lg:text-[3.5rem]"><CountUp to={s.value} /></dd>
            </div>
          ))}
        </dl>
        <button type="button" onClick={() => setMoving(!moving)} aria-label={moving ? "Stop the globe" : "Turn the globe"} className="absolute bottom-10 right-(--gutter) grid size-11 place-items-center rounded-full border border-white/50 bg-navy/60 text-white transition-colors duration-150 hover:bg-navy lg:bottom-6 lg:left-10 lg:right-auto">
          <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" fill="currentColor">{moving ? <path d="M7 5h3.500v14H7zM13.500 5H17v14h-3.500z" /> : <path d="M8 5v14l11-7z" />}</svg>
        </button>
      </div>
    </section>
  );
}
