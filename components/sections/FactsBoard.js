import Image from "next/image";
import Button from "@/components/ui/Button";
import FlapText from "@/components/ui/FlapText";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

/** The facts as a departure board: split-flap figures, one line each, beside the building they lead to. */
export default function FactsBoard() {
  const start = nextStart();
  const rows = [
    start
      ? { icon: "Events", figure: format(start.date, { month: "short", day: "numeric" }), label: start.title, note: countdown(start.date, today()), href: links.calendar }
      : { icon: "Events", figure: "4", label: "Starts a year", href: links.calendar },
    { icon: "people", figure: "17:1", label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
    { icon: "cap", figure: "4,500+", label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
    { icon: "shield", figure: "ACCSC", label: "Accredited by ACCSC, certified by SCHEV", logos: true, href: "#accreditation" },
  ];

  return (
    <section aria-label="WUST at a glance" className="wrap bg-mist py-6 lg:py-8">
      <div className="on-dark grid overflow-hidden rounded-2xl bg-primary-deep text-white lg:grid-cols-[1fr_19rem] xl:grid-cols-[1fr_22rem]">
        <ul className="divide-y divide-white/15 py-2">
          {rows.map((r) => (
            <li key={r.href}>
              <a href={r.href} className="board-row group relative grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2.5 px-4 py-4 transition-colors duration-200 focus-visible:-outline-offset-4 sm:px-6 md:grid-cols-[auto_auto_1fr_auto] md:gap-x-5 md:py-3.5">
                <NavIcon name={r.icon} className="size-8 stroke-[1.5] text-gold max-md:hidden" />
                <span className="text-[2.25rem] min-[24rem]:text-[2.75rem] xl:text-[3.25rem]"><FlapText value={r.figure} size={6} /></span>
                <span className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 max-md:order-last max-md:col-span-2">
                  <span className="text-balance text-lg font-semibold leading-snug xl:text-xl xl:leading-snug">{r.label}</span>
                  {r.note && <span className="rounded-md bg-gold px-2.5 py-1 text-base font-bold leading-tight text-navy">{r.note}</span>}
                  {r.logos && <span className="flex h-11 items-center gap-2.5 rounded-md bg-white px-2.5 py-1.5">{seals.map((s) => <span key={s.name} className="relative block h-full first:w-20 last:w-8"><Image src={s.logo} alt="" fill sizes="80px" className="object-contain" /></span>)}</span>}
                </span>
                <NavIcon name="arrow" className="size-6 stroke-[2.25] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
              </a>
            </li>
          ))}
        </ul>
        <div className="group relative isolate flex min-h-72 flex-col justify-end p-5 sm:p-6">
          <div className="zoom absolute inset-0 -z-10 overflow-hidden"><Photo stretch name="building" focus="0% 30%" sizes="(min-width: 64rem) 22rem, 100vw" className="h-full" /></div>
          <div aria-hidden="true" className="board-shade absolute inset-0 -z-10" />
          <p className="flex items-start gap-2.5 text-lg font-semibold leading-snug"><NavIcon name="route" className="size-7 shrink-0 stroke-[1.75] text-gold" />2900 Eisenhower Avenue, Alexandria, Virginia</p>
          <Button href={links.apply} tone="gold" icon="arrow" className="mt-4 w-full grow-0!">Apply now</Button>
        </div>
      </div>
    </section>
  );
}
