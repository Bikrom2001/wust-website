import Photo from "@/components/ui/Photo";
import { links, site } from "@/data/site";

export default function Visit() {
  const { street, city, state, zip } = site.address;
  return (
    <section aria-labelledby="visit-title" className="wrap band">
      <div className="on-dark grid overflow-hidden rounded-card bg-navy text-white lg:grid-cols-2">
        <div className="p-7 py-12 sm:p-12 lg:p-16">
          <h2 id="visit-title" className="display text-title">Visit the Alexandria campus</h2>
          <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-haze">
            {street}, {city}, {state} {zip}. Book a visit and we will show you around, or call{" "}
            <a href={site.phone.href} className="whitespace-nowrap font-semibold text-white underline decoration-2 underline-offset-4">{site.phone.label}</a>.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={links.visit} className="inline-flex min-h-13 items-center rounded-lg bg-gold px-7 font-semibold text-navy transition-colors hover:bg-white">Schedule a visit</a>
            <a href={links.directions} className="py-1 font-semibold underline decoration-2 underline-offset-[0.3em]">Get directions</a>
          </div>
        </div>
        <Photo stretch name="building" focus="35% 45%" imageClass="mix-blend-multiply" sizes="(min-width: 1024px) 42rem, 100vw" className="aspect-[4/3] lg:aspect-auto lg:h-full" />
      </div>
    </section>
  );
}
