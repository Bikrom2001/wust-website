"use client";

import { useState } from "react";
import Photo from "@/components/ui/Photo";

/** Shows a photo until someone presses play, so nothing loads from YouTube before that. */
export default function VideoCard({ video, badge, className = "" }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`relative aspect-video overflow-hidden rounded-2xl bg-navy ${className}`}>
      {playing ? (
        <iframe
          ref={(el) => el?.focus()}
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
          title={video.title}
          allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`Play video: ${video.title}, ${video.length}`} className="group absolute inset-0 text-left focus-visible:-outline-offset-4">
          <span className="absolute inset-0 block"><Photo stretch name={video.image} focus={video.focus} sizes="(min-width: 64rem) 56vw, 92vw" className="zoom h-full" /></span>
          <span aria-hidden="true" className="video-shade absolute inset-0" />
          {badge && <span className="absolute left-6 top-6 rounded-md bg-gold px-3 py-1 font-semibold text-navy max-sm:hidden">{badge}</span>}
          <span aria-hidden="true" className="absolute bottom-4 left-4 flex items-center gap-3.5 text-white sm:bottom-6 sm:left-6 sm:gap-4">
            <span className="grid size-14 place-items-center rounded-full bg-gold text-navy transition-transform duration-300 group-hover:scale-110 sm:size-18">
              <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current sm:size-8"><path d="M7 4.5v15a1 1 0 0 0 1.5.86l12.5-7.5a1 1 0 0 0 0-1.72L8.5 3.64A1 1 0 0 0 7 4.5Z" /></svg>
            </span>
            <span className="leading-tight">
              <span className="display-sm block text-lg sm:text-[1.375rem]">Watch the video</span>
              <span className="mt-1 block">{video.length}</span>
            </span>
          </span>
        </button>
      )}
    </div>
  );
}
