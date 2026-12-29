import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { about, arches, leaders } from "@/data/about";

const tones = { blue: "bg-blue text-white", gold: "bg-gold text-navy" };

/** One bay of the arcade: a photo or a figure under a round arch. */
function Arch({ arch, className }) {
  if (arch.image) {
    return (
      <li className={`group ${className}`}>
        <Photo stretch name={arch.image} focus={arch.focus} sizes="(min-width: 1024px) 720px, 50vw" imageClass={arch.tint ? "mix-blend-multiply" : ""} className={`zoom h-full rounded-t-full ${arch.tint ? "bg-line" : ""}`} />
      </li>
    );
  }
  return (
    <li className={`flex flex-col items-center justify-end rounded-t-full px-3 pb-6 text-center lg:pb-7 ${tones[arch.tone]} ${className}`}>
      <span className="display text-[2.25rem] leading-none lg:text-[2rem] xl:text-[2.75rem]">{arch.figure}</span>
      <span className="mt-2 max-w-[15ch] text-[0.9375rem] font-medium leading-snug xl:text-base xl:leading-snug">{arch.label}</span>
    </li>
  );
}

/**
 * A portico: two tall arches frame the text and a row of low ones runs beneath it, all on one floor line.
 * Tablets show the four main arches in a row; phones show them two by two.
 */
export default function About() {
  const last = arches.length - 1;
  return (
    <section id="about" aria-labelledby="about-title" className="wrap band bg-mist text-center">
      <div className="grid lg:grid-cols-[1.4fr_repeat(4,1fr)_1.4fr] lg:grid-rows-[auto_15.5rem] lg:gap-x-4 xl:gap-x-5">
        <div className="flex flex-col items-center pb-12 lg:col-span-4 lg:col-start-2 lg:row-start-1 lg:px-4 lg:pb-14 lg:pt-6">
          <h2 id="about-title" className="display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.08]">{about.title}</h2>
          <p className="display-sm mt-4 max-w-[30ch] text-balance text-[1.375rem] leading-snug text-blue lg:text-[1.625rem]">{about.lead}</p>
          <p className="mt-4 max-w-[58ch] text-pretty leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
          <Button href={about.button.href} className="mt-7">{about.button.label}</Button>
        </div>

        <ul className="grid grid-cols-2 items-end gap-3 sm:grid-cols-4 sm:gap-4 lg:contents">
          {arches.map((a, i) => {
            const tall = i === 0 || i === last;
            const place = tall
              ? `h-72 sm:h-96 lg:row-span-2 lg:row-start-1 lg:h-auto ${i === 0 ? "lg:col-start-1" : "max-sm:-order-1 lg:col-start-6"}`
              : `h-52 sm:h-60 lg:row-start-2 lg:h-auto ${a.image ? "hidden lg:block" : ""}`;
            return <Arch key={a.image ?? a.figure} arch={a} className={`${place} ${i === 0 ? "max-sm:-order-2" : ""}`} />;
          })}
        </ul>
      </div>

      <div className="flex flex-wrap justify-center gap-x-14 gap-y-4 border-t-4 border-navy pt-7">
        {leaders.map((l) => (
          <a key={l.name} href={l.href} className="group block leading-snug">
            <span className="block font-semibold underline decoration-gold decoration-2 underline-offset-4 group-hover:text-blue">{l.name}</span>
            <span className="mt-1 block text-[0.9375rem] text-slate">{l.role}<span className="sr-only">, read the message</span></span>
          </a>
        ))}
      </div>
    </section>
  );
}
