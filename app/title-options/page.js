// TEMPORARY: five title designs for the programs section, to choose from. Delete this folder afterwards.
import Button from "@/components/ui/Button";
import NavIcon from "@/components/ui/NavIcon";
import Photo from "@/components/ui/Photo";

const text = "Bachelor’s and master’s degrees in business and technology.";
const big = "display text-[clamp(2.375rem,1.8rem+2.4vw,3.75rem)] leading-[1.08]";

function Arrows({ className = "" }) {
  return (
    <div className={`flex shrink-0 gap-2 ${className}`}>
      {[true, false].map((back) => (
        <span key={String(back)} className="grid size-12 place-items-center rounded-lg border border-line text-navy transition-colors hover:border-navy hover:bg-navy hover:text-white">
          <svg viewBox="0 0 20 20" aria-hidden="true" className={`size-5 ${back ? "rotate-180" : ""}`}><path d="m7 3 7 7-7 7" fill="none" stroke="currentColor" strokeWidth="2.25" /></svg>
        </span>
      ))}
    </div>
  );
}

function Label({ children }) {
  return <p className="flex items-center gap-2.5 text-[0.9375rem] font-bold uppercase tracking-[0.06em] text-navy"><NavIcon name="cap" className="size-7 stroke-[1.5]" />{children}</p>;
}

const Rule = ({ flip }) => <span aria-hidden="true" className={`h-0.5 w-10 sm:w-20 ${flip ? "bg-linear-to-l" : "bg-linear-to-r"} from-transparent to-gold`} />;

const options = [
  <div key="1" className="flex flex-col items-center text-center">
    <div className="flex items-center gap-4"><Rule /><Label>Our programs</Label><Rule flip /></div>
    <h2 className={`${big} mt-4`}>Find Your Program</h2>
    <p className="mt-3 text-lg text-slate">{text}</p>
  </div>,

  <div key="2" className="flex items-end justify-between gap-6">
    <div>
      <Label>Our programs</Label>
      <h2 className={`${big} mt-3`}>Find Your Program</h2>
      <p className="mt-3 text-lg text-slate">{text}</p>
    </div>
    <Arrows className="max-sm:hidden" />
  </div>,

  <div key="3" className="relative isolate pt-8 text-center sm:pt-14">
    <span aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 select-none text-[clamp(3.5rem,13vw,10rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.03em] text-mist">Programs</span>
    <h2 className={big}>Find Your Program</h2>
    <p className="mt-3 text-lg text-slate">{text}</p>
    <span aria-hidden="true" className="mx-auto mt-5 block h-1 w-16 rounded-full bg-gold" />
  </div>,

  <div key="4">
    <div className="flex items-center gap-6">
      <h2 className={big}>Find Your Program</h2>
      <span aria-hidden="true" className="relative h-px grow bg-line before:absolute before:-top-px before:left-0 before:h-0.75 before:w-20 before:bg-gold max-sm:hidden" />
      <Arrows className="max-sm:hidden" />
    </div>
    <p className="mt-3 text-lg text-slate">{text}</p>
  </div>,

  <div key="5" className="flex flex-col gap-5 rounded-card bg-mist p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
    <h2 className="text-[clamp(2.375rem,1.8rem+2.4vw,3.75rem)] leading-[1.02] tracking-[-0.028em]"><span className="block font-normal text-slate">Find Your</span><span className="block font-extrabold">Program</span></h2>
    <div className="border-gold lg:border-l-3 lg:pl-8">
      <p className="max-w-[30ch] text-lg leading-relaxed text-slate">{text}</p>
      <Button href="https://wust.edu/academics/menu" className="mt-4">View all programs</Button>
    </div>
  </div>,
];

const photos = [["bsba", "45% 40%", "grow-[4.8]"], ["bsit", "85% 30%", "grow"], ["mba", "60% 45%", "grow"], ["msit", "75% 40%", "grow"], ["mscs", "50% 50%", "grow"]];

export default function TitleOptions() {
  return (
    <div className="pb-20 pt-10">
      {options.map((design, i) => (
        <section key={i} id={`design-${i + 1}`} className="border-b-8 border-mist py-14">
          <div className="wrap">
            <p className="mb-10 inline-block rounded-lg bg-gold px-4 py-2 text-xl font-bold text-navy">Design {i + 1}</p>
            {design}
            <div aria-hidden="true" className="mt-9 flex gap-3">
              {photos.map(([name, focus, grow], n) => <div key={name} className={`h-52 basis-0 overflow-hidden rounded-card ${grow} ${n > 2 ? "max-sm:hidden" : ""}`}><Photo name={name} focus={focus} stretch sizes="700px" className="h-full" /></div>)}
            </div>
          </div>
        </section>
      ))}
    </div>
  );
}
