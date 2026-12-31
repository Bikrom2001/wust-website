import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { about, bigTitle, reasons } from "./shared";

/** Two photos, one laid over the other, with a seal that turns slowly where they meet. */
export default function AboutOverlap() {
  return (
    <section aria-labelledby="about-overlap" className="wrap band">
      <div className="grid items-center gap-x-16 gap-y-14 lg:grid-cols-[1fr_1.05fr] xl:gap-x-24">
        <div className="relative pb-24 pr-[22%] sm:pb-28">
          <Photo name="handshake" focus="50% 30%" sizes="(min-width: 64rem) 38vw, 75vw" className="aspect-[4/5] rounded-3xl" />
          <div className="absolute bottom-0 right-0 w-[62%] rounded-3xl bg-white p-2.5">
            <Photo name="picnic" focus="70% 50%" sizes="(min-width: 64rem) 30vw, 60vw" className="aspect-[4/3] rounded-2xl" />
          </div>
          <div className="absolute right-0 top-[9%] grid size-32 place-items-center rounded-full overflow-hidden bg-gold text-navy sm:size-40">
            <svg viewBox="0 0 160 160" aria-hidden="true" className="about-turn absolute inset-0 size-full">
              <path id="seal-path" d="M80 80m-63 0a63 63 0 1 1 126 0a63 63 0 1 1 -126 0" fill="none" />
              <text className="fill-navy text-[13.500px] font-semibold"><textPath href="#seal-path" textLength="388">Washington University of Science and Technology ★</textPath></text>
            </svg>
            <p className="text-center leading-none"><span className="text-[0.9375rem] font-semibold">Since</span><span className="display block text-[2rem] sm:text-[2.5rem]">2008</span></p>
          </div>
        </div>

        <div>
          <h2 id="about-overlap" className={bigTitle}>{about.title}</h2>
          <p className="display-sm mt-4 max-w-[28ch] text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
          <ul className="mt-8 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {reasons.map((r) => (
              <li key={r.title} className="flex gap-3.5">
                <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-navy text-gold"><NavIcon name={r.icon} className="size-6" /></span>
                <span><span className="block font-bold leading-snug">{r.title}</span><span className="mt-0.5 block text-[0.9375rem] leading-snug text-slate">{r.text}</span></span>
              </li>
            ))}
          </ul>
          <Button href={about.button.href} icon="arrow" tone="brand" className="mt-9 grow-0!">{about.button.label}</Button>
        </div>
      </div>
    </section>
  );
}
