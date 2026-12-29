import { links } from "./site";

const w = (path) => `https://wust.edu/${path}`;

export const utilityLinks = [
  { label: "Gmail", href: "https://gmail.com/" },
  { label: "Microsoft", href: links.email },
  { label: "Populi", href: links.populi },
  { label: "Canvas", href: links.canvas },
];

export const quickLinks = [
  { label: "News", href: links.news },
  { label: "Events", href: links.events },
  { label: "Forms", href: w("wust-forms") },
];

export const campuses = [
  { label: "Los Angeles", href: "https://la.wust.edu/" },
  { label: "Global", href: "https://global.wust.edu/" },
];

/*
  Each menu holds two to four link groups and one feature. With four groups there is no room for the feature, so it is not shown.
  `image` is a key from data/images.js. `icon` is a name from components/ui/NavIcon.js.
*/
export const primaryNav = [
  {
    label: "About WUST",
    summary: "A career-focused university in Alexandria, Virginia, since 2008.",
    overview: { label: "University overview", href: w("about-wust") },
    groups: [
      {
        title: "About the university",
        icon: "campus",
        items: [
          { label: "History and development of WUST", href: w("school-history") },
          { label: "Accreditation and certification", href: links.accreditation },
          { label: "Partnerships", href: w("partnerships") },
          { label: "Contact information", href: w("contact-information") },
        ],
      },
      {
        title: "Leadership",
        icon: "people",
        items: [
          { label: "Message from the Chairman and Chancellor", href: w("message-from-the-chairman") },
          { label: "Message from the President", href: w("message-from-the-president") },
          { label: "Leadership and staff", href: w("leadership-and-staff") },
        ],
      },
      {
        title: "Community",
        icon: "heart",
        items: [
          { label: "WUST Alumni Association", href: w("iaa") },
          { label: "Student Government Associations (SGA)", href: w("sga") },
          { label: "WUST Foundation", href: "https://wustfoundation.org/" },
        ],
      },
    ],
    feature: { image: "building", focus: "40% 45%", title: "2900 Eisenhower Avenue, Alexandria", link: "Schedule a visit", href: links.visit },
  },
  {
    label: "Academics",
    summary: "Degrees in business, technology and health, taught in 10-week quarters.",
    overview: { label: "All academics", href: w("academics/menu") },
    groups: [
      {
        title: "Business",
        icon: "briefcase",
        items: [
          { label: "BS in Business Administration", href: w("bsba") },
          { label: "Master of Business Administration", href: w("mba") },
          { label: "STEM-MBA in Management Science", href: w("stem-mba-management-science") },
        ],
      },
      {
        title: "Information Technology",
        icon: "laptop",
        items: [
          { label: "BS in Information Technology", href: w("bsit") },
          { label: "MS in Information Technology", href: w("msit-ces") },
          { label: "MS in Cybersecurity", href: w("mscs-programs") },
          { label: "MS in Data Science and AI", href: w("master-of-science-in-applied-data-science-and-ai") },
          { label: "MS in Software Engineering", href: w("master-of-science-in-applied-software-engineering") },
        ],
      },
      {
        title: "Your studies",
        icon: "cap",
        items: [
          { label: "Undergraduate programs", href: w("undergraduate") },
          { label: "Graduate programs", href: w("graduate-program") },
          { label: "School of Health Sciences", href: w("shs") },
          { label: "Academic calendar", href: links.calendar },
          { label: "Catalog", href: w("school-catalog") },
          { label: "Research", href: "https://research.wust.edu/" },
        ],
      },
      {
        title: "People and policies",
        icon: "shield",
        items: [
          { label: "Faculty", href: w("faculty-members") },
          { label: "Academic advisors", href: w("academic-advisors") },
          { label: "NC-SARA", href: w("ncsara") },
          { label: "Privacy of student records", href: w("privacy-of-student-records") },
          { label: "Student identity verification", href: w("asivp") },
        ],
      },
    ],
    feature: { image: "ctf", focus: "55% 60%", title: "Inside the cybersecurity lab", link: "Visit the SOC Lab", href: "https://soclab.wust.edu" },
  },
  {
    label: "Admissions",
    summary: "What you need depends on where you studied and what you want to study.",
    overview: { label: "All admissions", href: w("admissions/menu") },
    groups: [
      {
        title: "Choose your route",
        icon: "route",
        items: [
          { label: "U.S. applicants", note: "Citizens and residents", href: w("domestic-admission-requirements") },
          { label: "International applicants", note: "F-1 and other visas", href: w("international-admission") },
          { label: "Transfer students", note: "Bring your earlier credits", href: w("transfer-credits-and-course-matching") },
        ],
      },
      {
        title: "Programs and support",
        icon: "chat",
        items: [
          { label: "J-1 visa program", href: w("j-1-visa-program-admission") },
          { label: "Global Campus", href: w("global-campus") },
          { label: "ESL pathway partner", href: w("esl-pathway-partner") },
          { label: "Admissions questions", href: w("frequently-asked-questions") },
          { label: "Request information", href: links.requestInfo },
          { label: "Schedule a visit", href: links.visit },
        ],
      },
    ],
    feature: { image: "handshake", focus: "50% 32%", title: "Four starts a year, one online application", link: "Start an application", href: links.apply },
  },
  {
    label: "Tuition & Financial Aid",
    summary: "What a degree costs and the help available to pay for it.",
    overview: { label: "All tuition and aid", href: w("tuition-&-financial-aid/menu") },
    groups: [
      {
        title: "Costs",
        icon: "card",
        items: [
          { label: "Tuition and fees", href: links.tuition },
          { label: "Pay online", href: w("online-payment") },
          { label: "Cancellation and refund policy", href: w("cancellation-tuition-refund-policy") },
        ],
      },
      {
        title: "Help with paying",
        icon: "coin",
        items: [
          { label: "Federal financial aid", href: w("fafsa") },
          { label: "WUST tuition assistance", href: w("tuition-assistance") },
          { label: "VA education benefits", href: w("va-education-benefits") },
        ],
      },
    ],
    feature: { image: "commencement", focus: "62% 60%", title: "$5,000 in tuition assistance for skill development", link: "See tuition assistance", href: w("tuition-assistance") },
  },
  {
    label: "Current Students",
    summary: "Your tools, labs, career help and everyday support.",
    overview: { label: "All student resources", href: w("current-students/menu") },
    groups: [
      {
        title: "Study",
        icon: "Canvas",
        items: [
          { label: "Student portal", href: w("student-portal") },
          { label: "Library and resources", href: links.library },
          { label: "Writing Lab", href: w("writing-lab") },
          { label: "SOC Lab", href: "https://soclab.wust.edu" },
        ],
      },
      {
        title: "Support",
        icon: "chat",
        items: [
          { label: "Career services", href: w("center-for-career-services") },
          { label: "Center for Student Success", href: w("css") },
          { label: "Student services", href: w("student-services") },
          { label: "IT helpdesk", href: links.helpdesk },
        ],
      },
      {
        title: "Living here",
        icon: "home",
        items: [
          { label: "Student associations", href: w("student-associations") },
          { label: "Housing information", href: w("housing-information") },
          { label: "Campus safety", href: w("college-safety-information") },
          { label: "Health insurance", href: "https://www.internationalstudentinsurance.com/school_requirements/7002/IGlobal_University.html" },
        ],
      },
    ],
    feature: { image: "race", focus: "66% 35%", title: "Days out with people from everywhere", link: "See campus events", href: links.events },
  },
  {
    label: "International Student",
    summary: "Visas, English, work rules and support for students from abroad.",
    overview: { label: "International students", href: w("iso") },
    groups: [
      {
        title: "Before you arrive",
        icon: "plane",
        items: [
          { label: "Admission requirements", href: w("international-admission") },
          { label: "J-1 visa program", href: w("j-1-visa-program-admission") },
          { label: "English as a second language", href: w("esl") },
          { label: "Housing information", href: w("housing-information") },
        ],
      },
      {
        title: "Working in the U.S.",
        icon: "briefcase",
        items: [
          { label: "On-campus employment", href: w("on-campus-employment") },
          { label: "CPT", note: "Curricular Practical Training", href: w("cpt") },
          { label: "OPT", note: "Optional Practical Training", href: w("opt") },
          { label: "STEM OPT extension", href: w("stem-opt") },
        ],
      },
      {
        title: "When things change",
        icon: "cycle",
        items: [
          { label: "Severe economic hardship", href: w("severe-economic-hardship") },
          { label: "Special student relief", href: w("special-student-relief") },
        ],
      },
    ],
    feature: { image: "picnic", focus: "60% 45%", title: "Eight student associations to join", link: "Meet the associations", href: w("student-associations") },
  },
  {
    label: "Military Resource Center",
    summary: "Admissions, benefits and transfer credit for service members and veterans.",
    overview: { label: "Military Resource Center", href: w("military-resource-center/menu") },
    groups: [
      {
        title: "Start here",
        icon: "flag",
        items: [
          { label: "Military admissions and financial aid", href: w("military-admissions") },
          { label: "Military and Veteran Resource Center", href: w("mvrc") },
        ],
      },
      {
        title: "Benefits and credit",
        icon: "medal",
        items: [
          { label: "VA education benefits", href: w("va-education-benefits") },
          { label: "Tuition assistance", href: w("military-tuition-assistance") },
          { label: "Military transfer credit", href: w("military-transfer-credit") },
        ],
      },
    ],
    feature: { image: "handshake", focus: "50% 32%", title: "Approved for GI Bill® benefits", link: "See VA education benefits", href: w("va-education-benefits") },
  },
  {
    label: "News/Media",
    summary: "Stories, events and announcements from across the university.",
    overview: { label: "All news and media", href: w("news-media/menu") },
    groups: [
      {
        title: "Read",
        icon: "News",
        items: [
          { label: "News", href: links.news },
          { label: "Blog", href: w("blog") },
          { label: "Press releases", href: w("press-releases") },
          { label: "Newsletter", href: w("newsletter") },
        ],
      },
      {
        title: "Attend",
        icon: "Events",
        items: [
          { label: "Events", href: links.events },
          { label: "Conferences", href: w("conference") },
        ],
      },
      {
        title: "Stay informed",
        icon: "bell",
        items: [
          { label: "Emergency announcements", href: w("emergency-announcement") },
          { label: "Academic calendar", href: links.calendar },
        ],
      },
    ],
    feature: { image: "women", focus: "42% 75%", title: "Women’s History Month at WUST", link: "Read the story", href: w("news/empowering-voices-and-transformative-journeys-mark-women-s-history-month-celebration-at-wust") },
  },
];

