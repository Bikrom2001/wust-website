import { schools } from "@/data/programs";

// Where each link leads when the school offers more than one program at that level.
const levels = [
  { id: "bachelor", title: "Undergraduate", text: "Browse the undergraduate degrees", page: "https://wust.edu/undergraduate" },
  { id: "master", title: "Graduate", text: "Browse the graduate degrees", page: "https://wust.edu/graduate-program" },
];

/** Plain links on the banner photo, one column for each school in the order set by `onBanner`. */
export default function SchoolLinks() {
  const shown = schools.filter((s) => s.onBanner).sort((a, b) => a.onBanner - b.onBanner);
  return (
    <ul className="grid gap-x-10 gap-y-8 sm:grid-cols-2 sm:gap-x-0 lg:grid-cols-[auto_auto] sm:divide-x sm:divide-white/35">
      {shown.map((s) => (
        <li key={s.name} className="sm:pr-7 sm:not-first:pl-7 sm:last:pr-0">
          <h2 className="text-[0.9375rem] font-semibold leading-snug text-gold">{s.name}</h2>
          <ul className="mt-2.5 grid gap-4 max-sm:grid-cols-2 sm:gap-3.5">
            {levels.map((l) => {
              const programs = s.programs.filter((p) => p.level === l.id);
              return (
                <li key={l.id}>
                  <a href={programs.length === 1 ? programs[0].href : l.page} className="group block">
                    <span className="display-sm inline-flex items-center gap-2 text-lg leading-tight xl:text-xl">
                      <span className="underline decoration-transparent decoration-2 underline-offset-[0.3em] transition-colors group-hover:decoration-gold">{l.title}</span>
                      <svg viewBox="0 0 20 20" aria-hidden="true" className="size-3.5 shrink-0 fill-none stroke-current stroke-[2.25] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:stroke-gold"><path d="M4 16 16 4M6.5 4H16v9.5" /></svg>
                    </span>
                    <span className="mt-0.5 block text-sm leading-snug text-white/90">{l.text}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </li>
      ))}
    </ul>
  );
}
