"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { about, bigTitle, schools } from "./shared";

/** The three schools on a ring around one round photo. Choosing a school turns the ring until that school is on top. */
export default function AboutOrbit() {
  const [turns, setTurns] = useState(0); // whole steps the ring has made, so it always takes the short way round
  const active = ((turns % 3) + 3) % 3;
  const choose = (i) => {
    const step = (i - active + 3) % 3;
    if (step) setTurns(turns + (step === 2 ? -1 : 1));
  };

  return (
    <section aria-labelledby="about-orbit" className="wrap band overflow-hidden">
      <div className="mx-auto max-w-[56rem] text-center">
        <h2 id="about-orbit" className={bigTitle}>{about.title}</h2>
        <p className="display-sm mt-4 text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
        <p className="mx-auto mt-4 max-w-[64ch] leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
      </div>
      <div className="mt-14 grid items-center gap-x-16 gap-y-10 lg:grid-cols-[1.05fr_1fr] xl:gap-x-24">
        <div className="orbit" style={{ "--turn": `${turns * -120}deg` }}>
          <div className="orbit-ground" />
          <div className="orbit-photos">
            {schools.map((s, i) => <div key={s.name} aria-hidden={i !== active} data-open={i === active || undefined} className="orbit-photo"><Photo stretch name={s.photo} focus={s.focus} sizes="(min-width: 64rem) 420px, 70vw" className="h-full" /></div>)}
          </div>
          <div className="orbit-ring" aria-hidden="true">
            {schools.map((s, i) => (
              <span key={s.name} className="orbit-seat" style={{ "--seat": `${i * 120}deg` }}>
                <span onClick={() => choose(i)} data-open={i === active || undefined} className="orbit-moon"><NavIcon name={s.icon} className="size-8 stroke-[1.5] sm:size-10" /></span>
              </span>
            ))}
          </div>
        </div>
        <div>
          <ul className="grid gap-3">
            {schools.map((s, i) => (
              <li key={s.name}>
                <button type="button" aria-pressed={i === active} onClick={() => choose(i)} className="orbit-choice">
                  <NavIcon name={s.icon} className="size-8 shrink-0 stroke-[1.5]" />
                  <span><span className="display-sm block text-[1.25rem] leading-tight sm:text-[1.5rem]">School of {s.name}</span><span className="mt-1.5 block leading-snug">{s.text}</span></span>
                </button>
              </li>
            ))}
          </ul>
          <Button href={about.button.href} icon="arrow" tone="brand" className="mt-7 grow-0!">{about.button.label}</Button>
        </div>
      </div>
    </section>
  );
}
