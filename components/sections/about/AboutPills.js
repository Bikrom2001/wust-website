import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { about, bigTitle } from "./shared";

const pills = [
  { name: "classroom", focus: "44% 30%", label: "In class", size: "h-60 lg:h-80" },
  { name: "handshake", focus: "60% 25%", label: "On stage", size: "h-80 lg:h-[27rem]" },
  { name: "race", focus: "6% 40%", label: "On the field", size: "h-68 lg:h-88" },
  { name: "family", focus: "62% 20%", label: "With family", size: "h-80 lg:h-[27rem]" },
  { name: "building", focus: "42% 50%", label: "On campus", size: "h-60 lg:h-80" },
];

/** Tall round-ended photos of uneven height that stand across the edge of a gold field. Pointing at one widens it. */
export default function AboutPills() {
  return (
    <section aria-labelledby="about-pills" className="pb-[clamp(4rem,2.5rem+4.5vw,7rem)]">
      <div className="about-gold wrap pt-[clamp(3.5rem,2.5rem+4vw,6rem)] text-center">
        <h2 id="about-pills" className={bigTitle}>{about.title}</h2>
        <p className="display-sm mx-auto mt-4 max-w-[34ch] text-balance text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
        <ul className="mt-10 flex items-center justify-center gap-3 sm:gap-4 lg:mt-12 lg:gap-6">
          {pills.map((p, i) => (
            <li key={p.name} className={`about-pill group ${p.size} ${i === 0 || i === 4 ? "max-sm:hidden" : ""}`}>
              <Photo stretch name={p.name} focus={p.focus} sizes="(min-width: 64rem) 330px, 34vw" className="h-full" />
              <span className="about-pill-label">{p.label}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap mx-auto mt-10 flex flex-col items-center text-center lg:mt-12">
        <p className="max-w-[64ch] text-lg leading-relaxed text-slate">{about.text}</p>
        <Button href={about.button.href} icon="arrow" tone="brand" className="mt-8 grow-0!">{about.button.label}</Button>
      </div>
    </section>
  );
}
