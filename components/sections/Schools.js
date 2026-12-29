"use client";

import { useRef, useState } from "react";
import Photo from "@/components/ui/Photo";
import { levels, schools } from "@/data/programs";

const levelName = Object.fromEntries(levels.map((l) => [l.id, l.label]));
const all = schools.flatMap((s) => s.programs);
const order = levels.map((l) => l.id);
const featured = all.filter((p) => p.featured).sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));

const capitalize = (text) => text.replace(/^./, (c) => c.toUpperCase());

function Arrow({ back = false }) {
  return (
    <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${back ? "rotate-180" : ""}`}>
      <path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" />
    </svg>
  );
}

/** On desktop a closed panel is a tall button; on smaller screens every panel is an open slide. */
function ProgramPanel({ program, open, onOpen }) {
  const { name, featured: label, image, focus, level, details = [], f1Closed, href } = program;
  const link = useRef(null);
  const show = () => {
    onOpen();
    // The button disappears once its panel opens, so hand focus to the link inside.
    requestAnimationFrame(() => link.current?.focus({ preventScroll: true }));
  };

  return (
    <li
      data-open={open}
      onMouseEnter={onOpen}
      className="panel on-dark relative flex w-[80vw] max-w-88 shrink-0 snap-start flex-col overflow-hidden rounded-card bg-navy text-white lg:h-[35rem] lg:w-auto lg:max-w-none lg:shrink"
    >
      {/* Below desktop the photo sits above the text; on desktop it fills the panel. */}
      <div className="h-56 shrink-0 lg:absolute lg:inset-0 lg:h-auto">
        <Photo name={image} focus={focus} stretch sizes="(min-width: 1024px) 840px, 700px" className="h-full" />
      </div>
      <div className="panel-shade absolute inset-0 hidden lg:block" />

      <div className="panel-body flex grow flex-col items-start p-6 lg:absolute lg:bottom-0 lg:left-0 lg:p-8 xl:p-9">
        <p className="rounded-md bg-gold px-3 py-1 text-[0.9375rem] font-semibold leading-snug text-navy">{levelName[level]}</p>
        <h3 className="display mt-3 text-[1.5rem] leading-tight lg:text-[1.75rem] xl:text-[2.25rem]">{name}</h3>
        <p className="mt-2.5 leading-snug xl:text-lg xl:leading-snug">{capitalize(details.slice(0, 4).join(", "))}{details.length > 4 && ` and ${details.length - 4} more`}</p>
        {f1Closed && <p className="mt-2 text-[0.9375rem] text-haze">Not open to F-1 students at this time</p>}
        <div aria-hidden="true" className="h-5 lg:hidden" />
        <a ref={link} href={href} aria-label={`View program: ${name}`} className="mt-auto inline-flex min-h-12 items-center gap-2 rounded-lg bg-white px-5 font-semibold text-navy transition-colors hover:bg-gold lg:mt-6">
          View program
          <Arrow />
        </a>
      </div>

      {!open && (
        <button type="button" onClick={show} aria-label={`Show ${name}`} className="absolute inset-0 hidden items-end justify-center pb-7 focus-visible:-outline-offset-4 lg:flex">
          <span className="display-sm rotate-180 text-[1.375rem] leading-none [writing-mode:vertical-rl]">{label}</span>
        </button>
      )}
    </li>
  );
}

export default function Schools() {
  const [active, setActive] = useState(0);
  const slider = useRef(null);

  const move = (step) => {
    if (window.matchMedia("(min-width: 64rem)").matches) {
      setActive((i) => (i + step + featured.length) % featured.length);
      return;
    }
    const el = slider.current;
    const max = el.scrollWidth - el.clientWidth;
    const slide = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const atEdge = step > 0 ? el.scrollLeft > max - 4 : el.scrollLeft < 4;
    el.scrollTo({ left: atEdge ? (step > 0 ? 0 : max) : el.scrollLeft + step * slide });
  };

  return (
    <section id="programs" aria-labelledby="programs-title" className="band overflow-hidden">
      <div className="wrap flex items-end justify-between gap-6">
        <div>
          <h2 id="programs-title" className="display text-title">Find your program</h2>
          <p className="mt-3 max-w-[46ch] text-lg leading-relaxed text-slate">Bachelor’s and master’s degrees in business and technology.</p>
        </div>
        <div className="flex shrink-0 gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous program" className="grid size-12 place-items-center rounded-full border border-line text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white"><Arrow back /></button>
          <button type="button" onClick={() => move(1)} aria-label="Next program" className="grid size-12 place-items-center rounded-full border border-line text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white"><Arrow /></button>
        </div>
      </div>

      <ul ref={slider} className="slider wrap mt-8 flex snap-x snap-mandatory scroll-px-(--gutter) gap-3 overflow-x-auto scroll-smooth lg:mt-10 lg:overflow-visible">
        {featured.map((p, i) => <ProgramPanel key={p.code} program={p} open={i === active} onOpen={() => setActive(i)} />)}
      </ul>
    </section>
  );
}
