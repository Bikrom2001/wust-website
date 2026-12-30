"use client";

import { useRef, useState } from "react";
import InView from "./InView";
import NavIcon from "./NavIcon";

/** One large panel at a time, with a tab for each. It moves on by itself when the bar on the open tab is full, and waits while it is pointed at, focused or paused. Styles: .story. */
export default function StoryTabs({ items, label }) {
  const [open, setOpen] = useState(0);
  const [paused, setPaused] = useState(false);
  const tabs = useRef([]);
  const go = (i) => setOpen((i + items.length) % items.length);

  const onKeyDown = (e) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (open + step + items.length) % items.length;
    setOpen(next);
    tabs.current[next].focus();
  };

  return (
    <InView className="story on-dark" data-paused={paused || undefined}>
      <div className="story-panels">
        {items.map((item, i) => (
          <div key={item.id} id={`story-${item.id}`} role="tabpanel" aria-labelledby={`story-tab-${item.id}`} inert={i !== open} data-open={i === open || undefined} className="story-panel">{item.panel}</div>
        ))}
        <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play the slides" : "Pause the slides"} className="story-pause">
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" fill="currentColor"><path d={paused ? "M6 3.500v13l10.500-6.500z" : "M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z"} /></svg>
        </button>
      </div>
      <div role="tablist" aria-label={label} onKeyDown={onKeyDown} className="grid grid-cols-4">
        {items.map((item, i) => (
          <button key={item.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`story-tab-${item.id}`} aria-controls={`story-${item.id}`} aria-selected={i === open} tabIndex={i === open ? 0 : -1} onClick={() => go(i)} className="story-tab">
            <span aria-hidden="true" className="story-bar">{i === open && <span onAnimationEnd={() => go(open + 1)} />}</span>
            <NavIcon name={item.icon} className="size-7 shrink-0 stroke-[1.5]" />
            <span>{item.tab}</span>
          </button>
        ))}
      </div>
    </InView>
  );
}
