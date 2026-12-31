import Button from "@/components/ui/Button";
import InView from "@/components/ui/InView";
import Photo from "@/components/ui/Photo";
import { about } from "./shared";

/** A photo that sits in a line of text like a word, and opens when the sentence comes into view. */
const Word = ({ name, focus, order, wide }) => (
  <span className={`about-word ${wide ? "about-word-wide" : ""}`} style={{ "--order": order }}>
    <Photo stretch name={name} focus={focus} sizes="260px" className="h-full rounded-full" />
  </span>
);

/** The university in one large sentence, with its own photos set between the words. */
export default function AboutSentence() {
  return (
    <section aria-labelledby="about-sentence" className="wrap band bg-mist">
      <h2 id="about-sentence" className="display-sm text-sub">{about.title}</h2>
      <InView className="mt-6" threshold={0.25}>
        <div className="about-sentence display">
          Since <span className="rounded-full bg-gold px-[0.32em]">2008</span> we have taught business, technology <Word name="bsitHd" focus="70% 25%" order={0} wide /> and health sciences in Alexandria, Virginia, <Word name="building" focus="40% 45%" order={1} /> just outside Washington, DC. <Word name="commencement" focus="60% 60%" order={2} wide />
        </div>
      </InView>
      <div className="mt-10 grid items-end gap-x-16 gap-y-8 border-t-2 border-navy pt-8 lg:mt-14 lg:grid-cols-[1.4fr_auto]">
        <p className="max-w-[62ch] text-lg leading-relaxed text-slate lg:text-xl lg:leading-relaxed">Our degrees are career-focused, our training is practical, and our career services help with the job search.</p>
        <Button href={about.button.href} icon="arrow" tone="brand" className="grow-0! justify-self-start">{about.button.label}</Button>
      </div>
    </section>
  );
}
