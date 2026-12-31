import { links } from "./site";

const ctfStory =
  "https://wust.edu/news/wust-cybersecurity-ctf-competition-2026-george-mason-team-takes-first-place-wust-girls-team-runners-up";

export const campusLife = {
  question: "What happens after class?",
  title: "Campus life at WUST",
  intro: "Outdoor days, cyber defense contests, conferences and commencement. Meet industry guests at fireside chats, hear new voices at Women’s History Month panels, and close the year at our winter get-together.",
};

// Story cards under the curved photos, in order. The first one is open when the page loads.
// `month` and `facts` are optional: the month follows the title, the facts stand in one line under it.
export const moments = [
  {
    // Facts from the event poster on wust.edu/event.
    image: "gisGala", focus: "50% 50%",
    kind: "GIS Day 2026", icon: "globe",
    title: "GIS Gala 2026", month: "December",
    facts: ["14 experts", "live GIS demos", "student research", "networking"],
    text: "WUST’s celebration of GIS Day, hosted on campus under the theme “Where Geospatial Meets Artificial Intelligence.” Experts, faculty and students came together for talks, live GeoAI demos and student research.",
    link: "See campus events", href: links.events,
  },
  {
    image: "lakeDay", focus: "50% 100%",
    kind: "Outdoor events", icon: "flag",
    title: "Days out together",
    text: "Picnics, games and a finish line worth shouting about.",
    link: "See campus events", href: links.events,
  },
  {
    image: "ctf", focus: "58% 60%",
    kind: "Cybersecurity", icon: "shield",
    title: "Cyber defense contests",
    text: "Student teams went head to head at the 2026 capture-the-flag event.",
    link: "Read the story", href: ctfStory,
  },
  {
    image: "women", focus: "42% 100%", imageClass: "origin-bottom scale-108",
    kind: "Panels and talks", icon: "chat",
    title: "Voices on stage",
    text: "Women’s History Month brings panels and stories to campus.",
    link: "Read the story", href: "https://wust.edu/news/empowering-voices-and-transformative-journeys-mark-women-s-history-month-celebration-at-wust",
  },
  {
    // The course and its topics are from the WUST catalog (Hardware, Software and Network Systems).
    image: "computerLab", focus: "50% 40%",
    kind: "Information Technology", icon: "laptop",
    title: "Hands-on computer lab",
    facts: ["PC hardware", "networks", "CompTIA Network+ prep"],
    text: "Students open up real computers and learn how the parts inside work together.",
    link: "See the BS in IT", href: "https://wust.edu/bsit",
  },
  {
    image: "commencement", focus: "50% 60%",
    kind: "Graduation", icon: "cap",
    title: "Commencement",
    text: "Graduates join an alumni network of more than 4,500.",
    link: "Visit the alumni association", href: "https://wust.edu/iaa",
  },
  {
    // Culture Fest: wust.edu/blog/spring-culture-fest-2025-recap. Diwali: wust.edu/event.
    image: "cultures", focus: "45% 50%",
    kind: "Culture and community", icon: "people",
    title: "Cultures on campus",
    facts: ["Music", "food", "traditional dress"],
    text: "From Culture Fest to Diwali, our community shares traditions from around the world.",
    link: "See Culture Fest", href: "https://wust.edu/blog/spring-culture-fest-2025-recap",
  },
];

// The curved row of photos. The first one is in the middle when the page loads. `focus` is the part of the photo that stays in its tall frame. Keep at least ten, so the ends of the row stay out of sight.
export const campusPhotos = [
  { image: "gisGala", focus: "54% 50%", imageClass: "origin-[50%_52%] scale-[1.35]" },
  { image: "handshake", focus: "60% 35%" },
  { image: "race", focus: "3% 50%" },
  { image: "ctf", focus: "36% 60%" },
  { image: "festivalBooth", focus: "3% 50%" },
  { image: "craftTable", focus: "0% 50%" },
  { image: "class2025", focus: "38% 70%" },
  { image: "classroom", focus: "42% 40%" },
  { image: "family", focus: "62% 30%" },
  { image: "women", focus: "40% 100%", imageClass: "origin-bottom scale-108" },
  { image: "festivalTeam", focus: "65% 50%" },
  { image: "graduation", focus: "50% 60%" },
  { image: "campusBuilding", focus: "6% 50%" },
  { image: "fullHall", focus: "59% 50%" },
  { image: "picnic", focus: "66% 50%" },
];

export const internationalGuide = [
  { title: "Your visa", text: "WUST is certified to issue Form I‑20 to international students and to sponsor the J‑1 program.", link: "J-1 program", href: "https://wust.edu/j-1-visa-program-admission" },
  { title: "Your English", text: "TOEFL iBT 78, IELTS 6.0, PTE 50 or Duolingo 100. Other tests and exemptions apply.", link: "English options", href: "https://wust.edu/esl" },
  { title: "Your funds", text: "Bank proof for one year of study: $23,595 for undergraduates or $22,110 for graduates, plus $5,400 for each dependent.", link: "Tuition and fees", href: links.tuition },
  { title: "Your work options", text: "Read how on-campus jobs, CPT, OPT and the STEM extension work before you plan around them.", link: "Working while you study", href: "https://wust.edu/on-campus-employment" },
];
