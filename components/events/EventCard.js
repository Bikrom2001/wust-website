import Photo from "@/components/ui/Photo";
import { kinds } from "@/data/events";
import { format } from "@/lib/dates";
import { calendarFile, countdown } from "@/lib/events";

const icons = {
  time: <><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></>,
  place: <><path d="M12 21s7-6.2 7-11.5a7 7 0 0 0-14 0C5 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  save: <><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4M12 12.5v5M9.5 15h5" /></>,
};

const Icon = ({ name }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">{icons[name]}</svg>
);

/** A white card with the date on a blue bar that floats over the edge of the photo. */
export default function EventCard({ event, today }) {
  const kind = kinds[event.kind];
  return (
    <li className="group flex w-[84vw] max-w-96 shrink-0 snap-start flex-col overflow-hidden rounded-2xl bg-white shadow-[0_14px_36px_-16px_rgb(23_38_79/0.35)] transition-shadow duration-300 hover:shadow-[0_26px_50px_-18px_rgb(23_38_79/0.5)] lg:w-auto lg:max-w-none lg:shrink">
      <Photo name={event.image ?? kind.image} focus={event.focus ?? kind.focus} sizes="(min-width: 1024px) 560px, 480px" className="zoom aspect-[4/3]" />

      <div className="relative mx-4 -mt-10 flex items-center gap-3.5 rounded-xl bg-blue px-4 py-3.5 text-white xl:mx-5 xl:gap-4 xl:px-5">
        <time dateTime={event.date} className="contents">
          <span className="display text-[2.75rem] leading-none">{format(event.date, { day: "numeric" })}</span>
          <span className="border-l border-white/40 pl-3.5 leading-tight xl:pl-4">
            <span className="block whitespace-nowrap font-semibold">{format(event.date, { month: "short" })}<span className="lg:max-xl:hidden"> {event.date.slice(0, 4)}</span></span>
            <span className="text-[0.9375rem]">{format(event.date, { weekday: "long" })}</span>
          </span>
        </time>
        <span className="ml-auto whitespace-nowrap rounded-md bg-gold px-2.5 py-1 text-[0.9375rem] font-semibold text-navy">{countdown(event.date, today)}</span>
      </div>

      <div className="flex grow flex-col px-5 pb-5 pt-6 xl:px-6 xl:pb-6">
        <h3 className="display-sm text-[1.375rem] leading-snug">{event.title}</h3>
        <ul className="mb-6 mt-3.5 flex flex-wrap gap-x-6 gap-y-2 leading-snug text-slate">
          <li className="flex items-center gap-2"><span className="text-blue"><Icon name="time" /></span>{event.time ?? "All day"}</li>
          {event.place && <li className="flex items-center gap-2"><span className="text-blue"><Icon name="place" /></span>{event.place}</li>}
        </ul>
        <a href={calendarFile(event)} download={`wust-${event.date}.ics`} aria-label={`Save the date: ${event.title}`} className="mt-auto flex min-h-12 items-center justify-center gap-2.5 rounded-lg bg-mist font-semibold text-blue transition-colors hover:bg-blue hover:text-white">
          <Icon name="save" />
          Save the date
        </a>
      </div>
    </li>
  );
}
