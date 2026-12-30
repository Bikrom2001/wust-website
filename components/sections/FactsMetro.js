import Image from "next/image";
import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import RollNumber from "@/components/ui/RollNumber";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

// The gold line on the 1264 × 420 map. The train follows the same path, set in the CSS as .metro-train.
const line = "M-60 142H300L356 198H624L680 142H930L986 198H1330";

function Map() {
  return (
    <svg viewBox="0 0 1264 420" aria-hidden="true" className="absolute inset-0 size-full max-xl:hidden">
      <path d="M560-40C500 90 700 170 640 290S700 400 690 470" fill="none" stroke="var(--color-mist)" strokeWidth="96" />
      <g fill="none" stroke="var(--color-line)" strokeWidth="8" strokeLinejoin="round" opacity="0.75">
        <path d="M325 460V250L635-60" /><path d="M957 460V250L1267-60" />
      </g>
      <path d={line} pathLength="1" className="metro-line" fill="none" stroke="var(--color-gold)" strokeWidth="16" strokeLinejoin="round" />
      <g className="metro-train">
        <rect x="-46" y="-15" width="92" height="30" rx="9" fill="var(--color-navy)" stroke="var(--color-white)" strokeWidth="3" />
        {[-34, -14, 6].map((x) => <rect key={x} x={x} y="-7" width="14" height="14" rx="3" fill="var(--color-white)" />)}
        <rect x="28" y="-7" width="11" height="14" rx="4" fill="var(--color-gold)" />
      </g>
    </svg>
  );
}

function Station({ x, y, sign, icon, photo, focus, href, figure, label, children }) {
  return (
    <li className="metro-stop" style={{ "--x": x, "--y": y }}>
      <a href={href} className="group flex items-center gap-4 xl:flex-col xl:gap-3 xl:text-center">
        <span className="zoom relative grid size-22 shrink-0 place-items-center overflow-hidden rounded-full border-[6px] border-navy bg-gold text-navy shadow-[0_0_0_4px_var(--color-white)] sm:size-28 xl:size-34">
          {photo ? <span className="absolute inset-0"><Photo stretch name={photo} focus={focus} sizes="136px" className="h-full" /></span> : <NavIcon name={icon} className="size-12 stroke-[1.5] sm:size-16" />}
        </span>
        <span className="min-w-0 md:max-xl:flex md:max-xl:items-center md:max-xl:gap-8">
          <span className="metro-sign md:max-xl:w-32!"><NavIcon name={icon} className="size-5 stroke-2" />{sign}</span>
          <span className="display mt-2 flex h-10 items-center text-[2.375rem] leading-none sm:h-14 sm:text-[3.25rem] md:max-xl:mt-0 md:max-xl:w-52 xl:mt-0 xl:justify-center xl:text-[3.5rem]">{figure}</span>
          <span className="mt-1 block text-balance font-semibold leading-snug sm:text-lg sm:leading-snug">
            {label} <NavIcon name="arrow" className="inline size-5 -translate-y-px stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-1 group-hover:translate-x-0.5" />
          </span>
        </span>
      </a>
      {children}
    </li>
  );
}

/** The facts as four stops on a Metro line, from the first day of class to life after graduation. */
export default function FactsMetro() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="wrap bg-mist py-6 lg:py-8">
      <InView className="metro">
        <Map />
        <span aria-hidden="true" className="metro-train-down xl:hidden" />
        <ul className="metro-stops">
          <Station x={165} y={142} sign="Start" icon="Events" href={links.calendar} figure={start ? format(start.date, { month: "short", day: "numeric" }) : "4"} label={start ? `${start.title} ${countdown(start.date, today()).toLowerCase()}` : "Starts a year"}>
            <Button href={links.apply} tone="brand" icon="arrow" className="grow-0! max-xl:ml-26 max-xl:mt-3 sm:max-xl:ml-32 xl:mx-auto xl:mt-3 xl:flex! xl:min-h-12! xl:w-fit">Apply now</Button>
          </Station>
          <Station x={490} y={198} sign="Learn" icon="people" photo="classroom" focus="40% 0%" href="https://wust.edu/faculty-members" figure={<RollNumber value="17:1" />} label="Students to each faculty member" />
          <Station x={805} y={142} sign="Graduate" icon="shield" photo="family" focus="46% 0%" href="#accreditation" label="Accredited by ACCSC, certified by SCHEV"
            figure={seals.map((s) => <span key={s.name} className="relative block h-full first:mr-3 first:w-24 last:w-10 sm:first:w-34 sm:last:w-14"><Image src={s.logo} alt="" fill sizes="136px" className="object-contain mix-blend-multiply" /></span>)} />
          <Station x={1106} y={198} sign="Connect" icon="cap" photo="commencement" focus="42% 80%" href="https://wust.edu/iaa" figure={<RollNumber value="4,500+" />} label="Alumni in the WUST network" />
        </ul>
      </InView>
    </section>
  );
}
