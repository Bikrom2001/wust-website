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

const prints = [
  { photo: "classroom", focus: "32% 0%", figure: <RollNumber value="17:1" />, label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
  { photo: "commencement", focus: "62% 80%", figure: <RollNumber value="4,500+" />, label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
  {
    photo: "building", focus: "12% 40%", label: "Accredited by ACCSC, certified by SCHEV", href: "#accreditation",
    figure: seals.map((s) => <span key={s.name} className="relative block h-full first:mr-2 first:w-16 last:w-8 sm:first:mr-4 sm:first:w-28 sm:last:w-12"><Image src={s.logo} alt="" fill sizes="112px" className="object-contain object-left" /></span>),
  },
];

/** A month as a wall calendar sheet, with the given day circled. */
function Month({ iso }) {
  const [year, month, day] = iso.split("-").map(Number);
  const blanks = new Date(Date.UTC(year, month - 1, 1)).getUTCDay();
  const days = new Date(Date.UTC(year, month, 0)).getUTCDate();
  return (
    <div aria-hidden="true" className="grid grid-cols-7 text-center text-xs font-medium leading-6 max-[24rem]:-mx-1.5 min-[24rem]:text-[0.8125rem] sm:text-[0.9375rem] sm:leading-7">
      {[..."SMTWTFS"].map((d, i) => <span key={i} className="font-bold">{d}</span>)}
      {Array.from({ length: days }, (_, i) => (
        <span key={i} style={i ? undefined : { gridColumnStart: blanks + 1 }} className={i + 1 === day ? "relative z-0 font-extrabold" : "text-slate"}>
          {i + 1 === day && <span className="absolute left-1/2 top-1/2 -z-10 size-5 -translate-1/2 min-[24rem]:size-6 rounded-full bg-gold sm:size-9" />}{i + 1}
        </span>
      ))}
    </div>
  );
}

const sheet = "flex h-full flex-col bg-white p-2.5 shadow-[0_1.25rem_2rem_-1rem_rgb(23_38_79/0.45),0_0_0_1px_rgb(23_38_79/0.05)] sm:p-3.5";

/** The facts as prints pegged to a line, next to the calendar sheet of the month classes start. */
export default function FactsLine() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="wrap overflow-hidden bg-mist pb-12 pt-10">
      <InView className="relative">
        <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-x-0 top-0 h-10 w-full overflow-visible max-lg:hidden"><path d="M-10 -17.600Q50 97.600 110 -17.600" fill="none" stroke="var(--color-navy)" strokeWidth="2" vectorEffect="non-scaling-stroke" /></svg>
        <ul className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-6 lg:grid-cols-4">
          <li className="print">
            <div className={sheet}>
              {start ? (
                <>
                  <p className="-mx-2.5 -mt-2.5 mb-2 bg-navy px-3 pb-2 pt-5 text-center text-base font-bold text-white sm:-mx-3.5 sm:-mt-3.5 sm:text-lg">{format(start.date, { month: "long", year: "numeric" })}</p>
                  <Month iso={start.date} />
                </>
              ) : <NavIcon name="Events" className="mx-auto my-8 size-20 stroke-1" />}
              <div className="mt-auto pt-3">
                <h2 className="display-sm text-lg leading-tight sm:text-[1.375rem]">{start ? `${start.title} ${format(start.date)}` : "Four starts a year"}</h2>
                <p className="mt-1 text-[0.9375rem] leading-snug text-slate sm:text-base">{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link text-navy">See the calendar</a></p>
                <Button href={links.apply} tone="brand" icon="arrow" className="mt-3 w-full whitespace-nowrap max-[24rem]:gap-1! max-[24rem]:px-1!">Apply now</Button>
              </div>
            </div>
          </li>
          {prints.map((p) => (
            <li key={p.href} className="print">
              <a href={p.href} className={`group ${sheet}`}>
                <div className="zoom relative min-h-36 grow lg:min-h-52"><div className="absolute inset-0"><Photo stretch name={p.photo} focus={p.focus} sizes="(min-width: 64rem) 25vw, 50vw" className="h-full" /></div></div>
                <span className="display mt-3 flex h-9 items-center text-[2rem] leading-none sm:h-14 sm:text-[3.5rem]">{p.figure}</span>
                <span className="mt-1.5 flex items-start justify-between gap-2 text-[0.9375rem] font-semibold leading-snug sm:text-lg sm:leading-snug">
                  {p.label}
                  <NavIcon name="arrow" className="mt-0.5 size-5 shrink-0 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 max-sm:hidden" />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </InView>
    </section>
  );
}
