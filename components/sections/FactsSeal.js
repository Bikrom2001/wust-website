import Image from "next/image";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import RollNumber from "@/components/ui/RollNumber";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

function Fact({ icon, label, href, children }) {
  return (
    <a href={href} className="seal-fact group flex h-full flex-col">
      <span className="grid size-11 place-items-center rounded-lg bg-navy text-white transition-colors duration-200 group-hover:bg-gold group-hover:text-navy lg:size-12"><NavIcon name={icon} className="size-6 stroke-[1.75] lg:size-7" /></span>
      <span className="display mt-3 flex h-11 items-center text-[2.25rem] leading-none min-[24rem]:text-[2.625rem] lg:h-16 lg:text-[3.5rem] xl:text-[4rem]">{children}</span>
      <span className="mt-1.5 text-balance text-base font-semibold leading-snug lg:text-lg lg:leading-snug">
        {label} <NavIcon name="arrow" className="inline size-5 -translate-y-px stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-0.5" />
      </span>
    </a>
  );
}

/** The facts on both sides of a round photo, framed like the university's seal, with its name turning slowly around the edge. */
export default function FactsSeal() {
  const start = nextStart();
  const left = countdown(start?.date ?? today(), today()).toLowerCase();

  return (
    <section aria-label="WUST at a glance" className="wrap overflow-hidden bg-mist py-8 lg:py-9">
      <div className="grid items-center gap-x-8 gap-y-8 lg:grid-cols-[1fr_24rem_1fr] xl:grid-cols-[1fr_26rem_1fr] xl:gap-x-14">
        <div className="relative mx-auto size-72 lg:order-2 lg:size-96 xl:size-104">
          <svg viewBox="0 0 400 400" aria-hidden="true" className="seal-ring absolute inset-0 size-full">
            <circle cx="200" cy="200" r="200" fill="var(--color-navy)" />
            <circle cx="200" cy="200" r="194" fill="none" stroke="var(--color-gold)" strokeWidth="2.5" />
            <path id="seal-path" d="M200 29a171 171 0 1 1-.01 0" fill="none" />
            <text fill="var(--color-white)" fontSize="21" fontWeight="650"><textPath href="#seal-path" textLength="1062" lengthAdjust="spacing">WASHINGTON UNIVERSITY OF SCIENCE AND TECHNOLOGY ★ ALEXANDRIA, VIRGINIA ★ </textPath></text>
          </svg>
          <div className="absolute inset-[10.5%] overflow-hidden rounded-full border-[3px] border-gold"><Photo stretch name="commencement" focus="57% 80%" sizes="26rem" className="h-full" /></div>
          <a href={links.apply} className="seal-apply group absolute -bottom-1 -right-1 grid size-28 place-items-center rounded-full border-4 border-mist bg-gold text-center text-navy transition duration-300 hover:scale-105 hover:bg-navy hover:text-white lg:bottom-1 lg:right-1 lg:size-32">
            <span className="text-base font-bold uppercase leading-tight tracking-[0.04em] lg:text-lg lg:leading-tight">Apply<br />now<NavIcon name="arrow" className="mx-auto mt-0.5 size-6 stroke-[2.5] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /></span>
          </a>
        </div>
        <ul className="contents">
          <li className="contents">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 lg:order-1 lg:grid-cols-1 lg:gap-y-9 lg:text-right lg:[&_.seal-fact]:items-end">
              <li><Fact icon="Events" label={start ? `${start.title} ${left}` : "Starts a year"} href={links.calendar}>{start ? format(start.date, { month: "short", day: "numeric" }) : "4"}</Fact></li>
              <li><Fact icon="people" label="Students to each faculty member" href="https://wust.edu/faculty-members"><RollNumber value="17:1" /></Fact></li>
            </ul>
          </li>
          <li className="contents">
            <ul className="grid grid-cols-2 gap-x-5 gap-y-8 lg:order-3 lg:grid-cols-1 lg:gap-y-9">
              <li><Fact icon="cap" label="Alumni in the WUST network" href="https://wust.edu/iaa"><RollNumber value="4,500+" /></Fact></li>
              <li>
                <Fact icon="shield" label="Accredited by ACCSC, certified by SCHEV" href="#accreditation">
                  {seals.map((s) => <span key={s.name} className="relative block h-10 first:mr-2.5 first:w-22 last:w-10 lg:h-14 lg:first:mr-4 lg:first:w-36 lg:last:w-14"><Image src={s.logo} alt="" fill sizes="144px" className="object-contain mix-blend-multiply" /></span>)}
                </Fact>
              </li>
            </ul>
          </li>
        </ul>
      </div>
    </section>
  );
}
