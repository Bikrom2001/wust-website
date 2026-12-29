import EventCard from "@/components/events/EventCard";
import Button from "@/components/ui/Button";
import { events } from "@/data/events";
import { links } from "@/data/site";
import { today, upcoming } from "@/lib/dates";

/** The next three events as cards. Finished events drop off by themselves. */
export default function UpcomingEvents() {
  const now = today();
  const next = upcoming(events).slice(0, 3);
  if (!next.length) return null;

  return (
    <section id="events" aria-labelledby="upcoming-title" className="band overflow-hidden bg-mist">
      <div className="wrap flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
        <h2 id="upcoming-title" className="display text-title">Explore Upcoming Events</h2>
        <Button href={links.events}>See all events</Button>
      </div>
      <ul className="slider wrap mt-6 flex snap-x snap-mandatory scroll-px-(--gutter) gap-5 overflow-x-auto pb-10 pt-2 lg:mt-8 lg:grid lg:grid-cols-3 lg:gap-6 xl:gap-7 lg:overflow-visible lg:pb-0">
        {next.map((e) => <EventCard key={e.date + e.title} event={e} today={now} />)}
      </ul>
    </section>
  );
}
