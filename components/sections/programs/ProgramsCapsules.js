"use client";

import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { bigTitle, featured, intro } from "./shared";
import { Arrows, useSlider } from "./slider";

/** Tall rounded photos hung at two heights, with every name in view. Pointing at one shows what it covers. */
export default function ProgramsCapsules() {
  const { ref, move } = useSlider();

  return (
    <section aria-labelledby="programs-capsules" className="band overflow-hidden bg-white">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 id="programs-capsules" className={bigTitle}>Find Your Program</h2>
          <p className="mt-3 text-lg text-slate">{intro}</p>
        </div>
        <Arrows move={move} className="max-sm:hidden xl:hidden" />
      </div>
      <ul ref={ref} className="slider wrap flex snap-x scroll-px-(--gutter) gap-4 overflow-x-auto scroll-smooth pb-4 pt-9 xl:gap-5">
        {featured.map((p) => (
          <li key={p.code} className="capsule w-44 shrink-0 snap-start sm:w-48 xl:w-auto xl:flex-1">
            <a href={p.href} className="group block text-center">
              <span className="capsule-photo zoom">
                <Photo stretch name={p.image} focus={p.focus} sizes="(min-width: 80rem) 200px, 192px" className="h-full" imageClass="min-w-full" />
                <span className="capsule-topics">{p.topics.slice(0, 3).map((t) => <span key={t}>{t}</span>)}</span>
                <span className="absolute inset-x-0 bottom-4 mx-auto grid size-13 place-items-center rounded-full bg-white text-navy transition-colors duration-200 group-hover:bg-gold"><NavIcon name="arrow" className="size-6 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
              </span>
              <span className="mt-4 block font-semibold text-slate">{p.levelName}</span>
              <span className="display-sm block text-balance text-xl leading-tight">{p.short}</span>
              {p.f1Closed && <span className="mt-1 block text-[0.9375rem] leading-snug text-slate">Not open to F-1 students at this time</span>}
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
