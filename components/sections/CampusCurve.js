"use client";

import { useEffect, useRef, useState } from "react";
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";
import { campusLife, campusPhotos, moments } from "@/data/campus";
import { Arrows, useSlider } from "./programs/slider";

const step = 15; // degrees between two photos
const total = campusPhotos.length * step;
const speed = 2.2; // degrees a second

/** The angle of photo `i` when the row has moved by `turn` degrees. 0 is the middle. A photo that leaves on one side returns on the other. */
const angle = (i, turn) => ((((i * step + turn) % total) + total * 1.5) % total) - total / 2;
/** Photos further round than this are beside or behind the viewer. */
const hidden = (a) => Math.abs(a) > 58;

// `sizes` is wider than the frames on this page, because a wide photo in a tall frame is cropped at the sides.
/** A row of photos that curves around the viewer and drifts by until `paused`. It can be dragged. */
function Curve({ paused }) {
  const row = useRef(null);
  const turn = useRef(0);
  const held = useRef(null);

  const place = () => {
    [...row.current.children].forEach((el, i) => {
      const a = angle(i, turn.current);
      el.style.setProperty("--a", a.toFixed(3));
      el.style.visibility = hidden(a) ? "hidden" : "";
    });
  };

  // Moves only while the row is in view.
  useEffect(() => {
    if (paused) return;
    let frame, last;
    const tick = (now) => {
      if (last && !held.current) { turn.current -= Math.min(now - last, 60) / 1000 * speed; place(); }
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = undefined;
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(row.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [paused]);

  const release = (e) => { held.current = null; delete e.currentTarget.dataset.held; };

  return (
    <ul
      ref={row}
      aria-label="Photos of campus life"
      className="curve"
      onPointerDown={(e) => {
        if (e.button) return;
        held.current = { x: e.clientX, turn: turn.current, width: row.current.children[0].offsetWidth };
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.dataset.held = "";
      }}
      onPointerMove={(e) => {
        if (!held.current) return;
        turn.current = held.current.turn + (e.clientX - held.current.x) / held.current.width * step;
        place();
      }}
      onPointerUp={release}
      onPointerCancel={release}
    >
      {campusPhotos.map((p, i) => {
        const a = angle(i, 0);
        return (
          <li key={p.image} className="curve-photo" style={{ "--a": a, visibility: hidden(a) ? "hidden" : undefined }}>
            <Photo stretch name={p.image} focus={p.focus} imageClass={p.imageClass} quality={90} sizes="(min-width: 64rem) 75vw, 130vw" className="h-full" />
          </li>
        );
      })}
    </ul>
  );
}

/** Curved photos over a slider of campus stories, on a dark ground with rings of light. */
export default function CampusCurve() {
  const { ref, view, move } = useSlider();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setPaused(true);
  }, []);

  return (
    <section id="campus-life" aria-labelledby="campus-title" className="on-dark curve-ground band py-10! lg:py-12! overflow-hidden text-white">
      <div className="wrap text-center">
        <p className="text-xl font-bold">{campusLife.question}</p>
        <h2 id="campus-title" className="display mt-2 text-[clamp(2.375rem,1.8rem+2.4vw,3.75rem)] leading-[1.08] text-gold">{campusLife.title}</h2>
        <p className="mx-auto mt-4 max-w-[76ch] text-balance text-lg leading-relaxed text-white/90">{campusLife.intro}</p>
      </div>

      <div className="mt-6 lg:mt-4"><Curve paused={paused} /></div>

      <div className="wrap mt-5 lg:mt-7">
        <div className="mx-auto max-w-[70rem]">
          <ul ref={ref} className="slider relative flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth rounded-2xl">
            {moments.map((m) => (
              <li key={m.title} className="on-light group flex w-full shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white text-navy sm:grid sm:grid-cols-2">
                <div className="flex flex-col items-start justify-center p-6 sm:p-8 lg:p-12">
                  <p className="flex items-center gap-2 font-semibold text-slate"><NavIcon name={m.icon} className="size-6 text-navy" />{m.kind}</p>
                  <h3 className="display mt-3 text-[1.75rem] leading-tight lg:text-[2.375rem]">{m.month ? <>{m.title} <span className="whitespace-nowrap">· {m.month}</span></> : m.title}</h3>
                  {m.facts && <p className="mt-2.5 leading-snug text-slate">{m.facts.map((f, i) => <span key={f}>{i > 0 && " "}<span className="whitespace-nowrap">{f}{i < m.facts.length - 1 && " ·"}</span></span>)}</p>}
                  <p className="mt-3 max-w-[40ch] leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{m.text}</p>
                  <Button href={m.href} icon="arrow" tone="goldSweep" className="mt-6 max-sm:grow-0! max-sm:px-5!">{m.link}</Button>
                </div>
                {/* All cards are as tall as the longest one. On a phone the photo takes the room a short text leaves. */}
                <div className="zoom relative min-h-56 overflow-hidden max-sm:order-first max-sm:grow sm:min-h-80 lg:min-h-[24rem]"><div className="absolute inset-0"><Photo stretch name={m.image} focus={m.focus} imageClass={m.imageClass} quality={90} sizes="(min-width: 40rem) 1100px, 190vw" className="h-full" /></div></div>
              </li>
            ))}
          </ul>
          <div className="mt-7 flex items-center gap-6">
            <span aria-hidden="true" className="relative h-1 grow overflow-hidden rounded-full bg-white/25"><span className="absolute inset-y-0 rounded-full bg-gold" style={{ left: `${view.start * 100}%`, width: `${view.size * 100}%` }} /></span>
            <div className="flex gap-2">
              {/* Stops and starts the curved photos above. */}
              <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Move the photos" : "Stop the photos"} className="grid size-12 place-items-center rounded-lg border border-white/40 text-white transition-colors hover:border-gold hover:bg-gold hover:text-navy">
                <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4.5" fill="currentColor"><path d={paused ? "M6 3.500v13l10.500-6.500z" : "M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z"} /></svg>
              </button>
              <Arrows move={move} dark labels={["Previous story", "Next story"]} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
