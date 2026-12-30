// Versions of the "Find your program" section, to choose from. The homepage uses version 1, ProgramsDark. Its earlier section is kept in components/sections/Schools.js.
import "./program-options.css";
import ProgramsBento from "@/components/sections/programs/ProgramsBento";
import ProgramsCapsules from "@/components/sections/programs/ProgramsCapsules";
import ProgramsDark from "@/components/sections/programs/ProgramsDark";
import ProgramsFilter from "@/components/sections/programs/ProgramsFilter";
import ProgramsFinder from "@/components/sections/programs/ProgramsFinder";
import ProgramsFlow from "@/components/sections/programs/ProgramsFlow";
import ProgramsFolders from "@/components/sections/programs/ProgramsFolders";
import ProgramsIndex from "@/components/sections/programs/ProgramsIndex";
import ProgramsSchools from "@/components/sections/programs/ProgramsSchools";
import ProgramsStack from "@/components/sections/programs/ProgramsStack";

export const metadata = { title: "Program section: ten versions", robots: { index: false } };

const versions = [ProgramsDark, ProgramsFolders, ProgramsIndex, ProgramsFlow, ProgramsCapsules, ProgramsFilter, ProgramsSchools, ProgramsStack, ProgramsFinder, ProgramsBento];

export default function ProgramOptions() {
  return versions.map((Section, i) => (
    <div key={i} id={`version-${i + 1}`}>
      <p className="wrap bg-white py-6 text-2xl font-bold">Version {i + 1}</p>
      <Section />
    </div>
  ));
}
