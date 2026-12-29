"use client";

import { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { campusLife, moments } from "@/data/campus";

const count = moments.length;

/** Places from the middle: 0 is the open photo, -1 and 1 are its neighbours. The row never ends. */
const place = (i, active) => {
  const half = Math.floor(count / 2);
  return ((i - active + half + count) % count) - half;
};

function Arrow({ label, onClick, flip, className }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className={`grid size-12 place-items-center rounded-full bg-white text-blue shadow-[0_0.5rem_1.5rem_-0.25rem_rgb(23_38_79/0.35)] transition-colors hover:bg-gold hover:text-navy lg:absolute lg:top-[calc(var(--h)/2-1.75rem)] lg:z-30 lg:size-14 ${className}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-6 fill-none stroke-current stroke-2 ${flip ? "-scale-x-100" : ""}`}><path d="m9 5 7 7-7 7" /></svg>
    </button>
  );
}

/** Photo slider that sits half on blue and half on white, with a blue caption bar across its foot. */
export default function CampusLife() {
  const [active, setActive] = useState(0);
  const touch = useRef(null);
  const current = moments[active];
  const step = (n) => setActive((a) => (a + n + count) % count);

  return (
    <section id="campus-life" aria-labelledby="campus-title" className="overflow-hidden pb-6 lg:pb-8">
      <div className="on-dark bg-blue text-white">
        <div className="wrap pb-10 pt-16 text-center lg:pb-14 lg:pt-24">
          <h2 id="campus-title" className="display text-title">{campusLife.title}</h2>
          <p className="mx-auto mt-4 max-w-[52ch] text-lg leading-relaxed text-white/90">{campusLife.intro}</p>
        </div>
      </div>

      <div className="campus-stage relative">
        <div aria-hidden="true" className="absolute inset-x-0 -top-px h-[calc(var(--h)*0.62)] bg-blue" />
        <ul
          className="relative h-(--h)"
          onTouchStart={(e) => { touch.current = e.touches[0]; }}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touch.current.clientX;
            const dy = e.changedTouches[0].clientY - touch.current.clientY;
            if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
          }}
        >
          {moments.map((m, i) => {
            const p = place(i, active);
            return (
              <li key={m.title} aria-hidden={p !== 0} data-place={p} style={{ "--p": p }} className="campus-slide">
                <Photo stretch name={m.image} focus={m.focus} imageClass={m.imageClass} sizes="(min-width: 64rem) 72vw, 90vw" className="h-full rounded-2xl" />
                {Math.abs(p) === 1 && <button type="button" tabIndex={-1} aria-label={m.title} onClick={() => setActive(i)} className="absolute inset-0 rounded-2xl" />}
              </li>
            );
          })}
        </ul>

        <div className="wrap relative z-20 -mt-14 lg:-mt-16">
          <div aria-live="polite" className="on-dark mx-auto flex max-w-[56rem] flex-col sm:w-[calc(var(--w)-3rem)] gap-5 rounded-2xl bg-blue p-6 text-white shadow-[0_1.5rem_3rem_-1.25rem_rgb(23_38_79/0.55)] sm:flex-row sm:items-center sm:justify-between sm:gap-10 lg:px-9 lg:py-7">
            <div key={active} className="mega-body min-h-[5.25rem] sm:min-h-0">
              <h3 className="display-sm text-[1.5rem] leading-tight lg:text-[1.75rem]">{current.title}</h3>
              <p className="mt-2 leading-snug text-white/90 lg:text-lg lg:leading-snug">{current.text}</p>
            </div>
            <Button href={current.href} tone="gold" className="shrink-0">{current.link}</Button>
          </div>
        </div>

        <div className="wrap mt-6 flex items-center justify-between lg:static lg:mt-7 lg:justify-center">
          <Arrow flip label="Previous photo" onClick={() => step(-1)} className="lg:left-[calc(50%-var(--w)/2-1.75rem)]" />
          <ul className="flex">
            {moments.map((m, i) => (
              <li key={m.title}>
                <button type="button" aria-label={m.title} aria-current={i === active} onClick={() => setActive(i)} className="group grid h-11 place-items-center px-1.5">
                  <span className={`block h-2.5 rounded-full transition-all duration-300 ${i === active ? "w-9 bg-blue" : "w-2.5 bg-haze group-hover:bg-blue"}`} />
                </button>
              </li>
            ))}
          </ul>
          <Arrow label="Next photo" onClick={() => step(1)} className="lg:right-[calc(50%-var(--w)/2-1.75rem)]" />
        </div>
      </div>
    </section>
  );
}
