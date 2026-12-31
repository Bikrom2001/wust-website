"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { about, bigTitle } from "./shared";

/** A postcard from Alexandria that turns over: a photo on the front, a short message and a stamp on the back. */
export default function AboutPostcard() {
  const [turned, setTurned] = useState(false);
  return (
    <section aria-labelledby="about-postcard" className="band overflow-hidden bg-mist">
      <div className="wrap grid items-center gap-x-16 gap-y-12 lg:grid-cols-[1fr_1.25fr] xl:gap-x-20">
        <div>
          <h2 id="about-postcard" className={bigTitle}>{about.title}</h2>
          <p className="display-sm mt-4 max-w-[28ch] text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
          <Button href={about.button.href} icon="arrow" tone="brand" className="mt-8 grow-0!">{about.button.label}</Button>
        </div>

        <div>
          <div className="postcards">
            <div aria-hidden="true" className="postcard-under postcard-under-1"><Photo stretch name="commencement" focus="60% 60%" sizes="600px" className="h-full" /></div>
            <div aria-hidden="true" className="postcard-under postcard-under-2"><Photo stretch name="race" focus="40% 50%" sizes="600px" className="h-full" /></div>
            <div className="postcard" data-turned={turned || undefined}>
              <div className="postcard-side" inert={turned}>
                <Photo stretch name="picnic" focus="60% 60%" sizes="(min-width: 64rem) 680px, 92vw" className="h-full rounded-md" />
                <p className="display absolute bottom-[7%] left-[6%] rounded-lg bg-gold px-[0.5em] py-[0.15em] text-[clamp(1.25rem,0.7rem+1.8vw,2.125rem)] leading-tight">Hello from WUST</p>
              </div>
              <div className="postcard-side postcard-back" inert={!turned}>
                <p className="display-sm self-center text-[clamp(0.875rem,0.5rem+1.35vw,1.375rem)] leading-[1.45]">We opened in Virginia in 2008 with a simple belief: a good education should be affordable, welcoming to everyone and useful at work.</p>
                <div className="flex h-full flex-col justify-between border-l-2 border-line pl-[7%]">
                  <div className="relative self-end">
                    <span className="postcard-stamp block"><Photo stretch name="handshake" focus="60% 20%" sizes="120px" className="h-full" /></span>
                    <svg viewBox="0 0 190 90" aria-hidden="true" className="absolute -left-[105%] top-[28%] w-[170%] text-navy/70" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="45" cy="45" r="41" /><circle cx="45" cy="45" r="27" />
                      <path d="M92 22q12-8 24 0t24 0 24 0 24 0M92 38q12-8 24 0t24 0 24 0 24 0M92 54q12-8 24 0t24 0 24 0 24 0M92 70q12-8 24 0t24 0 24 0 24 0" />
                      <text x="45" y="51" textAnchor="middle" fill="currentColor" stroke="none" className="text-[17px] font-bold">2008</text>
                    </svg>
                  </div>
                  <address className="grid gap-[0.35em] text-[clamp(0.75rem,0.5rem+1vw,1.0625rem)] font-semibold not-italic leading-snug [&>span]:border-b [&>span]:border-line [&>span]:pb-[0.3em]">
                    <span>WUST</span><span>2900 Eisenhower Avenue</span><span>Alexandria, VA 22314</span>
                  </address>
                </div>
              </div>
            </div>
          </div>
          <p className="mt-10 text-center">
            <button type="button" onClick={() => setTurned(!turned)} className="inline-flex min-h-12 items-center gap-2.5 rounded-lg border-2 border-navy bg-white px-5 font-semibold transition-colors hover:bg-navy hover:text-white">
              <NavIcon name="cycle" className={`size-5 stroke-2 transition-transform duration-700 ${turned ? "rotate-180" : ""}`} />{turned ? "Show the photo" : "Read the back"}
            </button>
          </p>
        </div>
      </div>
    </section>
  );
}
