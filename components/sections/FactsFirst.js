import Image from "next/image";
import Button from "@/components/ui/Button";
import CountUp from "@/components/ui/CountUp";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { accreditation } from "@/data/accreditation";
import { events } from "@/data/events";
import { links } from "@/data/site";
import { format, today, upcoming } from "@/lib/dates";
import { countdown } from "@/lib/events";

const seals = ["ACCSC", "SCHEV"].map((id) => accreditation.find((a) => a.name.startsWith(id)));
const tile = "group relative isolate flex overflow-hidden rounded-2xl";

function Corner({ className }) {
  return (
    <span className={`absolute right-4 top-4 grid size-10 place-items-center rounded-lg transition-colors duration-200 ${className}`}>
      <NavIcon name="arrow" className="size-5 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </span>
  );
}

/** Four facts a new visitor wants first, right under the banner: when classes start, who teaches, who came before, and who accredits. */
export default function FactsFirst() {
  // The next first day of class moves on by itself. Once data/events.js runs out of dates, the tile says how often classes start.
  const start = upcoming(events).find((e) => e.kind === "classes" && e.short === "Classes begin");

  return (
    <section aria-label="WUST at a glance" className="wrap bg-mist py-6 lg:py-8">
      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:h-[24rem] lg:grid-cols-[1.2fr_1.5fr_1.1fr] lg:grid-rows-2">
        <li className={`${tile} on-dark flex-col justify-between gap-6 bg-navy p-6 text-white lg:row-span-2 lg:p-7`}>
          <NavIcon name="Events" className="absolute -right-12 -top-10 -z-10 size-64 rotate-12 stroke-[0.5] opacity-15" />
          {start && (
            <p className="w-32 overflow-hidden rounded-xl bg-white text-center text-navy shadow-[0_1rem_2rem_-0.75rem_rgb(0_0_0/0.6)] lg:w-36">
              <span className="block bg-gold py-1.5 text-[0.9375rem] font-bold uppercase tracking-[0.1em]">{format(start.date, { month: "long" })}</span>
              <span className="display block pb-2.5 pt-1.5 text-[4.5rem] leading-none lg:text-[5.25rem]">{format(start.date, { day: "numeric" })}</span>
            </p>
          )}
          <div>
            <h2 className="display text-[1.75rem] leading-tight">{start ? start.title : "Four starts a year"}</h2>
            <p className="mt-1 text-haze">{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link text-white">See the calendar</a></p>
            <Button href={links.apply} tone="gold" icon="arrow" className="mt-5 w-full">Apply now</Button>
          </div>
        </li>

        <li className="lg:row-span-2">
          <a href="https://wust.edu/faculty-members" className={`${tile} on-dark h-full min-h-80 flex-col justify-end bg-navy p-6 text-white focus-visible:-outline-offset-4 lg:p-7`}>
            <div className="zoom absolute inset-0 -z-10"><Photo stretch name="classroom" focus="12% 0%" sizes="(min-width: 64rem) 40vw, 100vw" className="h-full" /></div>
            <div aria-hidden="true" className="panel-shade absolute inset-0 -z-10" />
            <Corner className="bg-navy/60 group-hover:bg-gold group-hover:text-navy" />
            <p className="display text-[5rem] leading-none lg:text-[6.5rem]"><CountUp to={17} />:1</p>
            <p className="mt-1 text-xl font-semibold">Students to each faculty member</p>
          </a>
        </li>

        <li>
          <a href="https://wust.edu/iaa" className={`${tile} h-full min-h-44 flex-col justify-end bg-gold p-6 text-navy`}>
            <NavIcon name="cap" className="absolute -right-8 -top-6 -z-10 size-48 -rotate-12 stroke-[0.7] opacity-25 transition-transform duration-700 group-hover:-rotate-6 group-hover:scale-110" />
            <Corner className="bg-navy text-white" />
            <p className="display text-[3.5rem] leading-none"><CountUp to={4500} />+</p>
            <p className="mt-1.5 text-lg font-semibold">Alumni in the WUST network</p>
          </a>
        </li>

        <li>
          <a href="#accreditation" className={`${tile} h-full min-h-44 flex-col justify-between gap-4 bg-white p-6`}>
            <Corner className="bg-mist group-hover:bg-navy group-hover:text-white" />
            <span className="flex h-16 items-center gap-3 pr-12 min-[24rem]:gap-5">
              {seals.map((s) => <span key={s.name} className="relative block h-full first:w-24 last:w-16 min-[24rem]:first:w-32"><Image src={s.logo} alt="" fill sizes="160px" className="object-contain object-left" /></span>)}
            </span>
            <span className="block">
              <span className="display block text-2xl leading-tight">Accredited by ACCSC</span>
              <span className="mt-0.5 block text-slate">Certified to operate by SCHEV</span>
            </span>
          </a>
        </li>
      </ul>
    </section>
  );
}
