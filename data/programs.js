// `featured` puts a program in the homepage slider; its text is the short label on a closed panel.
// Programs without it do not appear in the slider, but can still be chosen in the request form.
// `onBanner` puts a school’s links on the banner photo, in that order.
// f1Closed: the graduate programs page says these are not open to F-1 students at this time.
export const levels = [
  { id: "any", label: "All levels" },
  { id: "bachelor", label: "Bachelor’s", plural: "Bachelor’s degrees" },
  { id: "master", label: "Master’s", plural: "Master’s degrees" },
  { id: "associate", label: "Associate", plural: "Associate degree" },
  { id: "certificate", label: "Certificate", plural: "Certificates" },
];

export const schools = [
  {
    name: "School of Business",
    short: "Business",
    onBanner: 2,
    image: "classroom",
    focus: "24% 25%",
    programs: [
      {
        name: "BS in Business Administration",
        code: "BSBA", featured: "BS Business Administration", image: "bsba", focus: "45% 40%", level: "bachelor",
        detailLabel: "Specializations",
        details: ["Leadership and Management", "Accounting and Finance", "Human Resources Management", "Project Management"],
        href: "https://wust.edu/bsba",
      },
      {
        name: "Master of Business Administration",
        code: "MBA", featured: "MBA", image: "mba", focus: "60% 45%", level: "master",
        detailLabel: "Concentrations",
        details: ["Leadership and Management", "Accounting and Finance", "Information Technology", "Health Care Management", "Human Resources Management", "Project Management"],
        href: "https://wust.edu/mba",
      },
      {
        name: "STEM-MBA in Management Science",
        code: "STEM-MBA", image: "stemMba", focus: "50% 20%", level: "master", f1Closed: true,
        detailLabel: "Topics include",
        details: ["digital transformation", "data-driven decision-making"],
        href: "https://wust.edu/stem-mba-management-science",
      },
    ],
  },
  {
    name: "School of Information Technology",
    short: "Information Technology",
    onBanner: 1,
    image: "ctf",
    focus: "52% 60%",
    programs: [
      {
        name: "BS in Information Technology",
        code: "BSIT", featured: "BS Information Technology", image: "bsit", focus: "85% 30%", level: "bachelor",
        detailLabel: "Specializations",
        details: ["Cybersecurity", "Enterprise Information Management", "Software Engineering"],
        href: "https://wust.edu/bsit",
      },
      {
        name: "MS in Information Technology",
        code: "MSIT", featured: "MS Information Technology", image: "msit", focus: "75% 40%", level: "master",
        detailLabel: "Concentrations",
        details: ["IT Systems and Management", "Data Management and Analytics", "Software Design and Management"],
        href: "https://wust.edu/msit-ces",
      },
      {
        name: "MS in Cybersecurity",
        code: "MSCS", featured: "MS Cybersecurity", image: "mscs", focus: "50% 50%", level: "master",
        detailLabel: "Topics include",
        details: ["security fundamentals", "risk management", "forensics and network intrusion"],
        href: "https://wust.edu/mscs-programs",
      },
      {
        name: "MS in Applied Data Science and Artificial Intelligence",
        code: "MADSAI", featured: "MS Data Science and AI", image: "madsai", focus: "30% 25%", level: "master", f1Closed: true,
        detailLabel: "Topics include",
        details: ["machine learning", "Python and SQL", "data visualization", "cloud platforms"],
        href: "https://wust.edu/master-of-science-in-applied-data-science-and-ai",
      },
      {
        name: "MS in Applied Software Engineering",
        code: "MASE", image: "mase", focus: "50% 30%", level: "master", f1Closed: true,
        detailLabel: "Topics include",
        details: ["mobile app development", "cloud computing", "DevOps"],
        href: "https://wust.edu/master-of-science-in-applied-software-engineering",
      },
    ],
  },
  {
    name: "School of Health Sciences",
    short: "Health Sciences",
    image: "building",
    focus: "60% 40%",
    programs: [
      { name: "Associate in Clinical Lab Science", code: "AOS", image: "aos", focus: "22% 30%", level: "associate", details: ["blood collection", "anatomy and physiology", "about two years"], href: "https://wust.edu/aos" },
      { name: "Medical Assistant Certification", code: "MAC", image: "mac", focus: "45% 30%", level: "certificate", details: ["patient care", "phlebotomy", "EKG", "10 weeks"], href: "https://wust.edu/mac" },
      { name: "Medical Billing and Coding Certificate", code: "MBCC", image: "mbcc", focus: "88% 50%", level: "certificate", details: ["insurance claims", "diagnosis codes", "health records", "10 weeks"], href: "https://wust.edu/mbcc" },
    ],
  },
];
