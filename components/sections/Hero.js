import BannerVideo from "./BannerVideo";
import SchoolLinks from "./SchoolLinks";
import Button from "@/components/ui/Button";
import { links } from "@/data/site";

export default function Hero() {
  return (
    <section className="hero on-dark relative flex flex-col overflow-hidden bg-navy text-white">
      <BannerVideo />
      <div className="wrap relative flex grow flex-col justify-center hero-body">
        <h1 className="hero-rise hero-title display max-w-[14ch]">Study Next Door to Washington, D.C.</h1>
        <p className="hero-rise mt-5 max-w-[44ch] text-lg leading-relaxed md:text-xl md:leading-relaxed">
          WUST is a private university in Alexandria, Virginia, where people who have worked in business and technology teach it.
        </p>
        <div className="hero-rise mt-8 flex flex-wrap gap-3">
          <Button href={links.apply} tone="brand" icon="arrow">Apply now</Button>
          <Button href="#programs" tone="brandClear" icon="arrow">View our program</Button>
        </div>
      </div>
      <div className="relative mx-(--gutter) border-t border-white/35 pb-10 pt-7 lg:absolute lg:bottom-[clamp(2.25rem,6.2svh,3.5rem)] lg:right-0 lg:border-0 lg:p-0"><SchoolLinks /></div>
    </section>
  );
}
