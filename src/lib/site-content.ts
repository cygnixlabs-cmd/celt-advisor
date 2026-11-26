export const site = {
  name: "CELT Educational Consultancy Centre",
  short: "CELT",
  tagline: "Education you can believe in.",
  headline: "Over 18 years of success stories",
  subhead:
    "Trusted education advisory in Hawally, Kuwait. We guide students from foundation through UK diplomas, bachelor’s and master’s top-ups, professional qualifications, and study abroad.",
  address: "Floor 5, Office 508, Al-Rehab Complex, Tunisia Street, Hawally, Kuwait",
  hours: "Saturday–Wednesday 12:00–8:00 · Thursday 12:00–5:00 · Friday closed",
  instagram: "https://www.instagram.com/ccc_kw/",
  instagramHandle: "@ccc_kw",
  website: "https://ccc-edu.org",
  intakes: "September, January and May",
};

/** Figures published on ccc-edu.org, plus 18+ years as requested by CELT. */
export const milestones = [
  { value: "18+", label: "Years of success stories", note: "As requested by CELT; the public site also describes 16+ years of consultancy in Kuwait." },
  { value: "23k+", label: "Counselling sessions", note: "Published on ccc-edu.org." },
  { value: "3k+", label: "Graduates", note: "Published on ccc-edu.org." },
  { value: "500+", label: "Accredited universities", note: "Published on ccc-edu.org." },
  { value: "30+", label: "Professors", note: "Published on ccc-edu.org." },
  { value: "29+", label: "Awards", note: "Published on ccc-edu.org." },
];

export const services = [
  {
    title: "Study in Kuwait",
    body: "UK OTHM diplomas from Level 3 to Level 7, UK university top-up degrees, and University of the Punjab associate degrees, taught face-to-face and online from Hawally.",
  },
  {
    title: "Study-abroad counselling",
    body: "Admissions, visa guidance, scholarships, and pre- and post-departure support for the UK, USA, Canada, Germany, Ireland, Australia, New Zealand, the UAE, Hungary, and medicine pathways in Europe.",
  },
  {
    title: "Test preparation & exams",
    body: "IELTS, TOEFL, PTE, LanguageCert and GED preparation, an English course, ACCA and CMA pathways, and an authorised PSI test centre in Hawally.",
  },
  {
    title: "First consultation",
    body: "A free first consultation with a counsellor to understand your level, goals, and the right next qualification — then support through application and enrolment.",
  },
];

export type Programme = {
  name: string;
  detail: string;
  meta?: string;
};

export type ProgrammeGroup = {
  id: string;
  title: string;
  kicker: string;
  intro: string;
  programmes: Programme[];
};

