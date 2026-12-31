// Every picture on the site, in one place.
// Before the old wust.edu is retired, copy these files into /public and change `media` to "".
const media = "https://wust.edu";

export const images = {
  logo: { src: "/logo/wust-logo.webp", width: 1007, height: 248, alt: "Washington University of Science and Technology" },
  logoWhite: { src: `${media}/assets/frontend/img/logo_white.png`, width: 1069, height: 244, alt: "Washington University of Science and Technology" },
  commencement: { src: `${media}/uploads/gallery/17779828997885.webp`, width: 1280, height: 696, alt: "Rows of WUST graduates in caps, gowns and medals at commencement" },
  family: { src: `${media}/uploads/gallery/17779829661575.webp`, width: 1280, height: 696, alt: "A graduate in cap and gown holds his WUST diploma with his family beside him" },
  handshake: { src: `${media}/assets/frontend/img/about-company-1.jpg`, width: 770, height: 1300, alt: "A graduate holding her diploma shakes hands with a faculty member on stage" },
  picnic: { src: `${media}/uploads/gallery/17253681567117.webp`, width: 1280, height: 696, alt: "Students, staff and families wave at the camera at an outdoor WUST gathering" },
  race: { src: `${media}/uploads/gallery/17253681214637.webp`, width: 1280, height: 696, alt: "A student shouts as he breaks the finish-line ribbon at a WUST outdoor event" },
  classroom: { src: `${media}/uploads/gallery/17253681921820.webp`, width: 1280, height: 696, alt: "People listening closely in a full WUST classroom" },
  ctf: { src: `${media}/uploads/news/17761072328678.webp`, width: 1200, height: 630, alt: "Student teams and judges holding certificates at the WUST cybersecurity competition" },
  mou: { src: `${media}/uploads/news/17942510585171.webp`, width: 1200, height: 630, alt: "Leaders of WUST and Bangladesh National University shake hands after signing an agreement" },
  women: { src: `${media}/uploads/news/17752299913258.webp`, width: 1200, height: 630, alt: "A panel of women speaks on stage to an audience at WUST" },
  pmi: { src: `${media}/uploads/news/17913878815774.webp`, width: 1200, height: 630, alt: "Award winners on stage at the 2026 Project Management Institute conference in Washington, DC" },
  ijcaci: { src: `${media}/uploads/news/17852604231742.webp`, width: 1200, height: 630, alt: "Conference guests and WUST leaders present a certificate at IJCACI 2026" },
  green: { src: `${media}/uploads/news/1792094529728.webp`, width: 1200, height: 630, alt: "The WUST building in Alexandria among green trees" },
  greece: { src: `${media}/uploads/news/17966676373778.webp`, width: 1200, height: 630, alt: "A WUST professor leans over a computer to help a group of young students" },
  // Campus life photos from WUST, in public/campus.
  gisGala: { src: "/campus/gis-gala-hd.jpg", alt: "Students, faculty and guests stand together at the WUST GIS Gala 2026" },
  fullHall: { src: "/campus/full-hall.jpg", alt: "Students fill a hall at WUST, smiling and waving, with blue and gold balloons behind them" },
  computerLab: { src: "/campus/computer-lab.jpg", alt: "Students take computers apart around tables with red toolboxes in a WUST lab" },
  campusBuilding: { src: "/campus/building.jpg", alt: "The white WUST building in Alexandria, with the university’s name and seal near the roof" },
  cultures: { src: "/campus/cultures.jpg", alt: "Five women in colorful embroidered traditional dress stand behind a table of snacks and crafts" },
  festivalBooth: { src: "/campus/festival-booth.jpg", alt: "Two women in WUST T-shirts talk with visitors at the university’s booth at an outdoor festival" },
  craftTable: { src: "/campus/craft-table.jpg", alt: "Students sit along a table painting small clay pots with bright craft paints" },
  festivalTeam: { src: "/campus/festival-team.jpg", alt: "The WUST team in university T-shirts poses with two visitors in front of the university’s tent at an outdoor festival" },
  lakeDay: { src: "/campus/lake-day.jpg", alt: "Students, staff and families wave and smile together on the grass beside a lake" },
  // Event photos, in public/events.
  christmas: { src: "/events/christmas.jpg", alt: "A red and gold bauble on a Christmas tree with warm lights behind it" },
  newYear: { src: "/events/new-year.jpg", alt: "Fireworks over the Lincoln Memorial, the Washington Monument and the Capitol" },
  // Student success stories, in public/stories. Both come from wust.edu.
  graduation: { src: "/stories/graduation.jpg", alt: "WUST graduates on stage raise and toss their caps" },
  class2025: { src: "/stories/class-of-2025.jpg", alt: "Rows of graduates in caps and gowns at the Class of 2025 ceremony" },
  // Program cards. These files live in public/programs, so swapping one is just replacing the file.
  bsba: { src: "/programs/bsba.jpg", alt: "A smiling woman takes notes beside a laptop in an office" },
  mba: { src: "/programs/mba.jpg", alt: "Three students study together at an outdoor table" },
  stemMba: { src: "/programs/stem-mba.jpg", alt: "Three colleagues go over papers and sticky notes in a meeting" },
  bsit: { src: "/programs/bsit.jpg", alt: "A woman writes code on two large monitors" },
  msit: { src: "/programs/msit.jpg", alt: "A woman with a laptop stands in front of server racks" },
  mscs: { src: "/programs/mscs.jpg", alt: "A computer lab with threat-monitoring screens on the wall" },
  madsai: { src: "/programs/madsai.jpg", alt: "Two colleagues study charts on paper and on a laptop" },
  mase: { src: "/programs/mase.jpg", alt: "Two developers talk through code on a large screen" },
  // Large program photos, in public/programs/hd. All but the first are from Unsplash and free for commercial use (unsplash.com/license).
  // The code at the end of each line is the photo's page: unsplash.com/photos/<code>.
  bsbaHd: { src: "/programs/hd/bsba-office.jpg", alt: "A smiling woman takes notes beside a laptop in an office" }, // bsba.jpg above, enlarged
  mbaHd: { src: "/programs/hd/mba.jpg", alt: "Four business people in suits talk around an office table" }, // Cnsh9WwhVCw
  stemMbaHd: { src: "/programs/hd/stem-mba.jpg", alt: "A man presents charts on a large screen to his colleagues" }, // rOvpex8XDeU
  bsitHd: { src: "/programs/hd/bsit.jpg", alt: "A woman and a man work through code on a laptop in a computer room" }, // IgUR1iX0mqM
  msitHd: { src: "/programs/hd/msit-computer-lab.jpg", alt: "Five people work at computers in a bright computer lab" }, // RbC4-8CdbVQ
  mscsHd: { src: "/programs/hd/mscs-shield.jpg", alt: "A person at a laptop that shows a security shield over a world map" }, // AvSFPw5Tp68
  madsaiHd: { src: "/programs/hd/madsai.jpg", alt: "A man works on a small robot in front of screens full of code" }, // mZ-vSMus7zM
  maseHd: { src: "/programs/hd/mase.jpg", alt: "A software engineer reads code on two monitors" }, // 64YrPKiguAE
  aos: { src: "/programs/aos.jpg", alt: "A lab worker in protective clothing holds a blood sample over a microscope" },
  mac: { src: "/programs/mac.jpg", alt: "A trainee in blue scrubs has her blood pressure taken by a classmate" },
  mbcc: { src: "/programs/mbcc.jpg", alt: "A health care worker with a stethoscope types on a laptop" },
  building: { src: `${media}/assets/frontend/img/about-company-2.jpg`, width: 770, height: 610, alt: "The WUST building at 2900 Eisenhower Avenue in Alexandria, Virginia" },
};

// The banner film. To use other footage, replace these files or point to new ones.
// Keep it silent and free of on-screen text, because the headline sits on top.
// Both files are silent copies of wust-overall.mp4, without the fades to black at its ends:
// `hd` (1080p) plays on tablets and computers, `mp4` (900p, much smaller) on phones.
export const bannerVideo = {
  hd: "/video/wust-banner-hd.mp4",
  mp4: "/video/wust-banner.mp4",
  poster: "/video/wust-banner-poster.jpg",
};
