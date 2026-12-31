// Versions of the "About the University" section, to choose from. The homepage uses components/sections/About.js.
import "./about-options.css";
import AboutBento from "@/components/sections/about/AboutBento";
import AboutFilm from "@/components/sections/about/AboutFilm";
import AboutLetters from "@/components/sections/about/AboutLetters";
import AboutOrbit from "@/components/sections/about/AboutOrbit";
import AboutOverlap from "@/components/sections/about/AboutOverlap";
import AboutPills from "@/components/sections/about/AboutPills";
import AboutPostcard from "@/components/sections/about/AboutPostcard";
import AboutSentence from "@/components/sections/about/AboutSentence";
import AboutTabs from "@/components/sections/about/AboutTabs";
import AboutWall from "@/components/sections/about/AboutWall";

export const metadata = { title: "About section: ten versions", robots: { index: false } };

const versions = [AboutOverlap, AboutSentence, AboutPills, AboutFilm, AboutTabs, AboutBento, AboutPostcard, AboutLetters, AboutWall, AboutOrbit];

export default function AboutOptions() {
  return versions.map((Section, i) => (
    <div key={i} id={`version-${i + 1}`}>
      <p className="wrap bg-white py-6 text-2xl font-bold">Version {i + 1}</p>
      <Section />
    </div>
  ));
}
