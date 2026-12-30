import NavIcon from "@/components/ui/NavIcon";
import { levels, schools } from "@/data/programs";

const levelName = Object.fromEntries(levels.map((l) => [l.id, l.label]));
const shortName = { "STEM-MBA": "STEM-MBA Management Science", MASE: "MS Software Engineering", AOS: "Clinical Lab Science", MAC: "Medical Assistant", MBCC: "Medical Billing and Coding" };
const capitalize = (text) => text.replace(/^./, (c) => c.toUpperCase());

export const schoolIcon = { Business: "briefcase", "Information Technology": "laptop", "Health Sciences": "heart" };

/** Every program, with its school, level name, short name and topics ready to show. */
export const all = schools.flatMap((s) => s.programs.map((p) => ({
  ...p,
  school: s.short,
  icon: p.code === "MSCS" ? "shield" : schoolIcon[s.short],
  levelName: levelName[p.level],
  short: p.featured ?? shortName[p.code],
  topics: p.details.map(capitalize),
})));
export const degrees = all.filter((p) => ["bachelor", "master"].includes(p.level));
export const featured = ["bachelor", "master"].flatMap((level) => all.filter((p) => p.featured && p.level === level));

export const intro = "Bachelor’s and master’s degrees in business and technology.";
export const bigTitle = "display text-[clamp(2.375rem,1.8rem+2.4vw,3.75rem)] leading-[1.08]";

export const F1Note = ({ program, className = "text-slate" }) => program.f1Closed && <span className={`block text-[0.9375rem] leading-snug ${className}`}>Not open to F-1 students at this time</span>;

export const Go = ({ className = "" }) => <NavIcon name="arrow" className={`size-5 shrink-0 stroke-[2.25] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 ${className}`} />;
