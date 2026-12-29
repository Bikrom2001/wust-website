// "Student success stories" on the homepage. Every fact here is published on wust.edu.
export const success = {
  title: "Student success stories",
  photo: "graduation",
  button: { label: "Join the alumni network", href: "https://wust.edu/iaa" },
};

// The cards, in order. For a student quote, use `quote`, `name` and `detail` in place of `title` and `text`:
//   { image: "studentPhoto", quote: "Their own words.", name: "Full name", detail: "MS in Cybersecurity, Class of 2026" },
// Only publish words the student really said, with their written permission.
export const stories = [
  {
    image: "ctf", focus: "30% 62%",
    title: "WUST women take second in cyber defense",
    text: "Our Zeroday Warriors scored 85% in our 2026 contest, against competitors from Washington, D.C., Virginia and Maryland.",
    link: "Read the story", href: "https://wust.edu/news/wust-cybersecurity-ctf-competition-2026-george-mason-team-takes-first-place-wust-girls-team-runners-up",
  },
  {
    image: "class2025", focus: "40% 70%",
    title: "The Class of 2025 crosses the stage",
    text: "Families, friends and faculty cheered as our newest graduates tossed their caps on June 21, 2025.",
    link: "Read about the day", href: "https://www.wust.edu/blog/celebrating-the-wust-class-of-2025",
  },
];

export const results = [
  { figure: "94%", label: "of students surveyed feel good about choosing WUST" },
  { figure: "92%", label: "would recommend the university to a friend" },
  { figure: "90%", label: "average student employment placement rate" },
];

export const sources = {
  text: "Survey answers come from 369 of 1,244 enrolled students.",
  links: [
    { label: "Read the survey", href: "https://wust.edu/news/wust-student-satisfaction-survey-highlights-commitment-to-student-success" },
    { label: "See employment by program", href: "https://www.wust.edu/student-consumer-info" },
  ],
};
