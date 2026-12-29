"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import NavIcon from "@/components/ui/NavIcon";
import SocialIcon from "@/components/ui/SocialIcon";
import { primaryNav, quickLinks, utilityLinks } from "@/data/navigation";
import { links, social } from "@/data/site";
import { images } from "@/data/images";

// Student systems get a button beside the logo. The other tools stay in the top bar.
const portals = utilityLinks.filter((l) => l.label === "Populi" || l.label === "Canvas");
const tools = utilityLinks.filter((l) => !portals.includes(l));

function TopLinks({ label, items }) {
  return (
    <nav aria-label={label}>
      <ul className="flex">
        {items.map((l) => <li key={l.label}><a href={l.href} className="block px-3 py-2 text-[0.8125rem] font-semibold uppercase tracking-[0.05em] transition-colors hover:text-gold">{l.label}</a></li>)}
      </ul>
    </nav>
  );
}

function ActionLink({ href, icon, className, children }) {
  return (
    <a href={href} className={`sweep [--sweep-color:var(--color-primary)] min-h-11 items-center gap-2 whitespace-nowrap rounded-lg border border-line px-4 text-[0.8125rem] font-semibold uppercase tracking-[0.04em] hover:border-navy hover:text-white focus-visible:border-navy focus-visible:text-white ${className}`}>
      <NavIcon name={icon} className={`sweep-icon icon-${icon} size-5`} />
      {children}
    </a>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef(null);
  const triggers = useRef([]);
  const timer = useRef(null);
  const pinned = useRef(false); // opened by click or key, so a second click closes it
  const section = primaryNav.find((s) => s.label === open);

  const close = useCallback(() => { clearTimeout(timer.current); pinned.current = false; setOpen(null); }, []);

  // Only the menu labels open a menu, and only the labels and the open sheet keep it open.
  // Short delays stop menus flashing open when the pointer only passes over them.
  const hover = (e, label) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(label), open ? 60 : 140);
  };
  // Also cancels a pending open. The delay leaves time to move from a label into the sheet.
  const leave = (e) => {
    if (e.pointerType !== "mouse") return;
    clearTimeout(timer.current);
    timer.current = setTimeout(close, 280);
  };
  const click = (label) => {
    clearTimeout(timer.current);
    if (open === label && pinned.current) return close();
    pinned.current = true;
    setOpen(label);
  };

  const onKeyDown = (e, i) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (step) {
      e.preventDefault();
      triggers.current[(i + step + primaryNav.length) % primaryNav.length].focus();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      pinned.current = true;
      setOpen(primaryNav[i].label);
      requestAnimationFrame(() => requestAnimationFrame(() => document.querySelector("#mega-menu a")?.focus()));
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { window.removeEventListener("scroll", onScroll); clearTimeout(timer.current); };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      triggers.current[primaryNav.findIndex((s) => s.label === open)]?.focus();
      close();
    };
    const onPointer = (e) => !header.current?.contains(e.target) && close();
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [open, close]);

  return (
    <>
      <div aria-hidden="true" className={`pointer-events-none fixed inset-0 z-30 hidden bg-navy/50 transition-opacity duration-200 xl:block ${open ? "opacity-100" : "opacity-0"}`} />
      <header
        ref={header}
        onBlur={(e) => e.relatedTarget && !e.currentTarget.contains(e.relatedTarget) && close()}
        className={`fixed inset-x-0 top-0 z-40 bg-white text-navy transition-shadow duration-200 ${scrolled ? "shadow-[0_6px_24px_-8px_rgb(23_38_79/0.22)]" : "shadow-[0_1px_0_var(--color-line)]"}`}
      >
        {/* Row 1: small links and social networks. It folds away once the page scrolls. */}
        <div className={`on-dark hidden overflow-hidden bg-navy text-white transition-[height,visibility] duration-200 xl:block ${scrolled ? "invisible h-0" : "h-10.5"}`}>
          <div className="wrap flex h-10.5 items-center justify-between text-sm font-medium">
            <div className="-ml-3 flex items-center">
              <TopLinks label="News, events and forms" items={quickLinks} />
              <span aria-hidden="true" className="mx-2 h-4 w-px bg-white/30" />
              <TopLinks label="Email" items={tools} />
            </div>
            <div className="relative flex h-full items-center gap-2.5 bg-primary-hover pl-5 before:absolute before:inset-y-0 before:right-full before:w-56 before:bg-linear-to-r before:from-navy before:to-primary-hover after:absolute after:inset-y-0 after:left-full after:w-screen after:bg-primary-hover">
              <span aria-hidden="true" className="text-[0.8125rem] font-semibold uppercase tracking-[0.05em]">Follow us</span>
              {/* The link fills the bar's height, so it is easier to hit than the circle it shows. */}
              <ul className="-mr-1 flex">
                {social.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} aria-label={`WUST on ${s.label}`} title={s.label} className="group/social grid size-9 place-items-center -outline-offset-3">
                      <span className="grid size-7 place-items-center rounded-full bg-white/15 transition duration-200 group-hover/social:bg-gold group-hover/social:text-navy"><SocialIcon name={s.label} className="size-4" /></span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Row 2: identity and actions */}
        <div className="wrap flex h-18 items-center justify-between gap-4 xl:h-16">
          <Link href="/" className="shrink-0">
            <Image {...images.logo} alt="Washington University of Science and Technology, home" sizes="260px" loading="eager" className="h-10 w-auto sm:h-12" />
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <ActionLink href={links.search} icon="search" className="hidden xl:inline-flex">Search</ActionLink>
            {portals.map((l) => <ActionLink key={l.label} href={l.href} icon={l.label} className="hidden xl:inline-flex">{l.label}</ActionLink>)}
            <ActionLink href={links.requestInfo} icon="info" className="hidden md:inline-flex">Request More Info</ActionLink>
            <a href={links.apply} className="beam inline-flex min-h-11 items-center gap-2 whitespace-nowrap rounded-lg px-2.5 text-sm font-bold uppercase tracking-[0.04em] min-[23rem]:px-4.5 sm:px-5.5">
              <NavIcon name="apply" className="beam-icon sweep-icon icon-apply hidden size-5 sm:block" />
              <span>Apply<span className="hidden sm:inline"> now</span></span>
            </a>
            <MobileMenu />
          </div>
        </div>

        {/* Row 3: main navigation */}
        <div className="hidden bg-mist xl:block">
          <nav aria-label="Main" className="wrap">
            <ul className="-mx-2 flex h-11 justify-between">
              {primaryNav.map((s, i) => {
                const active = open === s.label;
                return (
                  <li key={s.label}>
                    <button
                      ref={(el) => { triggers.current[i] = el; }}
                      type="button"
                      aria-expanded={active}
                      aria-controls="mega-menu"
                      onPointerEnter={(e) => hover(e, s.label)}
                      onPointerLeave={leave}
                      onClick={() => click(s.label)}
                      onKeyDown={(e) => onKeyDown(e, i)}
                      className={`relative flex h-full items-center gap-2 whitespace-nowrap px-2 text-[0.9375rem] font-semibold outline-offset-[-4px] transition-colors min-[90rem]:text-base ${active ? "text-blue" : "text-slate hover:text-blue"}`}
                    >
                      {s.label}
                      <svg viewBox="0 0 12 8" aria-hidden="true" className={`h-1.5 w-2.5 transition-transform duration-200 ${active ? "rotate-180" : "opacity-60"}`}><path d="M1 1.25 6 6.5l5-5.25" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
                      <span aria-hidden="true" className={`absolute inset-x-2 bottom-0 h-0.75 rounded-t-full bg-blue transition-transform duration-200 ${active ? "scale-x-100" : "scale-x-0"}`} />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>

        <div id="mega-menu" onPointerEnter={() => clearTimeout(timer.current)} onPointerLeave={leave} className="absolute inset-x-0 top-full hidden border-t border-line shadow-[0_24px_40px_-20px_rgb(23_38_79/0.35)] xl:block" hidden={!section}>
          {section && <MegaMenu section={section} />}
        </div>
      </header>
    </>
  );
}
