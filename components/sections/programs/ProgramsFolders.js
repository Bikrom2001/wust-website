import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { F1Note, Go, bigTitle, degrees, intro } from "./shared";

/** Each degree is a folder: the tab names the level, and its photo slides out on hover. Gold folders are business, navy ones technology. */
export default function ProgramsFolders() {
  return (
    <section aria-labelledby="programs-folders" className="band overflow-hidden bg-mist">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <div>
            <h2 id="programs-folders" className={bigTitle}>Find Your Program</h2>
            <p className="mt-3 text-lg text-slate">{intro}</p>
          </div>
          <p className="flex flex-wrap gap-x-6 gap-y-2 font-semibold">
            <span className="flex items-center gap-2.5"><span className="h-4 w-6 rounded-sm bg-gold" />Business</span>
            <span className="flex items-center gap-2.5"><span className="h-4 w-6 rounded-sm bg-navy" />Information Technology</span>
          </p>
        </div>
        <ul className="slider mt-10 grid gap-x-5 gap-y-9 max-sm:-mx-(--gutter) max-sm:snap-x max-sm:auto-cols-[80vw] max-sm:grid-flow-col max-sm:scroll-px-(--gutter) max-sm:overflow-x-auto max-sm:px-(--gutter) max-sm:pb-6 sm:grid-cols-2 xl:grid-cols-4">
          {degrees.map((p) => (
            <li key={p.code} className="snap-start">
              <a href={p.href} className={`folder group ${p.school === "Business" ? "folder-gold" : "folder-navy on-dark"}`}>
                <span className="folder-tab">{p.levelName}</span>
                <span className="folder-back">
                  <span className="folder-print"><Photo stretch name={p.image} focus={p.focus} sizes="(min-width: 80rem) 280px, (min-width: 40rem) 45vw, 90vw" className="h-full" /></span>
                  <span className="folder-front">
                    <span className="flex items-start justify-between gap-3"><span className="display-sm text-balance text-[1.375rem] leading-tight">{p.short}</span><Go className="mt-1" /></span>
                    <span className="mt-2 block leading-snug">{p.topics.slice(0, 2).join(", ")}{p.topics.length > 2 && ` and ${p.topics.length - 2} more`}</span>
                    <F1Note program={p} className="mt-1.5 font-semibold" />
                    <NavIcon name={p.icon} className="absolute -bottom-6 -right-5 -z-10 size-28 stroke-[0.75] opacity-10" />
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
