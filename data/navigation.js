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
  Links have the same names and order as the menus on wust.edu, read down each column. Keep them matching.
  The TimelyCare address comes from wust.edu/css, because the menu on wust.edu gives it none.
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
        title: "Leadership",
        icon: "people",
        items: [
          { label: "Message From The Chairman & Chancellor", href: w("message-from-the-chairman") },
          { label: "Message From The President", href: w("message-from-the-president") },
          { label: "Leadership And Staff", href: w("leadership-and-staff") },
        ],
      },
      {
        title: "University and community",
        icon: "campus",
        items: [
          { label: "History & Development Of WUST", href: w("school-history") },
          { label: "Accreditation And Certification", href: links.accreditation },
          { label: "WUST Alumni Association", href: w("iaa") },
          { label: "Student Government Associations (SGA)", href: w("sga") },
        ],
      },
      {
        title: "Partners and contact",
        icon: "chat",
        items: [
          { label: "Partnerships", href: w("partnerships") },
          { label: "WUST Foundation", href: "https://wustfoundation.org/" },
          { label: "Contact Information", href: w("contact-information") },
        ],
      },
    ],
    feature: { image: "building", focus: "40% 45%", title: "2900 Eisenhower Avenue, Alexandria", link: "Schedule a visit", href: links.visit },
  },
  {
    label: "Academics",
    summary: "Degrees in business, technology and health, taught in 10-week quarters.",
    overview: { label: "All academics", href: w("academics/menu") },
    // The degrees are our addition. The last two groups are the Academics menu on wust.edu.
    groups: [
      {
        title: "Business degrees",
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
        title: "Programs and faculty",
        icon: "cap",
        items: [
          { label: "Graduate Programs", href: w("graduate-program") },
          { label: "Undergraduate Programs", href: w("undergraduate") },
          { label: "School Of Health Sciences", href: w("shs") },
          { label: "WUST Catalog", href: w("school-catalog") },
          { label: "Faculty Members", href: w("faculty-members") },
          { label: "Academic Advisors", href: w("academic-advisors") },
        ],
      },
      {
        title: "Research and policies",
        icon: "shield",
        items: [
          { label: "Academic Calendar", href: links.calendar },
          { label: "Research Works At WUST", href: "https://research.wust.edu/" },
          { label: "NC-SARA", href: w("ncsara") },
          { label: "Privacy Of Student Records", href: w("privacy-of-student-records") },
          { label: "Authentication & Student Identity Verification Policy", href: w("asivp") },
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
        title: "Admission requirements",
        icon: "route",
        items: [
          { label: "Domestic Admission Requirements", note: "Citizens and residents", href: w("domestic-admission-requirements") },
          { label: "International Admission Requirements", note: "F-1 and other visas", href: w("international-admission") },
          { label: "Transfer-In Students", note: "Bring your earlier credits", href: w("transfer-credits-and-course-matching") },
        ],
      },
      {
        title: "Programs and support",
        icon: "chat",
        items: [
          { label: "J-1 Visa Program Admission", href: w("j-1-visa-program-admission") },
          { label: "Global Campus", href: w("global-campus") },
          { label: "Frequently Asked Questions", href: w("frequently-asked-questions") },
          { label: "ESL Pathway Partner", href: w("esl-pathway-partner") },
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
        title: "Costs and refunds",
        icon: "card",
        items: [
          { label: "Tuition & Fees", href: links.tuition },
          { label: "Cancellation & Tuition Refund Policy", href: w("cancellation-tuition-refund-policy") },
        ],
      },
      {
        title: "Aid and payment",
        icon: "coin",
        items: [
          { label: "WUST Tuition Assistance", href: w("tuition-assistance") },
          { label: "Federal Financial Aid", href: w("fafsa") },
          { label: "Payment", href: w("online-payment") },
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
        title: "Study and career",
        icon: "Canvas",
        items: [
          { label: "Student Portal", href: w("student-portal") },
          { label: "Center For Career Services (CCS)", href: w("center-for-career-services") },
          { label: "Center For Student Success (CSS)", href: w("css") },
          { label: "Writing Lab", href: w("writing-lab") },
        ],
      },
      {
        title: "Campus resources",
        icon: "campus",
        items: [
          { label: "Student Associations", href: w("student-associations") },
          { label: "SOC Lab", href: "https://soclab.wust.edu" },
          { label: "Student Services", href: w("student-services") },
          { label: "Library And Resources", href: links.library },
        ],
      },
      {
        title: "Health and living",
        icon: "home",
        items: [
          { label: "TimelyCare", href: "https://www.timelycare.com/wust" },
          { label: "Housing Information", href: w("housing-information") },
          { label: "College Safety Information", href: w("college-safety-information") },
          { label: "Health Insurance", href: "https://www.internationalstudentinsurance.com/school_requirements/7002/IGlobal_University.html" },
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
        title: "Work and training",
        icon: "briefcase",
        items: [
          { label: "On-Campus Employment", href: w("on-campus-employment") },
          { label: "Curricular Practical Training (CPT)", href: w("cpt") },
          { label: "Optional Practical Training (OPT)", href: w("opt") },
          { label: "Severe Economic Hardship", href: w("severe-economic-hardship") },
        ],
      },
      {
        title: "Extension and support",
        icon: "chat",
        items: [
          { label: "Optional Practical Training Extension (STEM OPT)", href: w("stem-opt") },
          { label: "Special Student Relief", href: w("special-student-relief") },
          { label: "English As A Second Language (ESL)", href: w("esl") },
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
        title: "Admissions and resources",
        icon: "flag",
        items: [
          { label: "Military Admissions And Financial Aid", href: w("military-admissions") },
          { label: "Military And Veteran Resource Center", href: w("mvrc") },
        ],
      },
      {
        title: "Benefits and credit",
        icon: "medal",
        items: [
          { label: "Tuition Assistance", href: w("military-tuition-assistance") },
          { label: "VA Education Benefits", href: w("va-education-benefits") },
          { label: "Military Transfer Credit", href: w("military-transfer-credit") },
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
        title: "News and events",
        icon: "News",
        items: [
          { label: "News", href: links.news },
          { label: "Event", href: links.events },
          { label: "Conference", href: w("conference") },
        ],
      },
      {
        title: "Publications and alerts",
        icon: "bell",
        items: [
          { label: "Blog", href: w("blog") },
          { label: "Press Releases", href: w("press-releases") },
          { label: "Newsletter", href: w("newsletter") },
          { label: "Emergency Announcement", href: w("emergency-announcement") },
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
