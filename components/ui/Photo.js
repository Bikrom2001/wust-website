import Image from "next/image";
import { images } from "@/data/images";

/** A cropped photo from data/images.js. Set the shape with an aspect or height class; `stretch` fills the parent. */
export default function Photo({ name, sizes, focus = "50% 50%", caption, captionClass = "text-slate", className = "", imageClass = "", priority = false, quality, stretch = false }) {
  const { src, alt } = images[name];
  return (
    <figure className={stretch ? "h-full" : undefined}>
      <div className={`relative overflow-hidden bg-line ${className}`}>
        <Image src={src} alt={alt} fill sizes={sizes} quality={quality} preload={priority} className={`object-cover ${imageClass}`} style={{ objectPosition: focus }} />
      </div>
      {caption && <figcaption className={`mt-3 text-sm ${captionClass}`}>{caption}</figcaption>}
    </figure>
  );
}
