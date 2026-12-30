import Image, { getImageProps } from "next/image";
import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import NavIcon from "@/components/ui/NavIcon";
import { images } from "@/data/images";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

/** A photo from data/images.js, resized by Next, as a CSS background. */
function background(name) {
  const { src, width, height } = images[name];
  const { props } = getImageProps({ src, alt: "", width: 960, height: Math.round((960 * height) / width) });
  return `url("${props.src}")`;
}

const figures = [
  { figure: "17:1", photo: "classroom", icon: "people", label: "Students to each faculty member", href: "https://wust.edu/faculty-members" },
  { figure: "4,500+", photo: "commencement", icon: "cap", label: "Alumni in the WUST network", href: "https://wust.edu/iaa" },
];

/** Two figures as large as the page allows, with the people they count inside them. */
export default function FactsType() {
  const start = nextStart();

  return (
    <section aria-label="WUST at a glance" className="wrap overflow-hidden bg-white py-7 lg:py-9">
      <InView className="type-row">
        {figures.map((f) => (
          <a key={f.href} href={f.href} className="group block">
            <span className="type-figure" style={{ "--photo": background(f.photo) }}>{f.figure}</span>
            <span className="flex items-center gap-3 border-t-2 border-navy pt-3 text-lg font-semibold leading-snug lg:text-xl">
              <NavIcon name={f.icon} className="size-7 shrink-0 stroke-[1.75]" />
              <span className="grow">{f.label}</span>
              <NavIcon name="arrow" className="size-6 shrink-0 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        ))}
      </InView>
      <div className="mt-6 grid grid-cols-1 gap-3 lg:mt-8 xl:grid-cols-[1.75fr_1fr]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-2xl bg-gold p-5 sm:px-7">
          {start && <p className="display flex items-center gap-3 text-[2.5rem] leading-none sm:text-[3.25rem]"><NavIcon name="Events" className="size-10 stroke-[1.5] sm:size-12" />{format(start.date, { month: "short", day: "numeric" })}</p>}
          <div className="grow">
            <h2 className="display-sm text-xl leading-tight">{start ? start.title : "Four starts a year"}</h2>
            <p className="leading-snug">{start && `${countdown(start.date, today())}. `}<a href={links.calendar} className="link decoration-navy!">See the calendar</a></p>
          </div>
          <Button href={links.apply} tone="brand" icon="arrow" className="max-sm:w-full [--sweep-color:var(--color-white)]">Apply now</Button>
        </div>
        <a href="#accreditation" className="group flex items-center gap-3 rounded-2xl bg-mist p-4 min-[24rem]:gap-4 min-[24rem]:p-5 sm:px-6">
          <span className="flex h-12 shrink-0 items-center gap-2.5">{seals.map((s) => <span key={s.name} className="relative block h-full first:w-18 last:w-9 min-[24rem]:first:w-24 min-[24rem]:last:w-12"><Image src={s.logo} alt="" fill sizes="96px" className="object-contain mix-blend-multiply" /></span>)}</span>
          <span className="grow font-semibold leading-snug">Accredited by ACCSC, certified by SCHEV</span>
          <NavIcon name="arrow" className="size-6 shrink-0 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </section>
  );
}
