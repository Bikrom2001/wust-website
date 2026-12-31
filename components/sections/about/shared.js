// What the ten "About the University" versions share. The title, lead and text are in data/about.js.
// Facts come from wust.edu/about-wust, wust.edu/school-history and the program pages.
export { about } from "@/data/about";

export const bigTitle = "display text-[clamp(2.25rem,1.6rem+2.4vw,4rem)] leading-[1.06]";

export const reasons = [
  { icon: "briefcase", title: "Teachers from the field", text: "Faculty have at least four years of experience in their profession." },
  { icon: "people", title: "Time for you", text: "17 students to each faculty member." },
  { icon: "medal", title: "Accredited", text: "Accredited by ACCSC and certified to operate by SCHEV." },
  { icon: "route", title: "Help after class", text: "Career services help with the job search." },
];

export const schools = [
  { name: "Business", icon: "briefcase", text: "Business administration, the MBA and a STEM-MBA.", photo: "mbaHd", focus: "72% 50%" },
  { name: "Information Technology", icon: "laptop", text: "IT, cybersecurity, data science and software engineering.", photo: "bsitHd", focus: "80% 40%" },
  { name: "Health Sciences", icon: "heart", text: "Clinical lab science, medical assisting, and billing and coding.", photo: "mac", focus: "45% 30%" },
];
