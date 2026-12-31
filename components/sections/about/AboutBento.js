import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { about, bigTitle, schools } from "./shared";

const card = "group relative isolate overflow-hidden rounded-2xl";

/** Uneven cards in the manner of the facts under the banner: photos beside facts that are drawn. */
export default function AboutBento() {
  return (
    <section aria-labelledby="about-bento" className="wrap band bg-mist">
      <InView threshold={0.15} className="about-bento">
        <div className={`${card} about-area-text flex flex-col items-start justify-center bg-white p-6 sm:p-9 lg:p-11`}>
          <h2 id="about-bento" className={bigTitle}>{about.title}</h2>
          <p className="display-sm mt-4 max-w-[30ch] text-balance text-[1.375rem] leading-snug lg:text-[1.5rem]">{about.lead}</p>
          <p className="mt-3 max-w-[60ch] leading-relaxed text-slate">{about.text}</p>
          <Button href={about.button.href} icon="arrow" tone="brand" className="mt-7 grow-0!">{about.button.label}</Button>
        </div>

        <div className={`${card} about-area-people min-h-72 bg-navy`}>
          <div className="zoom absolute inset-0"><Photo stretch name="picnic" focus="68% 50%" sizes="(min-width: 80rem) 480px, 100vw" className="h-full" /></div>
          <p className="absolute bottom-4 left-4 rounded-lg bg-white px-4 py-2 font-semibold leading-snug">Students, staff and families</p>
        </div>

        <div className={`${card} about-area-year flex min-h-56 flex-col justify-between bg-gold p-6 lg:p-7`}>
          {/* A sapling from the founding year that has grown into a tree. */}
          <svg viewBox="0 -12 220 100" aria-hidden="true" className="w-full max-w-60" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 84h212" />
            {[[26, 16, 7], [70, 28, 12], [126, 42, 18], [186, 56, 24]].map(([x, h, r], i) => (
              <g key={x} className="about-tree" style={{ "--order": i }}><path d={`M${x} 84v${-h}`} /><circle cx={x} cy={84 - h - r * 0.55} r={r} fill="currentColor" stroke="none" /><path d={`M${x} ${84 - h * 0.62}l${r * 0.5} ${-r * 0.5}`} /></g>
            ))}
          </svg>
          <p><span className="display block text-[3.5rem] leading-none">2008</span><span className="mt-1.5 block text-lg font-semibold leading-snug">The year WUST opened in Virginia</span></p>
        </div>

        <div className={`${card} about-area-field on-dark flex min-h-56 flex-col justify-between bg-navy p-6 text-white lg:p-7`}>
          <span aria-hidden="true" className="flex items-end gap-2">
            {[1, 2, 3, 4].map((y) => <span key={y} className="about-year grid w-1/4 max-w-14 items-start justify-items-center rounded-t-lg bg-gold pt-2 text-navy" style={{ "--order": y, height: `${1.5 + y * 1.125}rem` }}><NavIcon name="briefcase" className="size-5" /></span>)}
          </span>
          <p><span className="display block text-[2rem] leading-tight">4 years or more</span><span className="mt-1 block text-lg leading-snug text-haze">What every teacher has spent working in their field</span></p>
        </div>

        <ul className={`${card} about-area-schools grid content-center gap-1 bg-white p-4 lg:p-5`}>
          {schools.map((s) => (
            <li key={s.name} className="flex items-center gap-4 rounded-xl p-2.5 transition-colors hover:bg-mist">
              <span className="grid size-13 shrink-0 place-items-center rounded-xl bg-navy text-gold"><NavIcon name={s.icon} className="size-7 stroke-[1.5]" /></span>
              <span><span className="block text-[0.9375rem] text-slate">School of</span><span className="block text-lg font-bold leading-tight">{s.name}</span></span>
            </li>
          ))}
        </ul>

        <div className={`${card} about-area-place min-h-60 bg-line`}>
          <div className="zoom absolute inset-0"><Photo stretch name="building" focus="40% 45%" sizes="(min-width: 80rem) 480px, 100vw" className="h-full" imageClass="mix-blend-multiply" /></div>
          <p className="absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-gold px-4 py-2 font-semibold leading-snug">
            <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 fill-none stroke-current stroke-2"><path d="M12 21s7-6 7-11.500a7 7 0 0 0-14 0C5 15 12 21 12 21Z" /><circle cx="12" cy="9.500" r="2.500" /></svg>
            Alexandria, Virginia
          </p>
        </div>
      </InView>
    </section>
  );
}
