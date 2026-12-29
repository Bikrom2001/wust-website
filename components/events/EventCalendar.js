"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";
import { kinds } from "@/data/events";
import { format } from "@/lib/dates";
import { calendarFile, countdown, tones } from "@/lib/events";

const weekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

const past = "bg-mist text-slate";

const monthOf = (iso) => iso.slice(0, 7);
const iso = (date) => date.toISOString().slice(0, 10);

/** Six full weeks around a month, so the page keeps its height as months change. */
function monthGrid(month) {
  const day = new Date(`${month}-01T12:00:00Z`);
  day.setUTCDate(1 - day.getUTCDay());
  return Array.from({ length: 42 }, () => {
    const value = iso(day);
    day.setUTCDate(day.getUTCDate() + 1);
    return value;
  });
}

function shiftMonth(month, step) {
  const [y, m] = month.split("-").map(Number);
  return iso(new Date(Date.UTC(y, m - 1 + step, 1))).slice(0, 7);
}

function Chevron({ back = false }) {
  return <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${back ? "rotate-180" : ""}`}><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>;
}

export default function EventCalendar({ events, today }) {
  const next = events.filter((e) => e.date >= today);
  const [selected, setSelected] = useState(next[0]);
  const [month, setMonth] = useState(monthOf(next[0].date));

  const byDate = Object.fromEntries(events.map((e) => [e.date, e]));
  const first = monthOf(today);
  const last = monthOf(events.at(-1).date);
  const kind = kinds[selected.kind];
  const ownPhoto = selected?.kind !== "closed";

  const turn = (step) => {
    const target = shiftMonth(month, step);
    setMonth(target);
    const event = events.find((e) => monthOf(e.date) === target && e.date >= today) ?? events.find((e) => monthOf(e.date) === target);
    if (event) setSelected(event);
  };

  const arrow = "grid size-11 place-items-center rounded-full border border-line text-blue transition-colors enabled:hover:border-blue enabled:hover:bg-blue enabled:hover:text-white disabled:opacity-40";

  return (
      <div className="on-light mt-9 grid overflow-hidden rounded-card bg-white text-navy lg:mt-12 lg:grid-cols-[8fr_5fr]">
        <div className="p-4 sm:p-7 xl:p-9">
          <div className="flex items-center justify-between gap-4">
            <h3 aria-live="polite" className="display text-[1.625rem] leading-tight sm:text-[2rem]">{format(`${month}-01`, { month: "long", year: "numeric" })}</h3>
            <div className="flex gap-2">
              <button type="button" onClick={() => turn(-1)} disabled={month <= first} aria-label="Previous month" className={arrow}><Chevron back /></button>
              <button type="button" onClick={() => turn(1)} disabled={month >= last} aria-label="Next month" className={arrow}><Chevron /></button>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-7 gap-1 sm:gap-1.5">
            {weekdays.map((d) => <span key={d} className="pb-1 text-center text-[0.9375rem] font-semibold text-slate sm:pl-2.5 sm:text-left"><abbr title={d} className="no-underline">{d.slice(0, 3)}</abbr></span>)}
            {monthGrid(month).map((date) => {
              const event = byDate[date];
              const inMonth = monthOf(date) === month;
              const box = "flex h-12 flex-col items-center justify-center rounded-lg text-left leading-none sm:h-[4.75rem] sm:items-start sm:justify-between sm:p-2.5";
              const number = <span className="text-[1.0625rem] font-semibold">{Number(date.slice(8))}</span>;
              if (!event || !inMonth) {
                return (
                  <div key={date} className={`${box} ${inMonth ? "" : "text-slate/45"} ${date === today ? "ring-2 ring-inset ring-line" : ""}`} aria-hidden={!inMonth}>
                    {number}
                    {date === today && <span className="hidden text-[0.8125rem] font-medium text-slate sm:block">Today</span>}
                  </div>
                );
              }
              return (
                <button
                  key={date}
                  type="button"
                  aria-pressed={event === selected}
                  aria-label={`${format(date)}: ${event.title}`}
                  onClick={() => setSelected(event)}
                  className={`${box} transition-shadow hover:shadow-[0_8px_18px_-8px_rgb(23_38_79/0.55)] ${date < today ? past : tones[event.kind]} ${event === selected ? "outline-3 outline-offset-2 outline-gold" : ""}`}
                >
                  {number}
                  <span className="hidden text-[0.8125rem] font-semibold leading-[1.1] sm:block">{event.short}</span>
                </button>
              );
            })}
          </div>

          <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-[0.9375rem] text-slate">
            {Object.entries(kinds).map(([id, k]) => <li key={id} className="flex items-center gap-2"><span className={`size-3.5 rounded ${tones[id]}`} />{k.label}</li>)}
          </ul>
        </div>

        <div className="grid border-t border-line sm:max-lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:border-l lg:border-t-0">
          <Photo stretch key={selected.date} name={(ownPhoto && selected.image) || kind.image} focus={(ownPhoto && selected.focus) || kind.focus} sizes="(min-width: 1024px) 520px, 100vw" className="aspect-[16/10] sm:max-lg:aspect-auto sm:max-lg:h-full lg:aspect-[16/11]" />
          <div aria-live="polite" className="flex flex-col items-start p-6 sm:p-7 xl:p-9">
            <p className="font-semibold text-blue">{countdown(selected.date, today)}</p>
            <h4 className="display mt-1.5 text-[1.5rem] leading-tight xl:text-[1.875rem]">{selected.title}</h4>
            <p className="mt-3 leading-snug">{format(selected.date, { weekday: "long", month: "long", day: "numeric", year: "numeric" })}</p>
            <p className="mt-1 leading-snug text-slate">{selected.time ? [selected.time, selected.place].filter(Boolean).join(", ") : selected.note ?? (selected.kind === "closed" ? "The university is closed all day." : kind.label)}</p>
            {selected.date >= today && (
              <a href={calendarFile(selected)} download={`wust-${selected.date}.ics`} className="mt-6 inline-flex min-h-12 items-center rounded-lg bg-blue px-5 font-semibold text-white transition-colors hover:bg-primary-hover lg:mt-auto">Add to my calendar</a>
            )}
          </div>
        </div>
      </div>
  );
}
