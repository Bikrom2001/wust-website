import Hero from "@/components/sections/Hero";
import Facts from "@/components/sections/Facts";
import ProgramsDark from "@/components/sections/programs/ProgramsDark";
import About from "@/components/sections/About";
import Story from "@/components/sections/Story";
import GlobalCampus from "@/components/sections/GlobalCampus";
import International from "@/components/sections/International";
import CampusCurve from "@/components/sections/CampusCurve";
import Admissions from "@/components/sections/Admissions";
import News from "@/components/sections/News";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import EventHighlights from "@/components/sections/EventHighlights";
import SuccessStories from "@/components/sections/SuccessStories";
import Accreditation from "@/components/sections/Accreditation";
import Visit from "@/components/sections/Visit";

// Rebuild hourly so the next quarter and upcoming dates stay correct.
export const revalidate = 3600;

export default function HomePage() {
  return (
    <>
      <Hero />
      <Facts />
      <ProgramsDark id="programs" />
      <About />
      <Story />
      <GlobalCampus />
      <International />
      <CampusCurve />
      <Admissions />
      <News />
      <UpcomingEvents />
      <EventHighlights />
      <SuccessStories />
      <Accreditation />
      <Visit />
    </>
  );
}
