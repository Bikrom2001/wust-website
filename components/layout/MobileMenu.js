"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import NavIcon from "@/components/ui/NavIcon";
import SocialIcon from "@/components/ui/SocialIcon";
import { campuses, primaryNav, quickLinks, utilityLinks } from "@/data/navigation";
import { links, site, social } from "@/data/site";
import { images } from "@/data/images";

const byLabel = Object.fromEntries([...utilityLinks, ...quickLinks].map((l) => [l.label, l]));
const tiles = [
  { label: "Search", icon: "search", href: links.search },
  byLabel.Populi,
  byLabel.Canvas,
  { label: "Request info", icon: "info", href: links.requestInfo },
  byLabel.Gmail,
  byLabel.Microsoft,
  byLabel.News,
  byLabel.Events,
  byLabel.Forms,
];

/** One section of the main menu. Its links fold out below the name. */
function Section({ section, open, onToggle }) {
  const id = `menu-${section.label.replace(/\W+/g, "-").toLowerCase()}`;
  return (
    <li>
      <button type="button" aria-expanded={open} aria-controls={id} onClick={onToggle} className={`flex min-h-12 w-full items-center justify-between gap-4 rounded-lg px-3 text-left text-[1.0625rem] font-semibold transition-colors ${open ? "bg-mist" : ""}`}>
        {section.label}
        <svg viewBox="0 0 12 8" aria-hidden="true" className={`h-2 w-3 shrink-0 transition-transform duration-200 ${open ? "rotate-180" : ""}`}><path d="M1 1.25 6 6.5l5-5.25" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div id={id} className={`grid transition-[grid-template-rows,visibility] duration-250 ${open ? "grid-rows-[1fr]" : "invisible grid-rows-[0fr]"}`}>
        <div className="overflow-hidden">
          <div className="ml-3 grid gap-4 border-l-2 border-line py-3 pl-4">
            <a href={section.overview.href} className="link justify-self-start py-1 font-semibold">{section.overview.label}</a>
            {section.groups.map((g) => (
              <div key={g.title}>
                <h3 className="text-sm font-semibold text-slate">{g.title}</h3>
                <ul>
                  {g.items.map((i) => (
                    <li key={i.label}>
                      <a href={i.href} className="flex min-h-11 flex-col justify-center py-1.5 text-base leading-snug">
                        {i.label}{i.note && <span className="text-sm text-slate">{i.note}</span>}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </li>
  );
}

/** Menu for phones and tablets: a panel that slides in from the right over the dimmed page. */
export default function MobileMenu() {
  const dialog = useRef(null);
  const [current, setCurrent] = useState(null);

  const show = () => { setCurrent(null); dialog.current.showModal(); document.body.style.overflow = "hidden"; };
  const close = () => dialog.current.close();

  // The desktop menu takes over from 80rem, so an open panel must not keep the page locked.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 80rem)");
    const onChange = () => wide.matches && dialog.current?.close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);

  return (
    <div className="xl:hidden">
      <button type="button" onClick={show} aria-haspopup="dialog" aria-label="Open menu" className="-mr-2.5 grid size-11 place-items-center rounded-lg hover:bg-mist">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7"><path d="M3 6.5h18M3 12h18M3 17.5h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
      </button>

      <dialog
        ref={dialog}
        aria-label="Site menu"
        onClose={() => { document.body.style.overflow = ""; }}
        onClick={(e) => e.target === e.currentTarget && close()}
        className="menu my-0 ml-auto mr-0 h-dvh max-h-none w-[min(25rem,calc(100vw-3rem))] max-w-none overflow-y-auto overscroll-contain bg-white text-navy"
      >
        <div>
          <div className="sticky top-0 z-10 flex h-18 items-center justify-between gap-4 border-b border-line bg-white pl-5 pr-3">
            <Image {...images.logo} alt="" sizes="180px" className="h-10 w-auto" />
            <button type="button" onClick={close} aria-label="Close menu" className="grid size-11 shrink-0 place-items-center rounded-lg transition-colors hover:bg-mist">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6"><path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" /></svg>
            </button>
          </div>

          <nav aria-label="Main" className="px-2 pt-3">
            <ul className="grid gap-0.5">
              {primaryNav.map((s) => <Section key={s.label} section={s} open={current === s.label} onToggle={() => setCurrent(current === s.label ? null : s.label)} />)}
            </ul>
          </nav>

          <div className="px-5 pb-8 pt-4">
            <a href={links.apply} className="flex min-h-13 items-center justify-center gap-2.5 rounded-xl bg-navy px-6 text-[0.9375rem] font-bold uppercase tracking-[0.04em] text-white transition-colors hover:bg-primary-hover">
              <NavIcon name="apply" className="beam-icon size-5" />Apply now
            </a>

            <nav aria-label="Quick links" className="mt-7">
              <h2 className="text-lg font-semibold">Quick links</h2>
              <ul className="mt-3 grid grid-cols-3 gap-2">
                {tiles.map((t) => (
                  <li key={t.label}>
                    <a href={t.href} className="flex h-full min-h-21 flex-col items-center justify-center gap-2 rounded-xl border border-line/70 bg-mist px-1 py-3 text-center text-[0.8125rem] font-semibold leading-tight transition-colors hover:border-navy hover:bg-navy hover:text-white">
                      <NavIcon name={t.icon ?? t.label} className="size-6" />{t.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label="Other campuses" className="mt-7">
              <h2 className="text-lg font-semibold">Other campuses</h2>
              <ul className="mt-3 grid grid-cols-2 gap-2">
                {campuses.map((l) => <li key={l.label}><a href={l.href} className="flex min-h-11 items-center justify-center rounded-xl border border-line px-2 text-[0.9375rem] font-semibold transition-colors hover:border-navy hover:bg-navy hover:text-white">{l.label}</a></li>)}
              </ul>
            </nav>

            <div className="mt-7 border-t border-line pt-5">
              <a href={site.phone.href} className="inline-block py-1 font-semibold">{site.phone.label}</a>
              <ul className="mt-2 flex gap-2">
                {social.map((s) => <li key={s.label}><a href={s.href} aria-label={`WUST on ${s.label}`} className="grid size-11 place-items-center rounded-full bg-mist transition-colors hover:bg-gold"><SocialIcon name={s.label} className="size-5" /></a></li>)}
              </ul>
            </div>
          </div>
        </div>
      </dialog>
    </div>
  );
}
