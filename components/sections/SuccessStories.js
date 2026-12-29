import StoryCard from "@/components/stories/StoryCard";
import Button from "@/components/ui/Button";
import Photo from "@/components/ui/Photo";
import { results, sources, stories, success } from "@/data/stories";

/** A wide graduation photo, a story card that hangs over its lower right corner, and survey results beside it. */
export default function SuccessStories() {
  return (
    <section id="stories" aria-labelledby="stories-title" className="wrap band">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5">
        <h2 id="stories-title" className="display text-title">{success.title}</h2>
        <Button href={success.button.href}>{success.button.label}</Button>
      </div>

      <Photo name={success.photo} focus="46% 100%" sizes="(min-width: 87rem) 84rem, 92vw" className="mt-10 aspect-[4/3] rounded-2xl sm:aspect-[2/1] lg:aspect-[1344/500]" />

      <div className="gap-x-12 lg:grid lg:grid-cols-[1fr_25rem] xl:gap-x-20">
        <StoryCard stories={stories} className="relative z-10 mx-4 -mt-10 sm:mx-auto sm:-mt-16 sm:max-w-md lg:col-start-2 lg:row-start-1 lg:-mt-64 lg:ml-0 lg:mr-8 lg:max-w-none xl:mr-10" />

        <div className="mt-12 lg:col-start-1 lg:row-start-1 lg:mt-14">
          <dl className="grid gap-y-6 sm:grid-cols-3">
            {results.map((r) => (
              <div key={r.figure} className="flex items-center gap-5 border-line max-sm:border-b max-sm:pb-6 sm:block sm:border-l sm:px-5 sm:first:border-l-0 sm:first:pl-0 xl:px-8">
                <dd className="display order-first text-[clamp(3rem,2.2rem+2.2vw,4.25rem)] leading-none text-blue">{r.figure}</dd>
                <dt className="leading-snug sm:mt-4 text-balance sm:max-w-[18ch]">{r.label}</dt>
              </div>
            ))}
          </dl>
          <p className="mt-9 text-[0.9375rem] leading-relaxed text-slate">
            {sources.text}{" "}
            {sources.links.map((l) => <a key={l.href} href={l.href} className="link mr-5 inline-block font-semibold text-navy">{l.label}</a>)}
          </p>
        </div>
      </div>
    </section>
  );
}