export const programmeGroups: ProgrammeGroup[] = [
  {
    id: "foundation",
    title: "Foundation & school completion",
    kicker: "Level 3",
    intro: "A starting point after O Levels, or for learners aged 16 and over who want a UK-style foundation before a diploma or degree.",
    programmes: [
      {
        name: "OTHM Level 3 Foundation Diploma for Higher Education Studies",
        detail:
          "About 6–8 months, 120 credits, six units. Open from age 16 with no formal entry requirement. Described as equivalent to GCE AS/A Levels or Grade 12, with progression to OTHM Level 4 or undergraduate routes.",
        meta: "UK · Ofqual-regulated",
      },
      {
        name: "OTHM Level 3 Technical Certificate in Occupational Health & Safety",
        detail: "34 credits, about 12–14 weeks, from age 16 with no formal qualification. A pathway toward later OTHM Level 6 Occupational Health & Safety.",
        meta: "12–14 weeks",
      },
      {
        name: "GED preparation",
        detail: "Preparation for the four GED subjects: Mathematical Reasoning, Reasoning Through Language Arts, Social Studies, and Science. Schedule and fees are confirmed by a counsellor.",
      },
    ],
  },
  {
    id: "othm",
    title: "OTHM diplomas",
    kicker: "Levels 4–7",
    intro: "UK Ofqual-regulated diplomas taught in Kuwait, face-to-face and online, assessed by assignment and externally verified by OTHM.",
    programmes: [
      {
        name: "Level 4 diplomas",
        detail:
          "About one academic year, 120 credits — equivalent to an HNC or year 1 of a UK bachelor’s. Fields listed: Business Management, Accounting & Business, Information Technology, Education & Training Management, Tourism & Hospitality Management, and Health & Social Care Management.",
        meta: "Year 1 equivalent",
      },
      {
        name: "Level 5 diplomas",
        detail:
          "About one academic year, 120 credits — equivalent to an HND, a foundation degree, or year 2 of a UK bachelor’s. Fields listed: Business Management, Accounting & Business, Information Technology, Education & Training, Tourism & Hospitality, and Health & Social Care.",
        meta: "Year 2 equivalent",
      },
      {
        name: "Level 5 Extended diplomas",
        detail: "Level 4 and Level 5 together, 240 credits, about two academic years, in Business Management or Accounting & Business — then a final-year UK top-up.",
        meta: "240 credits · 2 years",
      },
      {
        name: "Level 6 Diploma in Occupational Health & Safety",
        detail: "About four months, for people moving into a senior health-and-safety role. Successful completion makes the learner eligible to apply for CertIOSH membership.",
        meta: "About 4 months",
      },
      {
        name: "Level 7 diplomas",
        detail:
          "Master’s-level diplomas, 120 credits, about one year. Listed pathways: Strategic Management & Leadership, Accounting & Finance, Education Management & Leadership, and Human Resource Management — each leading toward a named university top-up.",
        meta: "Master’s level",
      },
    ],
  },
  {
    id: "bachelors",
    title: "UK bachelor’s top-ups",
    kicker: "Final year",
    intro: "About one year, assignment-based, awarded by the named UK university. CELT helps with admission formalities, university accounts, and assignment support. Intakes in September, January and May.",
    programmes: [
      {
        name: "Bachelor’s in Business Management (top-up)",
        detail: "About six modules, all assignments. Universities named: University of Derby, Arden University, and the University of Hertfordshire. Entry: OTHM Level 4 and 5 in Business Management or a related field, or equivalent.",
        meta: "Derby · Arden · Hertfordshire",
      },
      {
        name: "Bachelor’s in Accounting & Finance (top-up)",
        detail: "Distance learning, about six modules. Universities named: Derby, Arden, and Hertfordshire. Entry: OTHM Level 4 and 5 in Accounting and Business or equivalent.",
        meta: "Derby · Arden · Hertfordshire",
      },
      {
        name: "Bachelor’s in Business Computing & Information Systems (top-up)",
        detail: "About 4–6 modules, assignments. Universities named: Derby, Arden, Hertfordshire, and Middlesex University London. Entry: OTHM Level 4 and 5 in Information Technology or equivalent.",
        meta: "Derby · Arden · Hertfordshire · Middlesex",
      },
    ],
  },
  {
    id: "masters",
    title: "UK master’s & MBA top-ups",
    kicker: "Postgraduate",
    intro: "Research methods and a consultancy project or dissertation, supervised by the university, after the matching OTHM Level 7 diploma.",
    programmes: [
      {
        name: "MBA (top-up)",
        detail: "About one year. Universities named: Buckinghamshire New University, the University of Derby, and the University of Buckingham. Entry: OTHM Level 7 Diploma in Strategic Management & Leadership, and a bachelor’s in a related field.",
        meta: "Bucks New · Derby · Buckingham",
      },
      {
        name: "MSc Accounting & Finance (top-up)",
        detail: "About one year. Universities named: Derby, Arden, and the University of Northampton. Entry: OTHM Level 7 Diploma in Accounting & Finance or equivalent, and a bachelor’s degree.",
        meta: "Derby · Arden · Northampton",
      },
      {
        name: "MA Education Management & Leadership (top-up)",
        detail: "Duration published as 1.5 years. Universities named: Derby and the University of Buckingham. Entry: OTHM Level 7 in Education Management & Leadership or equivalent, and a related bachelor’s.",
        meta: "Derby · Buckingham · 1.5 years",
      },
      {
        name: "MA Human Resource Management (top-up)",
        detail: "Built on the OTHM Level 7 Diploma in Human Resource Management (six units, 120 credits). The top-up is for students who already hold that diploma.",
        meta: "After Level 7 HRM",
      },
      {
        name: "MSc Project Management (top-up)",
        detail: "About one year, University of Buckingham. Entry published: OTHM Level 7 Diploma in Project Management and a related bachelor’s. A counsellor confirms whether that Level 7 is in the current intake.",
        meta: "University of Buckingham",
      },
    ],
  },
  {
    id: "punjab",
    title: "University of the Punjab",
    kicker: "Associate degrees",
    intro: "Two-year associate degrees awarded by the University of the Punjab, Pakistan, with an examination centre in Kuwait. Entry is typically Intermediate or equivalent.",
    programmes: [
      {
        name: "Associate Degree in Arts (ADA / B.A.)",
        detail: "Two years. Subjects published include English, Islamic Studies, Education, Sociology, Journalism, English Literature, History, Arabic, Persian and Geography. Classes three times a week.",
        meta: "Exam centre in Kuwait",
      },
      {
        name: "Associate Degree in Commerce (ADC / B.Com)",
        detail: "Two years covering accounting, economics, business law, taxation, auditing, cost accounting, and related commerce subjects.",
        meta: "Exam centre in Kuwait",
      },
    ],
  },
  {
    id: "professional",
    title: "Professional & test preparation",
    kicker: "Career qualifications",
    intro: "Professional accountancy pathways and English language preparation, plus an authorised exam venue in Hawally.",
    programmes: [
      {
        name: "ACCA",
        detail: "ACCA accountancy pathway, with a computer-based exam centre. Entry routes published include A Levels and GCSEs, a bachelor’s degree, or an ACCA foundation diploma. Exemptions are decided by ACCA, not by CELT.",
      },
      {
        name: "CMA",
        detail: "CMA training covering Part 1 and Part 2, with IFRS and corporate tax training. Batch dates and fees are confirmed by a counsellor.",
      },
      {
        name: "IELTS, TOEFL, PTE & LanguageCert preparation",
        detail: "Preparation for Academic and General English tests. Published shape for several courses: around 16 classes over about 1.5 months, with online and on-campus options. CELT prepares candidates; it is not described as an IELTS test centre in the material reviewed.",
      },
      {
        name: "English course",
        detail: "A four-month English course, three classes a week. The published fee is 125 KD per month; a counsellor confirms this is still current.",
        meta: "4 months",
      },
      {
        name: "Authorised PSI test centre",
        detail: "CELT hosts exams as an authorised PSI test centre in Hawally. Candidates book their exam on the PSI website.",
      },
    ],
  },
  {
    id: "abroad",
    title: "Study abroad",
    kicker: "International admissions",
    intro: "Counselling for universities overseas, including admissions support, visa guidance, and pre- and post-departure help. CELT is listed as a partner of Aliff Overseas.",
    programmes: [
      {
        name: "Country counselling",
        detail: "Guides are published for the UK, USA, Canada, Germany, Ireland, Australia, New Zealand, the UAE and Hungary.",
      },
      {
        name: "Medicine programmes",
        detail: "European medicine counselling, with universities named including the University of Debrecen, Charles University, Tbilisi State Medical University, UMCH Hamburg, and selected Russian medical universities. Requirements differ; a counsellor advises on the current options.",
      },
    ],
  },
];

