import Photo from "@/components/ui/Photo";
import NavIcon from "@/components/ui/NavIcon";
import { F1Note, Go, bigTitle, degrees, intro } from "./shared";

const byCode = Object.fromEntries(degrees.map((p) => [p.code, p]));

/** The middle of a page of code, for software engineering. */
function Code() {
  const lines = [[0, 34, 1], [10, 52], [10, 40], [20, 46, 1], [20, 30], [10, 24], [0, 14, 1]];
  return (
    <svg viewBox="0 0 90 62" aria-hidden="true" className="h-24 w-full" preserveAspectRatio="xMinYMid meet">
      {lines.map(([x, w, gold], i) => <rect key={i} className="code-line" style={{ "--order": i }} x={x} y={i * 9 + 1} width={w} height="4.5" rx="2.25" fill={gold ? "var(--color-gold)" : "var(--color-haze)"} />)}
    </svg>
  );
}

/** Data points joined into a small network, for data science and AI. */
function Network() {
  const dots = [[8, 14], [8, 48], [44, 6], [44, 31], [44, 56], [80, 18], [80, 44]];
  const joins = [[0, 2], [0, 3], [1, 3], [1, 4], [0, 4], [1, 2], [2, 5], [3, 5], [3, 6], [4, 6], [2, 6], [4, 5]];
  return (
    <svg viewBox="0 0 90 62" aria-hidden="true" className="h-24 w-full" preserveAspectRatio="xMinYMid meet">
      {joins.map(([a, b]) => <line key={`${a}-${b}`} x1={dots[a][0]} y1={dots[a][1]} x2={dots[b][0]} y2={dots[b][1]} stroke="var(--color-navy)" strokeWidth="1" opacity="0.45" />)}
      {dots.map(([x, y], i) => <circle key={i} className="net-dot" style={{ "--order": i }} cx={x} cy={y} r={i > 4 ? 6 : 5} fill={i > 4 ? "var(--color-white)" : "var(--color-navy)"} />)}
    </svg>
  );
}

function Corner({ className = "bg-white text-navy group-hover:bg-gold" }) {
  return <span className={`absolute right-4 top-4 z-10 grid size-10 place-items-center rounded-lg transition-colors duration-200 ${className}`}><Go /></span>;
}

function Tile({ code, area, look, photo = false, big = false, corner, children }) {
  const p = byCode[code];
  return (
    <li style={{ "--area": area }} className="bento-item grid">
      <a href={p.href} className={`fact-tile group relative isolate flex flex-col justify-end overflow-hidden rounded-2xl p-5 xl:p-6 ${look}`}>
        {photo && <><span className="zoom absolute inset-0 -z-10 block"><Photo stretch name={p.image} focus={p.focus} sizes={big ? "(min-width: 64rem) 50vw, 100vw" : "(min-width: 64rem) 25vw, 100vw"} className="h-full" /></span><span aria-hidden="true" className="fact-shade absolute inset-0 -z-10" /></>}
        <Corner className={corner} />
        {children && <span className="mb-auto block pr-12">{children}</span>}
        <span className="mt-4 block font-semibold opacity-90">{p.levelName}</span>
        <span className={`display block text-balance leading-tight ${big ? "text-[2rem] xl:text-[2.75rem]" : "text-[1.375rem]"}`}>{big ? p.name : p.short}</span>
        {big && <span className="mt-3 flex flex-wrap gap-2">{p.topics.slice(0, 4).map((t) => <span key={t} className="rounded-md bg-white/15 px-3 py-1 font-semibold leading-snug backdrop-blur-sm">{t}</span>)}</span>}
        <F1Note program={p} className="mt-1" />
      </a>
    </li>
  );
}

const dark = "bg-navy text-white on-dark";

/** The degrees as uneven cards, in the style of the facts under the banner. */
export default function ProgramsBento() {
  return (
    <section aria-labelledby="programs-bento" className="band overflow-hidden bg-white">
      <div className="wrap">
        <div className="flex items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-xl bg-navy text-gold sm:size-16"><NavIcon name="cap" className="size-8 stroke-[1.5] sm:size-10" /></span>
          <div>
            <h2 id="programs-bento" className={bigTitle}>Find Your Program</h2>
          </div>
        </div>
        <p className="mt-3 text-lg text-slate">{intro}</p>
        <ul className="bento mt-9">
          <Tile code="MBA" area="mba" look={dark} photo big />
          <Tile code="BSBA" area="bsba" look={dark} photo />
          <Tile code="MSCS" area="mscs" look={dark} corner="bg-white/15 text-white group-hover:bg-gold group-hover:text-navy">
            <span className="bento-shield"><NavIcon name="shield" className="size-20 stroke-1 text-gold" /></span>
          </Tile>
          <Tile code="STEM-MBA" area="stem" look="bg-mist text-navy" corner="bg-white text-navy group-hover:bg-navy group-hover:text-white"><NavIcon name="route" className="size-14 stroke-[1.25]" /></Tile>
          <Tile code="BSIT" area="bsit" look={dark} photo />
          <Tile code="MSIT" area="msit" look={dark} photo />
          <Tile code="MADSAI" area="data" look="bg-gold text-navy" corner="bg-navy text-white group-hover:bg-white group-hover:text-navy"><Network /></Tile>
          <Tile code="MASE" area="code" look="bg-primary-deep text-white on-dark" corner="bg-white/15 text-white group-hover:bg-gold group-hover:text-navy"><Code /></Tile>
        </ul>
      </div>
    </section>
  );
}
