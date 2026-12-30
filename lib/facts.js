import { accreditation } from "@/data/accreditation";
import { events } from "@/data/events";
import { upcoming } from "@/lib/dates";

/** The next first day of class. It moves on by itself, and is undefined once data/events.js runs out of dates. */
export const nextStart = () => upcoming(events).find((e) => e.kind === "classes" && e.short === "Classes begin");

/** The accreditor and the state agency whose logos stand next to the facts. */
export const seals = ["ACCSC", "SCHEV"].map((id) => accreditation.find((a) => a.name.startsWith(id)));
