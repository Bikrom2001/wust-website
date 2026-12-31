import Link from "next/link";
import NavIcon from "./NavIcon";

const tones = {
  blue: "transition-colors duration-150 bg-blue text-white hover:bg-primary-hover",
  gold: "transition-colors duration-150 bg-gold text-navy hover:bg-white",
  clear: "transition-colors duration-150 border-2 border-white text-white hover:bg-white hover:text-navy",
  // For dark photos and film. Gold sweeps across on hover; see .sweep in app/globals.css.
  brand: "sweep border border-transparent bg-primary-deep text-white hover:text-navy focus-visible:text-navy",
  // Gold on a white card. Navy sweeps across on hover.
  goldSweep: "sweep [--sweep-color:var(--color-navy)] bg-gold text-navy hover:text-white focus-visible:text-white",
  // An outline on a light ground. Gold sweeps across on hover.
  brandLine: "sweep border-2 border-navy text-navy hover:border-gold focus-visible:border-gold",
  brandClear: "sweep border border-white/55 text-white hover:border-gold hover:text-navy focus-visible:border-gold focus-visible:text-navy",
};

/** `icon` is a name from NavIcon. A button with an icon is set in capitals, like the ones in the header. */
export default function Button({ href, tone = "blue", icon, className = "", children }) {
  const label = icon ? "gap-2.5 px-6 text-[0.9375rem] font-bold uppercase tracking-[0.04em] max-sm:grow max-sm:gap-2 max-sm:px-3 max-sm:text-[0.8125rem]" : "px-7 text-base font-semibold";
  // A link to a section of this page is a plain <a>: Link does not scroll again when the address already ends in that #section.
  const Tag = href.startsWith("#") ? "a" : Link;
  return (
    <Tag href={href} className={`inline-flex min-h-13 items-center justify-center rounded-lg leading-tight ${label} ${tones[tone]} ${className}`}>
      {children}
      {icon && <NavIcon name={icon} className="sweep-icon size-5 shrink-0 stroke-[2.25] max-sm:size-4.5" />}
    </Tag>
  );
}
