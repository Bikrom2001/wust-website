// "About the University" on the homepage. Sources: wust.edu, wust.edu/about-wust and the 2025–2026 catalog.
export const about = {
  title: "About the University",
  lead: "A university built around the work you want to do.",
  text: "Since 2008 we have taught business, technology and health sciences in Alexandria, Virginia, just outside Washington, DC. Our degrees are career-focused, our training is practical, and our career services help with the job search.",
  button: { label: "University overview", href: "https://wust.edu/about-wust" },
};

export const leaders = [
  { name: "Abubokor Hanip", role: "Chairman and Chancellor", href: "https://wust.edu/message-from-the-chairman" },
  { name: "Dr. Hasan Karaburk", role: "President", href: "https://wust.edu/message-from-the-president" },
];

// The arches from left to right. The first and last stand tall on either side of the text.
// `tint` gives a photo with a white sky a pale blue one, so the arch keeps its shape.
export const arches = [
  { image: "handshake", focus: "62% 30%" },
  { image: "building", focus: "42% 40%", tint: true },
  { figure: "17:1", label: "students to each faculty member", tone: "blue" },
  { figure: "4,500+", label: "alumni in the WUST network", tone: "gold" },
  { image: "classroom", focus: "36% 30%" },
  { image: "picnic", focus: "76% 50%" },
];
