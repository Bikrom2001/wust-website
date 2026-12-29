"use client";

import { useEffect, useRef, useState } from "react";
import { bannerVideo } from "@/data/images";

/** Silent looping film behind the hero. Stays on the still image if the visitor prefers less motion. */
export default function BannerVideo() {
  const video = useRef(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.current.play().catch(() => {}); // blocked autoplay simply leaves the poster showing
  }, []);

  const toggle = () => (playing ? video.current.pause() : video.current.play());

  return (
    <>
      <video
        ref={video}
        data-playing={playing || undefined} // the banner text moves only while the film plays; see .hero-rise in app/globals.css
        muted
        loop
        playsInline
        preload="metadata"
        poster={bannerVideo.poster}
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 size-full object-cover"
      >
        <source src={bannerVideo.hd} type="video/mp4" media="(min-width: 48rem)" />
        <source src={bannerVideo.mp4} type="video/mp4" />
      </video>
      <div aria-hidden="true" className="hero-shade absolute inset-0" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause background video" : "Play background video"}
        className="absolute right-(--gutter) top-5 lg:top-8 z-10 grid size-11 place-items-center rounded-full border border-white/80 bg-navy/45 text-white transition-colors hover:bg-white hover:text-navy"
      >
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
          {playing ? <path d="M3 2h3.5v12H3zM9.5 2H13v12H9.5z" /> : <path d="M4 1.8v12.4L14 8z" />}
        </svg>
      </button>
    </>
  );
}
