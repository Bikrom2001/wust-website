"use client";

import { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { F1Note, bigTitle, degrees, intro } from "./shared";
import { Arrows } from "./slider";

/** Cards turned in space around the one in front. Arrows, a tap on a side card or a swipe bring the next one forward. */
export default function ProgramsFlow() {
  const [active, setActive] = useState(1);
  const touch = useRef(0);
  const count = degrees.length;
  const move = (step) => setActive((i) => (i + step + count) % count);
  const program = degrees[active];

  return (
    <section aria-labelledby="programs-flow" className="band flow-ground overflow-hidden">
      <div className="wrap text-center">
        <h2 id="programs-flow" className={bigTitle}>Find Your Program</h2>
        <p className="mt-3 text-lg text-slate">{intro}</p>
      </div>
      <ul className="flow mt-8" onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const by = e.changedTouches[0].clientX - touch.current; if (Math.abs(by) > 40) move(by < 0 ? 1 : -1); }}>
        {degrees.map((p, i) => {
          // How far this card is from the front one, going round the shorter way.
          const off = ((i - active + count + count / 2) % count) - count / 2;
          return (
            <li key={p.code} className="flow-card" style={{ "--off": off, "--far": Math.abs(off), "--side": Math.sign(off) }} data-hidden={Math.abs(off) > 2 || undefined}>
              <Photo stretch name={p.image} focus={p.focus} sizes="(min-width: 48rem) 460px, 74vw" className="h-full" />
              <span aria-hidden="true" className="flow-shade absolute inset-0" />
              <span className="absolute left-4 top-4 rounded-md bg-gold px-3 py-1 font-semibold leading-snug">{p.levelName}</span>
              {off !== 0 && <button type="button" tabIndex={-1} aria-label={`Show ${p.name}`} onClick={() => setActive(i)} className="absolute inset-0" />}
            </li>
          );
        })}
      </ul>
      <div className="wrap mt-7 grid items-center gap-6 lg:grid-cols-[1fr_minmax(0,40rem)_1fr]">
        <div aria-live="polite" className="text-center lg:col-start-2 lg:min-h-48">
          <h3 className="display text-balance text-[1.75rem] leading-tight lg:text-[2.125rem]">{program.name}</h3>
          <p className="mt-2 text-balance text-lg leading-snug text-slate">{program.topics.join(", ")}</p>
          <F1Note program={program} className="mt-1.5 text-slate" />
          <Button href={program.href} tone="brand" icon="arrow" className="mt-5 grow-0!">View program</Button>
        </div>
        <Arrows move={move} className="justify-center lg:justify-end" />
      </div>
    </section>
  );
}
