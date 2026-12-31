"use client";

import { useRef, useState } from "react";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { about, bigTitle } from "./shared";

const tabs = [
  { id: "mission", icon: "flag", label: "Our mission", photo: "classroom", focus: "40% 30%", text: "To give a diverse student body a career-related education that is scholarly, innovative and practical.", points: ["Career-oriented degrees", "Skills and practical training", "Ongoing career services"] },
  { id: "purpose", icon: "heart", label: "Our purpose", photo: "family", focus: "55% 20%", text: "Affordable, effective education and lifelong learning for every person, whatever their age, income or background.", points: ["Intellectual growth", "Professional growth", "Leadership"] },
  { id: "values", icon: "shield", label: "Our values", photo: "picnic", focus: "60% 50%", text: "WUST welcomes students from all over the world, and works with integrity, pride and compassion.", points: ["Diversity", "Lifelong learning", "Affirmative spirit", "Partnership"] },
  { id: "campus", icon: "campus", label: "Our campus", photo: "building", focus: "42% 50%", text: "2900 Eisenhower Avenue in Alexandria, Virginia, just outside Washington, DC.", points: ["Classrooms", "Campus events", "Visitors welcome"] },
];

/** Four answers to "who is WUST?", each with its own photo. */
export default function AboutTabs() {
  const [open, setOpen] = useState(0);
  const refs = useRef([]);
  const onKeyDown = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (open + step + tabs.length) % tabs.length;
    setOpen(next);
    refs.current[next].focus();
  };

  return (
    <section aria-labelledby="about-tabs" className="wrap band">
      <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.1fr]">
        <h2 id="about-tabs" className={bigTitle}>{about.title}</h2>
        <p className="leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
      </div>
      <div className="mt-9 grid gap-4 lg:mt-12 lg:h-[33rem] lg:grid-cols-[21rem_1fr] lg:gap-5">
        <div role="tablist" aria-label="About WUST" aria-orientation="vertical" onKeyDown={onKeyDown} className="grid grid-cols-2 gap-2.5 lg:grid-cols-1 lg:grid-rows-4 lg:gap-3">
          {tabs.map((t, i) => (
            <button key={t.id} ref={(el) => { refs.current[i] = el; }} type="button" role="tab" id={`tab-${t.id}`} aria-controls={`panel-${t.id}`} aria-selected={i === open} tabIndex={i === open ? 0 : -1} onClick={() => setOpen(i)} className="about-tab">
              <NavIcon name={t.icon} className="size-7 shrink-0 stroke-[1.5] lg:size-9" />
              <span>{t.label}</span>
            </button>
          ))}
        </div>
        <div className="on-dark grid min-h-[31rem] overflow-hidden rounded-3xl bg-navy lg:min-h-0">
          {tabs.map((t, i) => (
            <div key={t.id} role="tabpanel" id={`panel-${t.id}`} aria-labelledby={`tab-${t.id}`} inert={i !== open} data-open={i === open || undefined} className="about-panel">
              <div className="about-panel-photo absolute inset-0"><Photo stretch name={t.photo} focus={t.focus} sizes="(min-width: 64rem) 960px, 100vw" className="h-full" /></div>
              <div aria-hidden="true" className="about-panel-shade absolute inset-0" />
              <div className="about-panel-text relative mt-auto p-6 text-white sm:p-9 lg:p-11">
                <h3 className="display-sm max-w-[34ch] text-balance text-[1.375rem] leading-snug sm:text-[1.75rem] lg:text-[2rem]">{t.text}</h3>
                <ul className="mt-5 flex flex-wrap gap-2">{t.points.map((p) => <li key={p} className="rounded-full bg-gold px-4 py-1.5 font-semibold leading-snug text-navy">{p}</li>)}</ul>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Button href={about.button.href} icon="arrow" tone="brand" className="mt-8 grow-0!">{about.button.label}</Button>
    </section>
  );
}