// Four short columns in the footer. Keep each to five links at most.
export const footerNav = [
  {
    title: "About",
    items: [
      { label: "About WUST", href: w("about-wust") },
      { label: "Accreditation", href: links.accreditation },
      { label: "Leadership", href: w("leadership-and-staff") },
      { label: "Los Angeles campus", href: "https://la.wust.edu/" },
      { label: "Global Campus", href: "https://global.wust.edu/" },
    ],
  },
  {
    title: "Academics",
    items: [
      { label: "Programs", href: w("academics/menu") },
      { label: "Admissions", href: w("admissions/menu") },
      { label: "Tuition and fees", href: links.tuition },
      { label: "Academic calendar", href: links.calendar },
    ],
  },
  {
    title: "Support",
    items: [
      { label: "Student services", href: w("student-services") },
      { label: "Campus safety", href: w("college-safety-information") },
      { label: "IT helpdesk", href: links.helpdesk },
      { label: "Contact us", href: w("contact-information") },
    ],
  },
  {
    title: "Legal",
    items: [
      { label: "Privacy policy", href: w("privacy-policy") },
      { label: "FERPA and student records", href: w("ferpa") },
      { label: "Data security", href: w("data-security-compliance") },
      { label: "Consumer information", href: links.consumerInfo },
    ],
  },
];
