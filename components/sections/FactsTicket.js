import Image from "next/image";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import RollNumber from "@/components/ui/RollNumber";
import { accreditation } from "@/data/accreditation";
import { events } from "@/data/events";
import { links } from "@/data/site";
import { format, today, upcoming } from "@/lib/dates";
import { countdown } from "@/lib/events";

const seals = ["ACCSC", "SCHEV"].map((id) => accreditation.find((a) => a.name.startsWith(id)));

const facts = [
  { icon: "people", figure: <RollNumber value="17:1" />, label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
  { icon: "cap", figure: <RollNumber value="4,500+" />, label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
  {
    icon: "shield", label: "Accredited by ACCSC, certified by SCHEV", href: "#accreditation",
    figure: (
      <span className="flex h-full w-fit items-center gap-2 rounded-lg bg-white px-2 py-1.5 min-[24rem]:gap-2.5 min-[24rem]:px-2.5 xl:gap-3 xl:px-3">
        {seals.map((s) => <span key={s.name} className="relative block h-full first:w-14 last:w-7 min-[24rem]:first:w-16 min-[24rem]:last:w-8 xl:first:w-24 xl:last:w-12"><Image src={s.logo} alt="" fill sizes="96px" className="object-contain" /></span>)}
      </span>
    ),
  },
];

/** The facts as one admission ticket: graduates and figures on the ticket, the next first day of class on the part that tears off. */
export default function FactsTicket() {
  // The date moves on by itself. Once data/events.js runs out of dates, the stub says how often classes start.
  const start = upcoming(events).find((e) => e.kind === "classes" && e.short === "Classes begin");

  return (
    <section aria-label="WUST at a glance" className="wrap bg-mist py-6 lg:py-8">
      <div className="ticket flex flex-col lg:min-h-[23rem] lg:flex-row">
        <div className="ticket-body on-dark group/photo relative isolate flex grow flex-col justify-end overflow-hidden rounded-2xl bg-navy pt-44 text-white lg:pt-32">
          <div className="absolute inset-x-0 top-0 -z-10 h-56 sm:h-full"><Photo stretch name="commencement" focus="50% 100%" sizes="(min-width: 64rem) 75vw, 100vw" className="h-full" /></div>
          <div aria-hidden="true" className="ticket-shade absolute inset-0 -z-10" />
          <ul className="grid px-5 pb-3 sm:grid-cols-3 sm:px-0 sm:pb-6 lg:pb-7">
            {facts.map((f) => (
              <li key={f.href} className="border-white/25 max-sm:border-t max-sm:first:border-0 sm:border-l sm:first:border-0">
                <a href={f.href} className="group flex h-full items-center gap-3 py-4 min-[24rem]:gap-4 focus-visible:-outline-offset-2 sm:flex-col sm:items-start sm:gap-0 sm:px-5 sm:py-0 xl:px-7">
                  <NavIcon name={f.icon} className="mb-2.5 size-8 stroke-[1.5] text-gold max-sm:hidden" />
                  <span className="display flex h-10 w-26 items-center shrink-0 text-[2.125rem] leading-none min-[24rem]:h-11 min-[24rem]:w-32 min-[24rem]:text-[2.625rem] sm:h-12 sm:w-auto sm:text-[3rem] xl:h-16 xl:text-[4rem]">{f.figure}</span>
                  <span className="flex min-w-0 grow items-center justify-between gap-3 text-balance text-base font-semibold leading-snug sm:mt-2.5 sm:w-full sm:items-start xl:text-lg xl:leading-snug">
                    {f.label}
                    <NavIcon name="arrow" className="size-5 shrink-0 stroke-[2.25] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold sm:mt-0.5" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="ticket-stub flex shrink-0 flex-col justify-between gap-5 rounded-2xl bg-gold p-6 text-navy lg:w-72 lg:p-7 lg:pl-9 xl:w-80">
          {start ? (
            <div>
              <p className="flex items-center justify-between text-[0.9375rem] font-bold uppercase tracking-[0.06em]">{format(start.date, { month: "long" })}<NavIcon name="Events" className="size-7 stroke-[1.75]" /></p>
              <p className="display mt-1 text-[8rem] leading-[0.95] lg:text-[9.5rem]"><RollNumber value={format(start.date, { day: "numeric" })} /></p>
            </div>
          ) : <NavIcon name="Events" className="size-16 stroke-[1.25]" />}
          <div>
            <h2 className="display text-2xl leading-tight">{start ? start.title : "Four starts a year"}</h2>
            <p className="mt-0.5">{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link decoration-navy!">See the calendar</a></p>
            <Button href={links.apply} tone="brand" icon="arrow" className="mt-4 w-full [--sweep-color:var(--color-white)]">Apply now</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
