"use client";

import Photo from "@/components/ui/Photo";
import { bigTitle, degrees } from "./shared";
import { Arrows, useSlider } from "./slider";

/** The one description on each card, by program code. About 60 letters, so it fills two lines. */
const about = {
  BSBA: "Leadership, accounting and finance, HR or project management",
  MBA: "Six concentrations, from accounting and finance to health care",
  "STEM-MBA": "Learn digital transformation and data-driven decision-making",
  BSIT: "Cybersecurity, software engineering or information management",
  MSIT: "IT systems, data management and analytics, or software design",
  MSCS: "Security basics, risk management, forensics and network intrusion",
  MADSAI: "Machine learning, Python and SQL, data visualization and cloud",
  MASE: "Build mobile apps and work with cloud computing and DevOps",
};

/** Which part of each large photo stays in view on a card. The photos are in data/images.js, named after the program with "Hd" added. */
const focus = { BSBA: "42% 40%", MBA: "75% 50%", "STEM-MBA": "100% 50%", BSIT: "60% 50%", MSIT: "78% 50%", MSCS: "45% 50%", MADSAI: "35% 50%", MASE: "90% 50%" };

/** Photo cards on a dark ground, with a line that shows how far along the list is. Inside, a card looks like an open panel on the homepage. */
export default function ProgramsDark({ id }) {
  const { ref, view, move } = useSlider();

  return (
    <section id={id} aria-labelledby="programs-dark" className="on-dark band overflow-hidden bg-primary-deep text-white">
      <div className="wrap">
        <p className="text-xl font-bold">What can you study at WUST?</p>
        <h2 id="programs-dark" className={`${bigTitle} mt-2 text-gold`}>Find Your Program <span className="text-white">in Business and Tech.</span></h2>
        <p className="mt-4 max-w-[80ch] text-lg text-haze">Bachelor’s and master’s degrees taught by people who have worked in business and technology.</p>
      </div>
      <ul ref={ref} className="slider wrap mt-9 flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto scroll-smooth lg:gap-5">
        {degrees.map((p) => (
          <li key={p.code} className="group relative isolate flex h-[29rem] w-[84vw] max-w-100 shrink-0 snap-start flex-col items-start justify-end overflow-hidden rounded-2xl border border-white/25 bg-navy p-5 transition-colors duration-300 hover:border-gold sm:w-[23rem] lg:p-6 xl:w-[25.25rem]">
            {/* The photo fills the top of the card, so its subject stays clear of the text. */}
            <div className="zoom absolute inset-x-0 top-0 -z-10 h-[70%]"><Photo stretch name={`${p.image}Hd`} focus={focus[p.code]} sizes="580px" className="h-full" /></div>
            <div aria-hidden="true" className="photo-shade absolute inset-0 -z-10" />
            <p className="rounded-md bg-gold px-3 py-1 text-[0.9375rem] font-semibold leading-snug text-navy">{p.levelName}</p>
            <h3 className="display mt-3 text-balance text-[1.625rem] leading-tight">{p.name}</h3>
            <p className="mt-2 text-balance text-[0.9375rem] leading-snug text-haze">{about[p.code]}</p>
            {/* The link covers the whole card. */}
            <a href={p.href} aria-label={`View program: ${p.name}`} className="mt-5 inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 font-semibold text-navy transition-colors after:absolute after:inset-0 group-hover:bg-gold">
              View program
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5 transition-transform duration-200 group-hover:translate-x-1"><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>
            </a>
          </li>
        ))}
      </ul>
      <div className="wrap mt-8 flex items-center gap-6">
        <span aria-hidden="true" className="relative h-1 grow overflow-hidden rounded-full bg-white/25"><span className="absolute inset-y-0 rounded-full bg-gold" style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }} /></span>
        <Arrows move={move} dark />
      </div>
    </section>
  );
}
