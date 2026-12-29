import EventCalendar from "@/components/events/EventCalendar";
import { events } from "@/data/events";
import { today, upcoming } from "@/lib/dates";

/** The month calendar. The event cards above it are in UpcomingEvents.js. */
export default function EventHighlights() {
  const now = today();
  if (!upcoming(events).length) return null;

  return (
    <section id="event-calendar" aria-labelledby="events-title" className="on-dark wrap band bg-blue text-white">
      <h2 id="events-title" className="display max-w-[24ch] text-title">Explore the Latest Events and Highlights at WUST</h2>
      <p className="mt-3 max-w-[50ch] text-lg leading-relaxed">Pick a day to see what is on, then save it to your own calendar.</p>
      {/* Starts from the current month, so finished events drop off by themselves. */}
      <EventCalendar today={now} events={events.filter((e) => e.date >= `${now.slice(0, 7)}-01`)} />
    </section>
  );
}
