import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { Go, all, bigTitle, schoolIcon } from "./shared";

const photos = { Business: ["stemMba", "50% 20%"], "Information Technology": ["msit", "75% 30%"], "Health Sciences": ["mac", "40% 20%"] };

/** Three schools side by side on one white panel, each with its programs listed under a photo, like the dropdown menus. */
export default function ProgramsSchools() {
  return (
    <section aria-labelledby="programs-schools" className="band overflow-hidden bg-mist">
      <div className="wrap">
        <div className="text-center">
          <h2 id="programs-schools" className={bigTitle}>Find Your Program</h2>
          <p className="mt-3 text-lg text-slate">Three schools. Degrees and certificates in business, technology and health sciences.</p>
        </div>
        <div className="mt-10 grid overflow-hidden rounded-2xl bg-white shadow-[0_2rem_3rem_-2rem_rgb(23_38_79/0.5)] lg:grid-cols-3 lg:divide-x lg:divide-line">
          {Object.entries(photos).map(([school, [photo, focus]]) => (
            <div key={school} className="group/school pb-4">
              <div className="school-photo relative h-48 overflow-hidden xl:h-56">
                <Photo stretch name={photo} focus={focus} sizes="(min-width: 64rem) 33vw, 100vw" className="h-full" />
                <div aria-hidden="true" className="school-shade absolute inset-0" />
                <h3 className="display absolute inset-x-0 bottom-0 flex items-center gap-3.5 p-5 text-[1.625rem] leading-tight text-white xl:px-7">
                  <span className="grid size-13 shrink-0 place-items-center rounded-lg bg-gold text-navy"><NavIcon name={schoolIcon[school]} className="size-7 stroke-[1.75]" /></span>{school}
                </h3>
              </div>
              <ul className="px-3 pt-3 xl:px-4">
                {all.filter((p) => p.school === school).map((p) => (
                  <li key={p.code}>
                    <a href={p.href} className="sweep group flex min-h-16 items-center gap-3 rounded-lg px-3 py-2 [--sweep-color:var(--color-navy)] hover:text-white focus-visible:text-white">
                      <span className="grow">
                        <span className="block text-lg font-semibold leading-snug">{p.short}</span>
                        <span className="block text-[0.9375rem] leading-snug opacity-75">{p.levelName}{p.f1Closed && ", not open to F-1 students at this time"}</span>
                      </span>
                      <Go className="group-hover:text-gold" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
