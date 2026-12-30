import Image from "next/image";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import RollNumber from "@/components/ui/RollNumber";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

const slices = [
  { photo: "classroom", focus: "30% 0%", figure: "17:1", label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
  { photo: "commencement", focus: "58% 80%", figure: "4,500+", label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
  { label: "Accredited by ACCSC, certified by SCHEV", href: "#accreditation" },
];

/** The facts as slanted slices across the whole screen. The one under the pointer opens wider. */
export default function FactsSlices() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="overflow-hidden bg-white py-3">
      <ul className="slices">
        <li className="slice bg-gold text-navy">
          <div className="slice-body">
            {start ? (
              <p className="flex items-end gap-4 lg:block">
                <span className="display block text-[1.75rem] leading-none max-lg:order-last max-lg:mb-2">{format(start.date, { month: "long" })}</span>
                <span className="display block text-[6rem] leading-[0.9] lg:mt-2 lg:text-[9.5rem]"><RollNumber value={format(start.date, { day: "numeric" })} /></span>
              </p>
            ) : <NavIcon name="Events" className="size-20 stroke-[1.25]" />}
            <h2 className="display-sm mt-3 text-[1.375rem] leading-tight">{start ? start.title : "Four starts a year"}</h2>
            <p>{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link decoration-navy!">See the calendar</a></p>
            <Button href={links.apply} tone="brand" icon="arrow" className="mt-4 [--sweep-color:var(--color-white)]">Apply now</Button>
          </div>
        </li>
        {slices.map((s) => (
          <li key={s.href} className="slice on-dark bg-navy text-white">
            <a href={s.href} className="group flex h-full w-full flex-col justify-end focus-visible:-outline-offset-8">
              {s.photo && (
                <>
                  <span className="zoom absolute inset-0 -z-10 block"><Photo stretch name={s.photo} focus={s.focus} sizes="(min-width: 64rem) 40vw, 100vw" className="h-full" /></span>
                  <span aria-hidden="true" className="slice-shade absolute inset-0 -z-10" />
                </>
              )}
              <span className="slice-body">
                {s.figure
                  ? <span className="display block text-[4rem] leading-none lg:text-[3.75rem] xl:text-[4.75rem]"><RollNumber value={s.figure} /></span>
                  : <span className="flex h-20 w-fit items-center gap-4 rounded-xl bg-white px-4 py-2.5 lg:ml-4 lg:h-16 lg:gap-3 lg:px-3 xl:h-24 xl:gap-4 xl:px-4">{seals.map((l) => <span key={l.name} className="relative block h-full first:w-32 last:w-14 lg:first:w-24 lg:last:w-11 xl:first:w-36 xl:last:w-18"><Image src={l.logo} alt="" fill sizes="144px" className="object-contain" /></span>)}</span>}
                <span className="mt-3 flex items-start gap-3 text-lg font-semibold leading-snug">
                  <span className="max-w-[13rem] text-balance lg:max-w-[9.75rem]">{s.label}</span>
                  <NavIcon name="arrow" className="size-6 shrink-0 stroke-[2.25] transition duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-gold" />
                </span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
