"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { F1Note, Go, all } from "./shared";

const subjects = [["", "any subject"], ["Business", "business"], ["Information Technology", "information technology"], ["Health Sciences", "health sciences"]];
const awards = [["", "any degree or certificate"], ["bachelor", "a bachelor’s degree"], ["master", "a master’s degree"], ["associate", "an associate degree"], ["certificate", "a certificate"]];
const match = (subject, award) => all.filter((p) => (!subject || p.school === subject) && (!award || p.level === award));

function Choice({ label, value, options, onChange, count }) {
  const words = options.find(([id]) => id === value)[1].split(" ");
  const last = words.pop();
  // The arrow stays on the same line as the last word.
  return (
    <span className="finder-choice">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map(([id, text]) => <option key={id} value={id} disabled={!count(id)}>{text}</option>)}
      </select>
      <span aria-hidden="true" className="finder-text">{words.join(" ")} <span className="whitespace-nowrap">{last}<svg viewBox="0 0 20 20" className="ml-[0.2em] inline size-[0.6em]"><path d="m3 7 7 7 7-7" fill="none" stroke="currentColor" strokeWidth="3" /></svg></span></span>
    </span>
  );
}

/** One sentence with two choices in it, and the programs that fit below. Choices that lead nowhere cannot be picked. */
export default function ProgramsFinder() {
  const [subject, setSubject] = useState("Information Technology");
  const [award, setAward] = useState("master");
  const found = match(subject, award);

  return (
    <section aria-labelledby="programs-finder" className="band finder-ground on-dark overflow-hidden text-white">
      <div className="wrap">
        <h2 id="programs-finder" className="text-xl font-bold text-gold">Find Your Program</h2>
        <p className="display mt-3 max-w-[30ch] text-[clamp(1.75rem,1.1rem+3vw,3.75rem)] leading-[1.25]">
          I want to study <Choice label="Subject" value={subject} options={subjects} onChange={setSubject} count={(id) => match(id, award).length} /> and earn <Choice label="Degree or certificate" value={award} options={awards} onChange={setAward} count={(id) => match(subject, id).length} />
        </p>
        <p aria-live="polite" className="mt-6 text-lg text-haze">{found.length === 1 ? "1 program fits" : `${found.length} programs fit`}</p>
      </div>
      <ul className="slider wrap mt-4 flex snap-x scroll-px-(--gutter) gap-4 overflow-x-auto pb-5">
        {found.map((p, i) => (
          <li key={`${subject}-${award}-${p.code}`} className="pop-in w-[74vw] max-w-76 shrink-0 snap-start xl:w-[calc((100%-3rem)/4)] xl:max-w-none" style={{ "--order": i }}>
            <a href={p.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white text-navy focus-visible:-outline-offset-4">
              <span className="zoom block h-44 overflow-hidden"><Photo stretch name={p.image} focus={p.focus} sizes="304px" className="h-full" /></span>
              <span className="flex grow flex-col p-5">
                <span className="display-sm block text-balance text-xl leading-tight">{p.name}</span>
                <span className="mt-1.5 block leading-snug text-slate">{p.topics.slice(0, 2).join(", ")}</span>
                <F1Note program={p} className="mt-1.5 text-slate" />
                <span className="mt-auto flex items-center justify-between pt-4 font-semibold">View program<Go /></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
