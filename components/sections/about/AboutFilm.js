import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Film from "./Film";
import { about, bigTitle, reasons } from "./shared";

/** A wide film of commencement with the text on a white sheet that rises over its lower edge. */
export default function AboutFilm() {
  return (
    <section aria-labelledby="about-film" className="band bg-mist">
      <Film className="h-72 bg-navy sm:h-[26rem] lg:h-[36rem]" />
      <div className="wrap">
        <div className="relative -mt-14 rounded-3xl bg-white p-6 shadow-[0_2rem_4rem_-2.5rem_rgb(23_38_79/0.55)] sm:-mt-24 sm:p-9 lg:-mt-44 lg:p-12">
          <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <h2 id="about-film" className={bigTitle}>{about.title}</h2>
              <p className="display-sm mt-4 max-w-[28ch] text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
            </div>
            <div>
              <p className="leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
              <Button href={about.button.href} icon="arrow" tone="brand" className="mt-7 grow-0!">{about.button.label}</Button>
            </div>
          </div>
          <ul className="mt-9 grid gap-px overflow-hidden rounded-2xl bg-line sm:grid-cols-2 xl:grid-cols-4">
            {reasons.map((r) => (
              <li key={r.title} className="group bg-mist p-5 transition-colors duration-200 hover:bg-navy hover:text-white lg:p-6">
                <NavIcon name={r.icon} className="size-9 stroke-[1.5] transition-colors duration-200 group-hover:text-gold" />
                <p className="mt-4 text-lg font-bold leading-snug">{r.title}</p>
                <p className="mt-1 leading-snug text-slate transition-colors duration-200 group-hover:text-haze">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
