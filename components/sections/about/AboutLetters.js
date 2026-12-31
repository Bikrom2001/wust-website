import Button from "@/components/ui/Button";
import { images } from "@/data/images";
import { about, bigTitle } from "./shared";

const letters = [
  { letter: "W", word: "Washington", text: "Our campus is in Alexandria, Virginia, just outside Washington, DC.", photo: "building", at: "40% 40%", size: "150% auto" },
  { letter: "U", word: "University", text: "An accredited university that has taught working skills since 2008.", photo: "commencement", at: "60% 60%", size: "auto 190%" },
  { letter: "S", word: "Science", text: "Data science, clinical lab science and medical programs.", photo: "mac", at: "46% 75%", size: "auto 135%" },
  { letter: "T", word: "Technology", text: "IT, cybersecurity and software, taught by people from the field.", photo: "madsaiHd", at: "88% 40%", size: "auto 125%" },
];

/** The four letters of the name as windows onto the university, each with what it stands for. */
export default function AboutLetters() {
  return (
    <section aria-labelledby="about-letters" className="wrap band">
      <div className="grid items-end gap-x-16 gap-y-4 lg:grid-cols-[1fr_1.1fr]">
        <div>
          <h2 id="about-letters" className={bigTitle}>{about.title}</h2>
          <p className="display-sm mt-4 max-w-[28ch] text-[1.375rem] leading-snug lg:text-[1.625rem]">{about.lead}</p>
        </div>
        <p className="leading-relaxed text-slate lg:text-lg lg:leading-relaxed">{about.text}</p>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-x-5 gap-y-9 lg:mt-8 lg:grid-cols-4 lg:gap-x-8">
        {letters.map((l) => (
          <li key={l.word} className="about-letter-item">
            <span aria-hidden="true" className="about-letter" style={{ backgroundImage: `url("${images[l.photo].src}")`, backgroundPosition: l.at, backgroundSize: l.size }}>{l.letter}</span>
            <h3 className="display about-letter-word text-[1.375rem] leading-tight sm:text-[1.75rem] lg:text-[2rem]">{l.word}</h3>
            <p className="mt-3 max-w-[30ch] leading-snug text-slate">{l.text}</p>
          </li>
        ))}
      </ul>
      <Button href={about.button.href} icon="arrow" tone="brand" className="mt-10 grow-0!">{about.button.label}</Button>
    </section>
  );
}
