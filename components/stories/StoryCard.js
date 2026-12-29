"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";

function Arrow({ label, flip, onClick }) {
  return (
    <button type="button" aria-label={label} onClick={onClick} className="grid size-11 place-items-center rounded-full border border-line text-blue transition-colors hover:border-gold hover:bg-gold hover:text-navy">
      <svg viewBox="0 0 24 24" aria-hidden="true" className={`size-5 fill-none stroke-current stroke-2 ${flip ? "-scale-x-100" : ""}`}><path d="m9 5 7 7-7 7" /></svg>
    </button>
  );
}

/** One story at a time. The cards share a grid cell, so the height stays put when they change. */
export default function StoryCard({ stories, className = "" }) {
  const [active, setActive] = useState(0);
  const step = (n) => setActive((a) => (a + n + stories.length) % stories.length);

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Student stories" className={`flex flex-col rounded-2xl bg-white p-4 shadow-[0_1.5rem_4rem_-1.5rem_rgb(23_38_79/0.45)] ${className}`}>
      <div aria-live="polite" className="grid grow">
        {stories.map((s, i) => (
          <article key={s.image} className={`col-start-1 row-start-1 flex flex-col transition-opacity duration-300 ${i === active ? "" : "invisible opacity-0"}`}>
            <Photo name={s.image} focus={s.focus} sizes="(min-width: 64rem) 400px, 90vw" className="aspect-[16/10] rounded-xl" />
            <div className="flex grow flex-col px-2 pt-5">
              {s.quote ? (
                <figure>
                  <blockquote className="display-sm text-xl leading-snug">“{s.quote}”</blockquote>
                  <figcaption className="mt-4 leading-snug"><span className="block font-semibold text-blue">{s.name}</span><span className="text-[0.9375rem] text-slate">{s.detail}</span></figcaption>
                </figure>
              ) : (
                <>
                  <h3 className="display-sm text-2xl leading-tight">{s.title}</h3>
                  <p className="mt-2.5 leading-normal text-slate">{s.text}</p>
                </>
              )}
              {s.href && <a href={s.href} className="link mt-auto self-start pt-4 font-semibold text-blue">{s.link}</a>}
            </div>
          </article>
        ))}
      </div>
      {stories.length > 1 && (
        <div className="mt-5 flex items-center justify-between border-t border-line px-2 pt-4">
          <p className="text-[0.9375rem] text-slate">Story {active + 1} of {stories.length}</p>
          <div className="flex gap-2"><Arrow flip label="Previous story" onClick={() => step(-1)} /><Arrow label="Next story" onClick={() => step(1)} /></div>
        </div>
      )}
    </div>
  );
}
