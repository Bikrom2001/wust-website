import Image from "next/image";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import StoryTabs from "@/components/ui/StoryTabs";
import { links } from "@/data/site";
import { format, today } from "@/lib/dates";
import { countdown } from "@/lib/events";
import { nextStart, seals } from "@/lib/facts";

function Slide({ photo, focus, figure, label, href, link }) {
  return (
    <>
      <div className="story-photo absolute inset-0 -z-10"><Photo stretch name={photo} focus={focus} sizes="100vw" className="h-full" /></div>
      <div aria-hidden="true" className="story-shade absolute inset-0 -z-10" />
      <div className="story-text">
        <p className="display flex items-center text-[4.5rem] leading-none sm:text-[6.5rem] lg:h-36 lg:text-[9rem]">{figure}</p>
        <h2 className="display-sm mt-2 max-w-[22ch] text-[1.375rem] leading-tight sm:text-[1.75rem]">{label}</h2>
        <div className="mt-5 flex flex-wrap gap-3">{link ?? <Button href={href} tone="gold" icon="arrow" className="grow-0!">See more</Button>}</div>
      </div>
    </>
  );
}

/** The facts one at a time, each over its own photo. */
export default function FactsStory() {
  const start = nextStart();
  const items = [
    {
      id: "start", icon: "Events", tab: "Next start",
      panel: <Slide photo="building" focus="50% 30%" figure={start ? format(start.date, { month: "short", day: "numeric" }) : "4"} label={start ? `${start.title} ${countdown(start.date, today()).toLowerCase()}` : "Starts a year"}
        link={<><Button href={links.apply} tone="gold" icon="arrow" className="grow-0!">Apply now</Button><Button href={links.calendar} tone="brandClear" icon="Events" className="grow-0!">Calendar</Button></>} />,
    },
    { id: "faculty", icon: "people", tab: "Faculty", panel: <Slide photo="classroom" focus="50% 20%" figure="17:1" label="Students to each faculty member" link={<Button href="https://wust.edu/faculty-members" tone="gold" icon="arrow" className="grow-0!">Meet the faculty</Button>} /> },
    { id: "alumni", icon: "cap", tab: "Alumni", panel: <Slide photo="commencement" focus="50% 62%" figure="4,500+" label="Alumni in the WUST network" link={<Button href="https://wust.edu/iaa" tone="gold" icon="arrow" className="grow-0!">Alumni network</Button>} /> },
    {
      id: "accreditation", icon: "shield", tab: "Accredited",
      panel: <Slide photo="family" focus="50% 0%" label="Accredited by ACCSC, certified by SCHEV" link={<Button href="#accreditation" tone="gold" icon="arrow" className="grow-0!">Our accreditation</Button>}
        figure={<span className="flex h-18 items-center gap-4 rounded-xl bg-white px-4 py-2.5 sm:h-26 lg:h-30 lg:gap-6 lg:px-6">{seals.map((s) => <span key={s.name} className="relative block h-full first:w-32 last:w-13 sm:first:w-48 sm:last:w-20 lg:first:w-60 lg:last:w-24"><Image src={s.logo} alt="" fill sizes="240px" className="object-contain" /></span>)}</span>} />,
    },
  ];

  return <section aria-label="WUST at a glance" className="wrap bg-mist py-6 lg:py-8"><StoryTabs items={items} label="Facts about WUST" /></section>;
}