export const processSteps = [
  {
    n: "01",
    title: "Consultation",
    body: "A free first conversation — in the advisor chat, on WhatsApp, or at the Hawally office — to understand your current level, goals, and preferred way of studying.",
  },
  {
    n: "02",
    title: "Recommendation",
    body: "A counsellor maps a suitable pathway, such as a foundation, an OTHM diploma, a UK top-up, a Punjab associate degree, or a professional course, without pushing a programme that does not fit.",
  },
  {
    n: "03",
    title: "Application",
    body: "CELT helps with admission formalities, documents, and university accounts where a top-up or overseas place is involved.",
  },
  {
    n: "04",
    title: "Enrolment support",
    body: "Once you are placed, you receive timetable, assignment, and study support, with a counsellor available through the intake.",
  },
];

export const whyPoints = [
  {
    title: "A clear qualification ladder",
    body: "From a Level 3 foundation through diplomas to a one-year UK bachelor’s or master’s top-up, so you can see the next step from where you are now.",
  },
  {
    title: "Study from Kuwait",
    body: "Face-to-face classes in Hawally and online sessions, including assignment-based UK top-ups designed to sit alongside work.",
  },
  {
    title: "Named awarding bodies",
    body: "OTHM diplomas (Ofqual-regulated), UK university awards, and University of the Punjab associate degrees with an exam centre in Kuwait.",
  },
  {
    title: "Advice before you enrol",
    body: "The first consultation is free. Fees, entry, and recognition questions for your documents are confirmed by a counsellor in writing before you pay.",
  },
];

export const partners = [
  "OTHM (Ofqual-regulated)",
  "University of Derby",
  "Arden University",
  "University of Hertfordshire",
  "Middlesex University London",
  "Buckinghamshire New University",
  "University of Buckingham",
  "University of Northampton",
  "University of the Punjab",
  "Aliff Overseas",
  "Authorised PSI Test Centre",
];

export const levels = [
  "O Levels / IGCSE",
  "A Levels / Grade 12",
  "Diploma",
  "Bachelor's degree",
  "Master's degree",
  "Other / not sure",
];

export const interests = [
  "Foundation / complete high school",
  "OTHM diplomas",
  "UK bachelor's top-up",
  "UK master's or MBA",
  "University of the Punjab",
  "ACCA or CMA",
  "English or test prep",
  "Study abroad",
];
