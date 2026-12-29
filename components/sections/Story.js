import Button from "@/components/ui/Button";
import VideoCard from "@/components/ui/VideoCard";
import { mission, story, video } from "@/data/story";

const icons = {
  degree: <path d="M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5ZM6.5 11.6V16c1.4 1.5 3.3 2.2 5.5 2.2s4.1-.7 5.5-2.2v-4.4M21.5 9.5v5.5" />,
  skills: <path d="M8.5 7 3.5 12l5 5M15.5 7l5 5-5 5M13.5 4.5l-3 15" />,
  career: <path d="M4 8h16v11H4zM9 8V5.5h6V8M4 13h16M12 12v2" />,
};

/** A blue card with a video that rises out of its top edge. WUST's three-part mission closes the card. */
export default function Story() {
  return (
    <section id="story" aria-labelledby="story-title" className="wrap pb-[clamp(4rem,2.5rem+4.5vw,7rem)] pt-[clamp(4rem,2.5rem+4.5vw,7rem)] xl:pt-40">
      <div className="on-dark rounded-3xl bg-blue px-5 pb-8 pt-5 text-white sm:px-8 sm:pt-8 lg:p-10 xl:px-14 xl:pb-11 xl:pt-0">
        <div className="grid gap-x-12 gap-y-8 xl:grid-cols-[5fr_8fr]">
          <div className="order-2 xl:order-1 xl:pb-12 xl:pt-14">
            <h2 id="story-title" className="display max-w-[12ch] text-title">{story.title}</h2>
            <p className="mt-5 max-w-[46ch] leading-relaxed text-white/90 xl:text-lg xl:leading-relaxed">{story.text}</p>
            <Button href={story.button.href} tone="clear" className="mt-7">{story.button.label}</Button>
          </div>
          <div className="order-1 xl:order-2 xl:-mt-14">
            <VideoCard video={video} badge={story.since} className="xl:shadow-[0_1.75rem_3.5rem_-1.5rem_rgb(23_38_79/0.75)]" />
          </div>
        </div>

        <ul className="mt-9 grid gap-7 border-t border-white/25 pt-8 sm:grid-cols-3 sm:gap-8 xl:mt-0 xl:gap-12 xl:pt-10">
          {mission.map((m) => (
            <li key={m.title} className="flex gap-4 sm:max-lg:flex-col">
              <span className="grid size-13 shrink-0 place-items-center rounded-lg bg-white text-blue">
                <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-none stroke-current stroke-[1.75] [stroke-linecap:round] [stroke-linejoin:round]">{icons[m.icon]}</svg>
              </span>
              <div>
                <h3 className="display-sm text-sub">{m.title}</h3>
                <p className="mt-1 leading-snug text-white/90">{m.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
