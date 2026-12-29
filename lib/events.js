import { daysUntil } from "@/lib/dates";

/** One calendar colour per kind of event. */
export const tones = {
  campus: "bg-mist text-blue ring-1 ring-inset ring-blue",
  classes: "bg-blue text-white",
  deadline: "bg-gold text-navy",
  closed: "bg-haze text-navy",
};

const iso = (date) => date.toISOString().slice(0, 10);

export function countdown(date, today) {
  const days = daysUntil(date, today);
  if (days < 0) return "This event has finished";
  if (days === 0) return "Today";
  return days === 1 ? "Tomorrow" : `In ${days} days`;
}

/** An all-day entry that Apple, Google and Outlook calendars can open. */
export function calendarFile(event) {
  const next = new Date(`${event.date}T12:00:00Z`);
  next.setUTCDate(next.getUTCDate() + 1);
  const plain = (date) => date.replaceAll("-", "");
  const safe = (text) => text.replace(/([,;\\])/g, "\\$1");
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//WUST//Homepage//EN", "BEGIN:VEVENT",
    `UID:${event.date}-${event.kind}@wust.edu`, `DTSTAMP:${plain(event.date)}T000000Z`,
    `DTSTART;VALUE=DATE:${plain(event.date)}`, `DTEND;VALUE=DATE:${plain(iso(next))}`,
    `SUMMARY:${safe(`WUST: ${event.title}`)}`,
    event.time && `DESCRIPTION:${safe(event.time)}`, event.place && `LOCATION:${safe(event.place)}`,
    "END:VEVENT", "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.filter(Boolean).join("\r\n"))}`;
}
