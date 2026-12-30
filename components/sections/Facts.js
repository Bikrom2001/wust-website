import Image from "next/image";
import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import RollNumber from "@/components/ui/RollNumber";
import { links } from "@/data/site";
import { daysUntil, format } from "@/lib/dates";
import { nextStart, seals } from "@/lib/facts";

const tile = "fact-tile group relative isolate flex overflow-hidden rounded-2xl";
const QUARTER = 91; // days from one start to the next, roughly: a full turn of the countdown ring

function Corner({ className }) {
  return (
    <span className={`absolute right-4 top-4 grid size-10 place-items-center rounded-lg transition-colors duration-200 ${className}`}>
      <NavIcon name="arrow" className="size-5 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
}

/** A ring that fills up as the first day of class comes closer. */
function Countdown({ days }) {
  const gone = Math.max(4, Math.min(100, Math.round((1 - days / QUARTER) * 100)));
  return (
    <p className="relative grid size-30 shrink-0 place-items-center text-center lg:size-32">
      <svg viewBox="0 0 100 100" aria-hidden="true" className="absolute inset-0 size-full -rotate-90">
        <circle cx="50" cy="50" r="45" fill="none" stroke="rgb(255 255 255 / 0.16)" strokeWidth="6" />
        <circle cx="50" cy="50" r="45" pathLength="100" className="fact-ring" style={{ "--gone": gone }} fill="none" stroke="var(--color-gold)" strokeWidth="6" strokeLinecap="round" />
      </svg>
      {days > 0
        ? <span className="leading-tight"><span className="display block text-[2.5rem] leading-none"><RollNumber value={String(days)} /></span> <span className="text-[0.9375rem] font-semibold text-haze">{days === 1 ? "day" : "days"} to go</span></span>
        : <span className="display text-2xl">Today</span>}
    </p>
  );
}

/** Seventeen students and, in gold, their teacher. */
function Ratio() {
  return (
    <svg viewBox="0 0 324 22" aria-hidden="true" className="mt-4 w-full max-w-88">
      {Array.from({ length: 18 }, (_, i) => (
        <g key={i} transform={`translate(${i * 18 + (i === 17 ? 4 : 0)} 0)`}>
          <g className="fact-person" style={{ "--order": i }} fill={i === 17 ? "var(--color-gold)" : "var(--color-white)"}><circle cx="7" cy="5" r="4.5" /><path d="M0 22v-4a7 6.500 0 0 1 14 0v4z" /></g>
        </g>
      ))}
    </svg>
  );
}

const leaves = [[22, 62, 62], [14, 53, 40], [9, 42, 20], [8, 30, 4], [11, 18, -14], [18, 8, -34]];

function Laurel({ flip }) {
  return (
    <svg viewBox="0 0 34 72" aria-hidden="true" className={`h-full w-auto shrink-0 text-gold ${flip ? "-scale-x-100" : ""}`} fill="currentColor">
      <path d="M31 69C14 62 5 40 19 6" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" />
      {leaves.map(([x, y, turn]) => <g key={y}><ellipse cx={x - 4} cy={y} rx="3" ry="6.500" transform={`rotate(${turn - 60} ${x - 4} ${y})`} /><ellipse cx={x + 7} cy={y - 3} rx="2.750" ry="6" transform={`rotate(${turn + 40 - 60 + 60} ${x + 7} ${y - 3})`} /></g>)}
    </svg>
  );
}

/** Four facts a new visitor wants first, right under the banner: when classes start, who teaches, who came before, and who accredits. */
export default function Facts() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="wrap bg-mist py-10 lg:py-16">
      <InView as="ul" threshold={0.2} className="facts grid grid-cols-1 gap-3 sm:grid-cols-2 xl:h-[25rem] xl:grid-cols-[1.2fr_1.5fr_1.1fr] xl:grid-rows-2 lg:gap-4">
        <li className={`${tile} fact-start on-dark flex-col justify-between gap-6 bg-navy p-6 text-white xl:row-span-2 lg:p-7`}>
          {start ? (
            <div className="flex items-center justify-between gap-4">
              <p className="fact-page relative w-30 rounded-xl bg-white text-center text-navy lg:w-34">
                <span className="block rounded-t-xl bg-gold pb-1.5 pt-2.5 text-[0.9375rem] font-bold uppercase tracking-[0.08em]">{format(start.date, { month: "long" })}</span>
                <span className="display block pb-2.5 pt-1.5 text-[4.25rem] leading-none lg:text-[5rem]"><RollNumber value={format(start.date, { day: "numeric" })} /></span>
              </p>
              <Countdown days={daysUntil(start.date)} />
            </div>
          ) : <NavIcon name="Events" className="size-20 stroke-1 text-gold" />}
          <div>
            <h2 className="display text-[1.75rem] leading-tight">{start ? start.title : "Four starts a year"}</h2>
            <p className="mt-1"><a href={links.calendar} className="link">See the calendar</a></p>
            <Button href={links.apply} tone="gold" icon="arrow" className="mt-5 w-full">Apply now</Button>
          </div>
        </li>

        <li className="grid xl:row-span-2">
          <a href="https://wust.edu/faculty-members" className={`${tile} on-dark min-h-88 flex-col justify-end bg-navy p-6 text-white focus-visible:-outline-offset-4 xl:min-h-0 lg:p-7`}>
            <div className="zoom absolute inset-0 -z-10"><Photo stretch name="classroom" focus="12% 0%" sizes="(min-width: 64rem) 40vw, 100vw" className="h-full" /></div>
            <div aria-hidden="true" className="fact-shade absolute inset-0 -z-10" />
            <Corner className="bg-white text-navy group-hover:bg-gold" />
            <p className="display text-[5rem] leading-none lg:text-[6.5rem]"><RollNumber value="17:1" /></p>
            <p className="mt-1 text-xl font-semibold">Students to each faculty member</p>
            <Ratio />
          </a>
        </li>

        <li className="grid">
          <a href="https://wust.edu/iaa" className={`${tile} min-h-46 flex-col justify-end bg-gold p-6 text-navy xl:min-h-0`}>
            <div className="fact-grads zoom absolute inset-y-0 right-0 -z-10 w-1/2"><Photo stretch name="commencement" focus="60% 78%" sizes="(min-width: 64rem) 20vw, 62vw" className="h-full" /></div>
            <Corner className="bg-navy text-white group-hover:bg-white group-hover:text-navy" />
            <p className="display text-[2.75rem] leading-none min-[24rem]:text-[3.25rem] xl:text-[3.5rem]"><RollNumber value="4,500+" /></p>
            <p className="mt-1.5 max-w-[9rem] text-lg font-semibold leading-snug">Alumni in the WUST network</p>
          </a>
        </li>

        <li className="grid">
          <a href="#accreditation" className={`${tile} min-h-46 flex-col justify-between gap-3 bg-white p-6 xl:min-h-0`}>
            <Corner className="bg-mist group-hover:bg-navy group-hover:text-white" />
            <span className="flex h-18 items-center gap-2.5 pr-11">
              <Laurel />
              {seals.map((s, i) => <span key={s.name} className={`relative block h-13 ${i ? "w-12" : "w-22 xl:w-25"}`}><Image src={s.logo} alt="" fill sizes="104px" className="object-contain" /></span>)}
              <Laurel flip />
            </span>
            <span className="block">
              <span className="display block text-2xl leading-tight">Accredited by ACCSC</span>
              <span className="mt-0.5 block text-slate">Certified to operate by SCHEV</span>
            </span>
          </a>
        </li>
      </InView>
    </section>
  );
}
