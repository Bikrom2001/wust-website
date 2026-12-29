"use client";

import { useRef } from "react";
import Photo from "@/components/ui/Photo";
import { format } from "@/lib/dates";

function Chevron({ back }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${back ? "rotate-180" : ""}`}><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>;
}

/** The white panel rises to show the summary on hover or keyboard focus. Touch screens always show the link. */
function NewsCard({ story }) {
  return (
    <li className="group relative h-[27rem] w-[78vw] max-w-88 shrink-0 snap-start overflow-hidden rounded-2xl bg-navy sm:w-[42vw] lg:h-[30rem] lg:w-[calc((100%-2.5rem)/3)] lg:max-w-none xl:w-[calc((100%-3.75rem)/4)]">
      <div className="absolute inset-0"><Photo stretch name={story.image} focus={story.focus} imageClass={story.imageClass} sizes="1200px" className="zoom h-full" /></div>
      <div className="news-shade absolute inset-0" />
      <div className="absolute inset-x-3 bottom-3 rounded-xl bg-white p-5">
        <p className="flex items-center justify-between gap-3 text-[0.9375rem]">
          <span className="font-semibold text-blue">{story.category}</span>
          <time dateTime={story.date} className="shrink-0 text-slate">{format(story.date, { month: "short", day: "numeric" })}</time>
        </p>
        <h3 className="display-sm mt-2 text-[1.1875rem] leading-snug"><a href={story.href} className="after:absolute after:inset-[-100vh_-0.75rem_-0.75rem]">{story.title}</a></h3>
        <div className="news-more grid transition-[grid-template-rows] duration-400 ease-[cubic-bezier(0.2,0.7,0.2,1)]">
          <div className="min-h-0 overflow-hidden">
            <p className="pt-2 leading-snug text-slate">{story.summary}</p>
            <p aria-hidden="true" className="flex items-center gap-1.5 pt-3 font-semibold text-blue">Read the story <Chevron /></p>
          </div>
        </div>
      </div>
    </li>
  );
}

export default function NewsRow({ stories, title, children }) {
  const row = useRef(null);
  const move = (step) => {
    const el = row.current;
    const max = el.scrollWidth - el.clientWidth;
    const card = el.children[1].offsetLeft - el.children[0].offsetLeft;
    const atEdge = step > 0 ? el.scrollLeft > max - 4 : el.scrollLeft < 4;
    el.scrollTo({ left: atEdge ? (step > 0 ? 0 : max) : el.scrollLeft + step * card });
  };
  const arrow = "grid size-12 place-items-center rounded-full border border-line bg-white text-blue transition-colors hover:border-blue hover:bg-blue hover:text-white";
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        {title}
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => move(-1)} aria-label="Previous stories" className={arrow}><Chevron back /></button>
          <button type="button" onClick={() => move(1)} aria-label="More stories" className={arrow}><Chevron /></button>
          <div className="ml-2">{children}</div>
        </div>
      </div>
      <ul ref={row} className="slider -mx-(--gutter) mt-7 flex snap-x snap-mandatory scroll-px-(--gutter) gap-4 overflow-x-auto scroll-smooth px-(--gutter) lg:mx-0 lg:mt-9 lg:scroll-px-0 lg:gap-5 lg:rounded-2xl lg:px-0">
        {stories.map((s) => <NewsCard key={s.href} story={s} />)}
      </ul>
    </>
  );
}
