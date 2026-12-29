// The stories on the homepage, in the order they appear. Put the newest first. Four show at once on a desktop.
// `date` is the day the story reports. `imageClass` zooms past a headline printed on the picture.
const base = "https://wust.edu/news/";

export const news = [
  {
    date: "2026-11-26",
    category: "Science and technology",
    title: "WUST professor demonstrates agentic AI at international events in Greece",
    summary: "Dr. Necmi Mutlu led an AI seminar for police officers and a storytelling workshop for young students in Kalambaka.",
    image: "greece", focus: "55% 0%",
    href: base + "wust-professor-demonstrates-real-world-applications-of-agentic-ai-at-international-events-in-greece",
  },
  {
    date: "2026-11-06",
    category: "Campus and community",
    title: "Five Bangladesh National University students to receive full scholarships",
    summary: "WUST and Bangladesh’s National University signed an agreement on education, research and skills.",
    image: "mou", focus: "55% 0%", imageClass: "origin-[50%_78%] scale-[1.16]",
    href: base + "five-bangladesh-national-university-students-to-receive-fully-funded-scholarships-at-wust-mou-signed",
  },
  {
    date: "2026-10-13",
    category: "Sustainability",
    title: "WUST ranks sixth among participating U.S. institutions in UI GreenMetric",
    summary: "The 2026 rankings also place WUST fifth in energy and climate change among the same group.",
    image: "green", focus: "30% 100%", imageClass: "origin-[50%_100%] scale-[1.56]",
    href: base + "washington-university-of-science-and-technology-ranks-6th-among-participating-u-s-institutions-in-the-2026-ui-greenmetric-world-university-rankings",
  },
  {
    date: "2026-10-02",
    category: "Awards",
    title: "Project management chapter names WUST its outstanding partner",
    summary: "PMI’s Washington, DC chapter presented the award at its annual conference gala.",
    image: "pmi", focus: "33% 0%",
    href: base + "wust-honored-with-outstanding-partner-organization-award-at-pmiwdc-2026-annual-conference",
  },
  {
    date: "2026-07-25",
    category: "Research",
    title: "Computational intelligence conference IJCACI 2026 comes to campus",
    summary: "Researchers met in person and online for the tenth edition, with awards in 17 categories.",
    image: "ijcaci", focus: "31% 0%", imageClass: "origin-[0%_0%] scale-[2]",
    href: base + "washington-university-of-science-and-technology-successfully-hosts-ijcaci-2026-and-honors-global-innovators-with-scrs-wust-global-excellence-awards",
  },
];
