// Events for the homepage event cards and calendar. Campus events come from wust.edu/event, dates and closures from wust.edu/academic-calendar.
// To add one: copy a line, set the date (YYYY-MM-DD) and a `short` label that fits in a calendar square. `time` and `place` are optional.
// `image` is the calendar photo for that kind of day. Closed days always use it, so the holiday photo shows only on the event card.
export const kinds = {
  campus: { label: "Campus event", image: "women", focus: "42% 70%" },
  classes: { label: "Classes", image: "classroom", focus: "30% 30%" },
  deadline: { label: "Deadline", image: "mba", focus: "50% 45%" },
  closed: { label: "University closed", image: "building", focus: "45% 50%" },
};

export const events = [
  { date: "2026-12-02", kind: "campus", short: "GIS Gala", title: "WUST GIS Gala 2026: GeoAI", time: "11:00 AM to 3:00 PM", place: "2800 Building", image: "ctf", focus: "55% 60%" },
  { date: "2026-12-03", kind: "campus", short: "AWS talk", title: "Fireside chat with Cherlisa Tarpeh of Amazon Web Services", time: "2:00 PM to 3:00 PM", place: "2nd Floor Auditorium" },
  { date: "2026-12-04", kind: "campus", short: "IGNITE", title: "IGNITE 2026 winter get-together", time: "5:30 PM to 9:00 PM", place: "WUST campus" },
  { date: "2026-12-11", kind: "campus", short: "WISE Her Up", title: "WISE Her Up", time: "2:00 PM to 4:00 PM", place: "2800 Eisenhower Ave" },
  { date: "2026-12-25", kind: "closed", short: "Closed", title: "Christmas Day: campus closed", place: "WUST campus", image: "christmas", focus: "100% 45%" },
  { date: "2027-01-01", kind: "closed", short: "Closed", title: "New Year’s Day: campus closed", place: "WUST campus", image: "newYear", focus: "57% 40%" },
  { date: "2027-01-11", kind: "classes", short: "Classes begin", title: "Winter quarter begins", image: "classroom", focus: "37% 30%", time: "First day of class", place: "WUST campus" },
  { date: "2027-01-18", kind: "closed", short: "Closed", title: "Martin Luther King Day" },
  { date: "2027-01-19", kind: "deadline", short: "Add or drop", title: "Last day to add or drop a winter class" },
  { date: "2027-02-12", kind: "deadline", short: "Withdraw", title: "Last day to withdraw from winter classes with a W" },
  { date: "2027-03-21", kind: "classes", short: "Quarter ends", title: "Winter quarter ends", note: "Break runs March 22 to April 4." },
  { date: "2027-04-05", kind: "classes", short: "Classes begin", title: "Spring quarter begins", image: "classroom", focus: "37% 30%", time: "First day of class", place: "WUST campus" },
  { date: "2027-04-12", kind: "deadline", short: "Add or drop", title: "Last day to add or drop a spring class" },
  { date: "2027-05-08", kind: "deadline", short: "Withdraw", title: "Last day to withdraw from spring classes with a W" },
  { date: "2027-05-31", kind: "closed", short: "Closed", title: "Memorial Day" },
  { date: "2027-06-13", kind: "classes", short: "Quarter ends", title: "Spring quarter ends", note: "Break runs June 14 to July 11." },
  { date: "2027-07-12", kind: "classes", short: "Classes begin", title: "Summer quarter begins", image: "classroom", focus: "37% 30%", time: "First day of class", place: "WUST campus" },
  { date: "2027-07-19", kind: "deadline", short: "Add or drop", title: "Last day to add or drop a summer class" },
  { date: "2027-08-14", kind: "deadline", short: "Withdraw", title: "Last day to withdraw from summer classes with a W" },
  { date: "2027-09-06", kind: "closed", short: "Closed", title: "Labor Day" },
  { date: "2027-09-19", kind: "classes", short: "Quarter ends", title: "Summer quarter ends", note: "Break runs September 20 to October 3." },
];
