const w = (path) => `https://wust.edu/${path}`;

export const globalWust = {
  kicker: "Global at WUST",
  title: "The world meets in Alexandria",
  text: "WUST welcomes students from all over the world. We are certified to issue Form I‑20, sponsor the J‑1 program, and work with partner schools from India to South Korea.",
  primary: { label: "International admission", href: w("international-admission") },
  secondary: { label: "Our partners", href: w("partnerships") },
  more: { label: "And many more", href: w("student-associations") },
};

// Counted on wust.edu in December 2026:
// - /partnerships, "Educational Partnerships" outside the United States: India 9, Philippines 6, Malaysia 2, Bangladesh, South Korea and Uzbekistan 1 each
// - /student-associations
// - /international-admission, the list of citizens who need no proof of English
export const globalStats = [
  { value: 20, label: ["Partner schools", "in 6 countries"] },
  { value: 8, label: ["Student", "associations"] },
  { value: 35, label: ["Countries exempt from", "the English test"] },
];

export const campusSpot = { name: "WUST", note: "Alexandria, VA", lon: -77.07, lat: 38.8 };

/** Countries with their own student association at WUST. Flags: HatScripts/circle-flags (MIT). */
export const homelands = [
  { name: "Bangladesh", flag: "bd", lon: 90.4, lat: 23.8 },
  { name: "India", flag: "in", lon: 78.5, lat: 22 },
  { name: "Mongolia", flag: "mn", lon: 104, lat: 47 },
  { name: "Nepal", flag: "np", lon: 84.2, lat: 28.2 },
  { name: "Pakistan", flag: "pk", lon: 69.5, lat: 30 },
  { name: "Vietnam", flag: "vn", lon: 106.5, lat: 16.5 },
];
