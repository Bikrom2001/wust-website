import { links } from "./site";

const ctfStory =
  "https://wust.edu/news/wust-cybersecurity-ctf-competition-2026-george-mason-team-takes-first-place-wust-girls-team-runners-up";

export const campusLife = {
  title: "Campus life at WUST",
  intro: "Outdoor days, cyber defense contests, conferences and commencement. This is what happens when class is over.",
};

// Slides in the campus photo slider, in order. The first one is open when the page loads.
export const moments = [
  {
    image: "race", focus: "66% 20%",
    title: "Days out together",
    text: "Picnics, games and a finish line worth shouting about.",
    link: "See campus events", href: links.events,
  },
  {
    image: "ctf", focus: "58% 60%",
    title: "Cyber defense contests",
    text: "Student teams went head to head at the 2026 capture-the-flag event.",
    link: "Read the story", href: ctfStory,
  },
  {
    image: "women", focus: "42% 100%", imageClass: "origin-bottom scale-108",
    title: "Voices on stage",
    text: "Women’s History Month brings panels and stories to campus.",
    link: "Read the story", href: "https://wust.edu/news/empowering-voices-and-transformative-journeys-mark-women-s-history-month-celebration-at-wust",
  },
  {
    image: "classroom", focus: "24% 30%",
    title: "Talks from the field",
    text: "Industry guests and conferences come to campus.",
    link: "Explore student services", href: "https://wust.edu/student-services",
  },
  {
    image: "commencement", focus: "50% 60%",
    title: "Commencement",
    text: "Graduates join an alumni network of more than 4,500.",
    link: "Visit the alumni association", href: "https://wust.edu/iaa",
  },
];

export const internationalGuide = [
  { title: "Your visa", text: "WUST is certified to issue Form I‑20 to international students and to sponsor the J‑1 program.", link: "J-1 program", href: "https://wust.edu/j-1-visa-program-admission" },
  { title: "Your English", text: "TOEFL iBT 78, IELTS 6.0, PTE 50 or Duolingo 100. Other tests and exemptions apply.", link: "English options", href: "https://wust.edu/esl" },
  { title: "Your funds", text: "Bank proof for one year of study: $23,595 for undergraduates or $22,110 for graduates, plus $5,400 for each dependent.", link: "Tuition and fees", href: links.tuition },
  { title: "Your work options", text: "Read how on-campus jobs, CPT, OPT and the STEM extension work before you plan around them.", link: "Working while you study", href: "https://wust.edu/on-campus-employment" },
];
