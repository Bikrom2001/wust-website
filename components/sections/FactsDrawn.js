import Image from "next/image";
import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import NavIcon from "@/components/ui/NavIcon";
import RollNumber from "@/components/ui/RollNumber";
import { links } from "@/data/site";
import { daysUntil, format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

// Three rows of students, back to front: 6 + 6 + 5 = 17.
const students = [[6, 24, 92, "var(--color-field)"], [6, 45, 134, "var(--color-haze)"], [5, 45, 176, "var(--color-white)"]]
  .flatMap(([count, x, y, fill]) => Array.from({ length: count }, (_, i) => ({ x: x + i * 42, y, fill })));

function Person({ x, y, scale = 1.25, fill, order }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <g className="person" style={{ "--order": order }} fill={fill} stroke="var(--color-primary-deep)" strokeWidth="2.5"><path d="M-16 1v-8a16 14 0 0 1 32 0v8z" /><circle cy="-31" r="9.500" /></g>
    </g>
  );
}

function Class() {
  return (
    <svg viewBox="0 0 370 178" preserveAspectRatio="xMinYMax meet" aria-hidden="true" className="h-full w-full">
      {students.map((s, i) => <Person key={i} {...s} order={i} />)}
      <Person x={325} y={176} scale={2.5} fill="var(--color-gold)" order={20} />
    </svg>
  );
}

/** 100 × 45 dots: exactly 4,500, one for each graduate. The gold ones draw a graduation cap. */
function Graduates() {
  return (
    <svg viewBox="0 0 100 45" preserveAspectRatio="xMinYMax meet" aria-hidden="true" className="h-full w-full">
      <defs>
        {[["dot", "var(--color-field)", 0.27], ["dot-gold", "var(--color-gold)", 0.4]].map(([id, fill, r]) => <pattern key={id} id={id} width="1" height="1" patternUnits="userSpaceOnUse"><circle cx="0.5" cy="0.5" r={r} fill={fill} /></pattern>)}
        <clipPath id="cap-shape"><path d="M50 3 84 17 50 31 16 17ZM31 25l19 8 19-8v11c-9 7-29 7-38 0ZM79 18h2v14h2v6h-6v-6h2Z" /></clipPath>
      </defs>
      <rect width="100" height="45" fill="url(#dot)" />
      <g clipPath="url(#cap-shape)"><rect width="100" height="45" fill="var(--color-primary-deep)" className="dots-in" /><rect width="100" height="45" fill="url(#dot-gold)" className="dots-in" /></g>
    </svg>
  );
}

function Medals() {
  return (
    <span aria-hidden="true" className="flex h-full gap-5 lg:justify-center lg:-mt-10 lg:h-[calc(100%+2.5rem)]">
      {seals.map((s) => (
        <span key={s.name} className="medal flex flex-col items-center">
          <span className="medal-ribbon w-9 grow" />
          <span className="relative -mt-2 grid size-32 shrink-0 place-items-center rounded-full border-[5px] border-gold bg-white xl:size-36"><span className="relative block size-24 xl:size-26"><Image src={s.logo} alt="" fill sizes="104px" className="object-contain" /></span></span>
        </span>
      ))}
    </span>
  );
}

const facts = [
  { art: <Class />, figure: "17:1", label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
  { art: <Graduates />, figure: "4,500+", label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
  { art: <Medals />, figure: "Accredited", label: "By ACCSC, and certified by SCHEV", href: "#accreditation" },
];

/** The facts drawn one by one: 17 students and their teacher, 4,500 graduates, two seals, and a square for every day until class. */
export default function FactsDrawn() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="on-dark wrap overflow-hidden bg-primary-deep pb-8 text-white">
      <InView as="ul" threshold={0.2} className="grid pb-8 lg:grid-cols-[1fr_1.12fr_1fr]">
        {facts.map((f) => (
          <li key={f.href} className="border-white/20 max-lg:border-b lg:border-l lg:first:border-0">
            <a href={f.href} className="fact-drawn group flex h-full flex-col pt-10 focus-visible:-outline-offset-4 max-lg:pb-7 lg:px-7 xl:px-9">
              <span className="block h-44 xl:h-48">{f.art}</span>
              <span className={`display mt-6 flex h-14 items-center leading-none ${/\d/.test(f.figure) ? "text-[3.5rem]" : "text-[2.5rem]"}`}>{/\d/.test(f.figure) ? <RollNumber value={f.figure} /> : f.figure}</span>
              <span className="mt-1.5 flex items-start justify-between gap-3 text-lg font-semibold leading-snug">
                {f.label}
                <NavIcon name="arrow" className="size-6 shrink-0 stroke-[2.25] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
              </span>
            </a>
          </li>
        ))}
      </InView>

      <InView className="flex flex-col gap-x-8 gap-y-5 rounded-2xl bg-gold p-5 text-navy sm:p-6 lg:flex-row lg:items-center lg:px-8">
        {start && <p className="display shrink-0 text-[2.5rem] leading-none xl:text-[3rem]">{format(start.date)}</p>}
        <div className="shrink-0">
          <h2 className="display-sm text-xl leading-tight">{start ? start.title : "Four starts a year"}</h2>
          <p className="leading-snug">{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link decoration-navy!">See the calendar</a></p>
        </div>
        {start && (
          <span aria-hidden="true" className="flex min-w-0 grow flex-wrap content-center gap-1.5">
            {Array.from({ length: daysUntil(start.date) }, (_, i) => <span key={i} className="day size-4 rounded-[0.1875rem] bg-navy" style={{ "--order": i }} />)}
            <span className="day grid size-4 place-items-center rounded-[0.1875rem] bg-white" style={{ "--order": daysUntil(start.date) }}><span className="size-1.5 rounded-full bg-navy" /></span>
          </span>
        )}
        <Button href={links.apply} tone="brand" icon="arrow" className="shrink-0 [--sweep-color:var(--color-white)]">Apply now</Button>
      </InView>
    </section>
  );
}
