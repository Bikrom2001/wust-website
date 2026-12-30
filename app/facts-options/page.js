// The ten versions of the facts section. The user wants to keep them. The homepage uses a polished version 1, components/sections/Facts.js.
import "./facts-options.css";
import FactsFirst from "@/components/sections/FactsFirst";
import FactsBoard from "@/components/sections/FactsBoard";
import FactsDrawn from "@/components/sections/FactsDrawn";
import FactsLine from "@/components/sections/FactsLine";
import FactsMetro from "@/components/sections/FactsMetro";
import FactsSeal from "@/components/sections/FactsSeal";
import FactsSlices from "@/components/sections/FactsSlices";
import FactsStory from "@/components/sections/FactsStory";
import FactsTicket from "@/components/sections/FactsTicket";
import FactsType from "@/components/sections/FactsType";

export const metadata = { title: "Facts section: ten versions", robots: { index: false } };

export default function FactsOptions() {
  return [FactsFirst, FactsTicket, FactsLine, FactsBoard, FactsDrawn, FactsSlices, FactsSeal, FactsStory, FactsMetro, FactsType].map((Section, i) => (
    <div key={i} id={`version-${i + 1}`} className="py-8">
      <p className="wrap pb-4 text-2xl font-bold">Version {i + 1}</p>
      <Section />
    </div>
  ));
}
