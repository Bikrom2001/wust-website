import { site } from "@/data/site";

const DAY = 86_400_000;
const parse = (iso) => new Date(`${iso}T12:00:00Z`);

/** Today's date on campus, as YYYY-MM-DD. */
export function today() {
  return new Intl.DateTimeFormat("en-CA", { timeZone: site.timeZone }).format(new Date());
}

export function format(iso, options = { month: "long", day: "numeric" }) {
  return new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(parse(iso));
}

export function daysUntil(iso, from = today()) {
  return Math.round((parse(iso) - parse(from)) / DAY);
}

export const upcoming = (items, key = "date", from = today()) => items.filter((item) => item[key] >= from);
