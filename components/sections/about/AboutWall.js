"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { about, bigTitle } from "./shared";

const columns = [
  [{ photo: "handshake", focus: "50% 25%", tall: true }, { fact: "2008", text: "The year we opened in Virginia", look: "bg-gold text-navy" }, { photo: "race", focus: "8% 40%" }, { photo: "class2025", focus: "40% 70%", tall: true }],
  [{ photo: "classroom", focus: "46% 30%" }, { photo: "family", focus: "62% 20%", tall: true }, { fact: "3 schools", text: "Business, Information Technology and Health Sciences", look: "bg-navy text-white" }, { photo: "ctf", focus: "50% 70%" }],
];

function Tile({ tile }) {
  if (tile.fact) {
    return (
      <div className={`flex h-48 flex-col justify-end rounded-2xl p-5 lg:h-56 lg:p-6 ${tile.look}`}>
        <p className="display text-[2rem] leading-none sm:text-[2.75rem]">{tile.fact}</p>
        <p className="mt-2 font-semibold leading-snug">{tile.text}</p>
      </div>
    );
  }
  return <Photo name={tile.photo} focus={tile.focus} sizes="(min-width: 64rem) 330px, 46vw" className={`rounded-2xl ${tile.tall ? "h-72 lg:h-96" : "h-48 lg:h-56"}`} />;
}

/** Two columns of photos and facts that drift past each other beside the text. They wait while pointed at or paused. */
export default function AboutWall() {
  const [paused, setPaused] = useState(false);
  return (
    <section aria-labelledby="about-wall" className="wrap bg-mist">
      <div className="grid items-center gap-x-16 lg:grid-cols-[1fr_1.1fr] xl:gap-x-24">
        <div className="pb-10 pt-16 lg:py-20">
          <h2 id="about-wall" className={bigTitle}>{about.title}</h2>
          <p className="display-sm mt-4 max-w-[28ch] text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
          <p className="mt-4 max-w-[60ch] leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
          <ul className="mt-7 grid gap-3 border-l-4 border-gold pl-5 text-lg font-semibold leading-snug">
            <li>Career-focused degrees</li><li>Practical training</li><li>Help with the job search</li>
          </ul>
          <Button href={about.button.href} icon="arrow" tone="brand" className="mt-9 grow-0!">{about.button.label}</Button>
        </div>
        <div className="relative">
          <div className="about-wall" data-paused={paused || undefined}>
            {columns.map((tiles, c) => (
              <div key={c} className="about-wall-column">
                {[0, 1].map((copy) => <div key={copy} aria-hidden={copy ? "true" : undefined} className="grid gap-4 pb-4">{tiles.map((t, i) => <Tile key={i} tile={t} />)}</div>)}
              </div>
            ))}
          </div>
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Move the photos" : "Stop the photos"} className="absolute bottom-5 right-5 grid size-12 place-items-center rounded-full bg-white text-navy shadow-[0_0.25rem_1rem_rgb(23_38_79/0.35)] transition-colors hover:bg-gold">
            {paused ? <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" fill="currentColor"><path d="M6 3.500v13l10.500-6.500z" /></svg> : <svg viewBox="0 0 20 20" aria-hidden="true" className="size-5" fill="currentColor"><path d="M5 3.500h3.500v13H5zM11.500 3.500H15v13h-3.500z" /></svg>}
          </button>
        </div>
      </div>
    </section>
  );
}
