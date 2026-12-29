// The request form on the homepage. It asks for the same details as the current WUST form (links.requestInfo in data/site.js).
export const inquiry = {
  title: "Questions about studying at WUST?",
  text: "Send your details and the admissions office will get back to you.",
  photo: "mba",
  email: "admissions@wust.edu",
  hours: ["Monday to Friday, 9 a.m. to 5 p.m.", "Saturday, 10 a.m. to 2 p.m. Eastern time"],
  privacy: "https://www.wust.edu/privacy-policy",
};

// `href` is the page of admission requirements shown after the form is sent.
export const studentTypes = [
  { id: "international", label: "International student", note: "F‑1 or J‑1 visa", href: "https://wust.edu/international-admission" },
  { id: "domestic", label: "U.S. student", note: "Citizen or green card", href: "https://wust.edu/domestic-admission-requirements" },
  { id: "global", label: "Global Campus student", href: "https://global.wust.edu/" },
];

export const MAX = { firstName: 80, lastName: 80, email: 160, phone: 40, message: 2000 };

/** One message per wrong field. Used in the browser and again on the server. */
export function checkInquiry(v, programCodes) {
  const errors = {};
  if (!v.firstName) errors.firstName = "Enter your first name";
  if (!v.lastName) errors.lastName = "Enter your last name";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email ?? "")) errors.email = "Enter an email like name@example.com";
  if ((v.phone ?? "").replace(/\D/g, "").length < 7) errors.phone = "Enter your full phone number";
  if (!studentTypes.some((t) => t.id === v.studentType)) errors.studentType = "Choose one";
  if (!programCodes.includes(v.program)) errors.program = "Choose a program";
  for (const [key, max] of Object.entries(MAX)) if ((v[key] ?? "").length > max) errors[key] = `Keep this under ${max} characters`;
  return errors;
}
