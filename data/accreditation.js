// Logos come from wust.edu, wust.edu/accreditation-and-certification and wust.edu/shs.
// The cards show the logo alone; `name` is read aloud by screen readers.
// Confirm the list with the university before launch, and update the Military Friendly badge every year.
const file = (path) => `https://wust.edu/uploads/${path}`;

export const accreditation = [
  { name: "ACCSC, Accrediting Commission of Career Schools and Colleges", logo: file("certified/1637495583791006.webp"), href: "https://www.accsc.org/" },
  { name: "U.S. Department of Education", logo: file("extra_file/17139399529460Seal_of_the_United_States_Department_of_.webp"), href: "https://www.ed.gov/" },
  { name: "CHEA, Council for Higher Education Accreditation", logo: file("extra_file/17605427008396logo.webp"), href: "https://www.chea.org/washington-university-science-and-technology" },
  { name: "SCHEV, State Council of Higher Education for Virginia", logo: file("certified/17336589647054schev-seal-color_0.png"), href: "https://www.schev.edu/" },
  { name: "GI Bill®", logo: file("extra_file/17139414331944GIBicon_fw.webp"), href: "https://www.benefits.va.gov/gibill/" },
  { name: "BridgeUSA, J\u20111 visa program", logo: file("extra_file/17139403851153BridgeUSA.webp"), href: "https://j1visa.state.gov/" },
  { name: "NC\u2011SARA approved institution", logo: file("extra_file/17139408214574nc-sara-approved-institution-logo-round.png"), href: "https://nc-sara.org/" },
  { name: "SACM, Saudi Arabian Cultural Mission to the USA", logo: file("certified/16827478715748SACM_v2.png"), href: "https://www.sacm.org/" },
  { name: "Military Friendly School, 2025–26", logo: file("highlights/17653832637098Military%20Friendly%20Logo%2025-26-min.png"), href: "https://www.militaryfriendly.com/" },
  { name: "AMT, American Medical Technologists", logo: file("extra_file/17682359657572ATM.png"), href: "https://www.americanmedtech.org/" },
];

export const giBill = {
  text: "This institution is approved to offer GI Bill® educational benefits by the Virginia State Approving Agency. GI Bill® is a registered trademark of the U.S. Department of Veterans Affairs (VA). More information about education benefits offered by VA is available at the official U.S. government website,",
  link: "benefits.va.gov/gibill",
  href: "https://www.benefits.va.gov/gibill/",
};
