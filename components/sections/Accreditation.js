import Image from "next/image";
import { accreditation, giBill } from "@/data/accreditation";

/** Logos of the bodies that accredit, certify or work with WUST, on white cards over blue. Each card links to its website. */
export default function Accreditation() {
  return (
    <section id="accreditation" aria-labelledby="accreditation-title" className="on-dark wrap band bg-blue text-white">
      <div className="mx-auto max-w-[78ch] text-center">
        <h2 id="accreditation-title" className="display text-title"><span className="sm:block">Certified to operate by SCHEV.</span> <span className="block">Accredited by ACCSC.</span></h2>
        <p className="mt-4 text-[0.9375rem] leading-relaxed text-white/90">{giBill.text} <a href={giBill.href} className="link font-semibold text-white">{giBill.link}</a>.</p>
      </div>

      <ul className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-5 lg:mt-12 lg:gap-5">
        {accreditation.map((o) => (
          <li key={o.name}>
            <a href={o.href} className="flex h-32 items-center rounded-2xl bg-white p-5 shadow-[0_1.25rem_2rem_-1rem_rgb(23_38_79/0.6)] ring-gold transition duration-300 hover:-translate-y-2 hover:ring-4 md:h-28 md:p-3 lg:h-44 lg:px-7">
              <span className="relative block h-20 w-full md:h-16 lg:h-23">
                <Image src={o.logo} alt={o.name} fill sizes="(min-width: 64rem) 208px, 40vw" className="object-contain" />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
