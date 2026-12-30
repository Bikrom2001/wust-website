import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { F1Note, bigTitle, featured, intro } from "./shared";

const looks = ["bg-navy text-white on-dark", "bg-gold text-navy", "bg-white text-navy"];

/** Large cards that pile up on each other while the page scrolls. */
export default function ProgramsStack() {
  return (
    <section aria-labelledby="programs-stack" className="band bg-mist">
      <div className="wrap">
        <h2 id="programs-stack" className={bigTitle}>Find Your Program</h2>
        <p className="mt-3 text-lg text-slate">{intro}</p>
        <ul className="mt-9 grid gap-6">
          {featured.map((p, i) => (
            <li key={p.code} className="stack-card" style={{ "--order": i }}>
              <div className={`group grid overflow-hidden rounded-2xl shadow-[0_-0.5rem_2rem_-0.75rem_rgb(23_38_79/0.35)] lg:h-[26rem] lg:grid-cols-[1.1fr_1fr] ${looks[i % 3]}`}>
                <div className="flex flex-col items-start justify-center p-6 max-lg:order-last lg:p-11">
                  <p className={`rounded-md px-3 py-1 font-semibold leading-snug ${i % 3 === 1 ? "bg-navy text-white" : "bg-gold text-navy"}`}>{p.levelName}</p>
                  <h3 className="display mt-3.5 text-balance text-[1.75rem] leading-[1.12] lg:text-[2.625rem]">{p.name}</h3>
                  <p className="mt-3 text-balance text-lg leading-snug">{p.topics.slice(0, 4).join(", ")}{p.topics.length > 4 && ` and ${p.topics.length - 4} more`}</p>
                  <F1Note program={p} className="mt-2" />
                  <Button href={p.href} tone={i % 3 === 0 ? "gold" : "brand"} icon="arrow" className={`mt-6 grow-0! ${i % 3 === 1 ? "[--sweep-color:var(--color-white)]" : ""}`}>View program</Button>
                </div>
                <div className="zoom h-52 overflow-hidden lg:h-full"><Photo stretch name={p.image} focus={p.focus} sizes="(min-width: 64rem) 600px, 100vw" className="h-full" /></div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
