/**
 * All site copy and contest facts in one place.
 * Facts sourced from docs/research/abu-robocon-2027.md (official ABU Robocon
 * 2027 site + rulebook v1.1) and docs/research/site-audit.md (DD Robocon
 * identity). Never hardcode facts in components — add them here.
 */

export const site = {
  name: "DD Robocon 2027",
  tagline: "India's national robotics championship",
  // India edition calendar comes from the organizer's design PDF (UI folder);
  // registration form links are still to be announced.
  indiaEdition: {
    status: "Dates announced",
    note: "The India edition calendar is on the homepage — registration links to be announced.",
  },
  links: {
    abuSite: "https://aburobocon2027.id/",
    rulebook: "https://aburobocon2027.id/download/728/",
    rulebookPage: "https://aburobocon2027.id/rulebook/",
    ruleQuestions: "https://aburobocon2027.id/faq/",
    trailer: "https://www.youtube.com/watch?v=bFE8zVLjMnE",
    // DD Robocon's own channels (from the 2026 site footer) — ABU has none here
    youtube: "https://youtube.com/@ddnationalrobocon2441",
    instagram: "https://www.instagram.com/ddrobocon",
    facebook: "https://www.facebook.com/share/18nEjBGXC4/",
    ddr2026: "https://ddrobocon2026.vercel.app/",
  },
} as const;

export const contest = {
  title: "ABU Robocon 2027",
  theme: "The Pursuit of Mustika Nusantara",
  host: "Solo (Surakarta), Central Java, Indonesia",
  contestDay: "Sunday, 29 August 2027",
  contestDayShort: "29 Aug 2027",
  venue: "Edutorium UMS, Universitas Muhammadiyah Surakarta",
  organizer: "ABU — Asia-Pacific Broadcasting Union",
  hostCommittee: "TVRI · UMS · NHK · NHK Enterprises",
  format: "Preliminary League + Final Tournament",
  rulebookVersion: "Rulebook v1.1",
} as const;

export const schedule = [
  { date: "Fri 27 Aug", event: "Arrival of teams", highlight: false },
  {
    date: "Sat 28 Aug",
    event: "Orientation · test run · rehearsal · welcome reception",
    highlight: false,
  },
  {
    date: "Sun 29 Aug",
    event: "Contest day — Preliminary League + Final Tournament",
    highlight: true,
  },
  {
    date: "Mon 30 Aug",
    event: "Friendship Exchange Programme · ABU General Assembly",
    highlight: false,
  },
  { date: "Tue 31 Aug", event: "Departure", highlight: false },
] as const;

export const game = {
  concept:
    "Ancient temple circuits across the archipelago, rebuilt as one energy network — a three-minute marathon of relentless vertical logistics.",
  robots: [
    {
      name: "TR — Transporter Robot",
      detail: "Manual or automatic. Harvests blocks and the Mustika, carries up to 3 blocks.",
    },
    {
      name: "BR — Builder Robot",
      detail: "Fully automatic. Builds towers on two elevated levels, carries up to 2 blocks.",
    },
  ],
  objects: [
    {
      name: "Earth Blocks",
      detail: "350 mm cardboard cubes — 20 per team, team-supplied.",
      points: "10–40",
    },
    {
      name: "Sky Blocks",
      detail: "12 shared cubes, one red face, one blue — flippable. Points follow the color up.",
      points: "40–80",
    },
    {
      name: "The Mustika",
      detail: "A Mikasa V300W volleyball enshrined atop the Central Pillar.",
      points: "250",
    },
  ],
  mandate: {
    name: "Sanctuary Mandate",
    detail:
      "Two Complete Towers — including one in the Shared Area — unlock the right to enshrine the Mustika.",
  },
  constraints: ["50 kg max per robot", "24 V nominal supply", "No drones", "Red emergency stop required"],
} as const;

export const awards = [
  "ABU Robocon Award",
  "Grand Prix",
  "First Runner-up",
  "Second Runner-ups (2)",
  "Idea Award",
  "Design Award",
  "Technical Award",
  "Special Awards",
] as const;

export const about = {
  intro:
    "India's national robotics championship, organized by Doordarshan. Teams build to the ABU rulebook — the champion represents India at the Asia-Pacific contest.",
  path: [
    {
      step: "01",
      title: "Build to the rulebook",
      detail: "Undergraduate teams of 3 students + 1 instructor, one institution per team.",
    },
    {
      step: "02",
      title: "Win DD Robocon India",
      detail: "India's national selection, played to the official rulebook.",
    },
    {
      step: "03",
      title: "Represent India",
      detail: "The champion flies to Solo for the international week.",
    },
  ],
  institutions: [
    { name: "Doordarshan", role: "Organizer", logo: "/brand/dd.png" },
    { name: "IIT Delhi", role: "Host institution", logo: "/brand/iit-delhi.png" },
    { name: "STPI", role: "Partner", logo: "/brand/stpi.png" },
  ],
} as const;

export const footer = {
  secretariat: {
    name: "DD Robocon Secretariat",
    address: "Department of Mechanical Engineering, Indian Institute of Technology Delhi, Hauz Khas, New Delhi – 110016",
    phone: "+91-90138-99145",
    email: "ddroboconiitd@gmail.com",
  },
  credit: { name: "Vasu Sharma", url: "https://www.linkedin.com/in/vasusharma-code" },
  copyright: "DD Robocon",
} as const;

/**
 * DD Robocon 2027 pre-registration — the organizer's Google Form (link
 * supplied by the site owner, 4 Dec 2026). The deadline was the organizer's
 * design PDF (page 4): "31st December 2026 — Pre-registration for DD
 * Robocon 2027". The site owner extended the published 31 December 2026
 * deadline by seven days to 7 January 2027.
 */
export const preregistration = {
  eyebrow: "DD Robocon 2027",
  title: "Pre-registration is open.",
  previousNote: "Closes 31 December 2026.",
  note: "Closes 7 January 2027.",
  extensionNote:
    "Due to enthusiastic responses this year, we’re extending registration by 7 days, until 7 January 2027, to encourage other teams.",
  register:
    "https://docs.google.com/forms/d/e/1FAIpQLSdx0tch89OmPsWhNx3AheOexyE4RNXG0O5Bk33yw1BG7KZ9nA/viewform",
  registerLabel: "Pre-register now",
} as const;

/**
 * Robotics workshop — copy verbatim from the organizer's poster (artwork
 * revised twice: 4 Dec 2026, UI/709e545b-4cee-41c5-814e-29f53fed0655.jpg,
 * original UI/WhatsApp Image 2026-11-23 at 4.12.36 PM.jpeg; and 22 Dec
 * 2026, UI/Copy of 2027 Robocon Workshop Poster.png, the v3 poster below,
 * which adds the registration deadline). The script line is from the
 * earlier artwork; the 22 Dec poster reads "An Exciting Robotics Workshop"
 * there. The pre-register link is the QR target printed on the current
 * poster (decoded from the QR code), a Google Form.
 * Registration links never invented — only what the organizer printed.
 */
export const workshop = {
  eyebrow: "Robotics Workshop",
  script: "We’re back!",
  title: "How to Build an Autonomous Robot?",
  lede: "Want to expand your knowledge and win exciting prizes? No prerequisites required, just a passion for robotics.",
  details: [
    { label: "Dates", value: "8, 9 and 10 January 2027" },
    { label: "Timings", value: "9 am to 6 pm" },
    { label: "Venue", value: "IIT Delhi, Hauz Khas, New Delhi" },
    {
      label: "Registration",
      previousValue: "Open till 31 December 2026",
      value: "Open till 7 January 2027",
      updated: true,
    },
  ],
  extensionNote:
    "To help the maximum number of students, we’re extending registration by 7 days, until 7 January 2027.",
  register:
    "https://docs.google.com/forms/d/e/1FAIpQLSf8JpxVJCj0HXt7vTekOW4MqOPa0sw8SILsSmKQhpLLXjUygQ/viewform?usp=header",
  registerLabel: "Register Here",
  poster: {
    src: "/media/autonomous-robot-workshop-poster-v3.webp",
    alt: "Official poster for the robotics workshop How to Build an Autonomous Robot? — 8, 9 and 10 January 2027, 9 am to 6 pm at IIT Delhi, Hauz Khas, New Delhi, registrations open till 25 December 2026, with two robot mascots flanking a sign-up QR code",
    width: 1080,
    height: 1350,
  },
} as const;

/**
 * Student Interaction Session — copy verbatim from the organizer's poster
 * (UI/Introduction to DD ROBOCON 2027.png). The registration link is the
 * QR target printed on the poster (a live Google Form).
 */
export const session = {
  eyebrow: "Student Interaction Session",
  script: "DD Robocon is back again!",
  title: "Introduction to DD ROBOCON 2027",
  details: [
    { label: "Date", value: "4 November 2027" },
    { label: "Time", value: "5:30 PM to 7:00 PM" },
    { label: "Mode", value: "Online" },
  ],
  register: "https://qrto.org/wLj7w9",
  registerLabel: "Register here for the session",
  poster: {
    src: "/media/intro-session-poster.webp",
    alt: "Official poster for the Student Interaction Session — Introduction to DD ROBOCON 2027, an online session on 4 November, 5:30–7:00 PM, with robots before a temple skyline and a registration QR code",
    width: 1080,
    height: 1350,
  },
} as const;

/** Hero typeline — the verbs of the 2027 game, cycled by <Typeline />. */
export const typeline = [
  "Build the temple towers.",
  "Claim the Sanctuary Mandate.",
  "Enshrine the Mustika.",
  "Represent India.",
] as const;

/**
 * Homepage hero — copy verbatim from the organizer's design PDF
 * (UI/DD Robocon 2027 The Quest for Mustika.pdf, pages 1–3).
 */
export const home = {
  eyebrow: "Win a chance to represent India in Solo, Indonesia!",
  titleLines: [
    { text: "DD Robocon 2027", accent: null },
    { text: "The Pursuit for ", accent: "Mustika" },
  ],
  paragraphs: [
    "DD Robocon India 2027, organized by IIT Delhi, Prasar Bharati, and STPI, serves as the exclusive national qualifier for the highly anticipated International Robotics Competition, ABU Robocon 2027. This thrilling event challenges robots to master complex physical tasks in “The Pursuit of Mustika Nusantara” against the clock, while fostering lasting bonds among visionary young minds. Welcome to the future of innovation!",
    "Showcase your engineering prowess on the global stage! The winner of DD Robocon India 2027 will proudly represent the nation in the Asia-Pacific Robocon competition, hosted in Solo, Indonesia. Step up to the challenge, and let your innovation shine on an international platform!",
  ],
  heroArt: {
    src: "/media/mustika-title-art.webp",
    alt: 'Official "The Pursuit of Mustika Nusantara" artwork of ABU Robocon 2027',
    width: 1600,
    height: 900,
  },
  logo: {
    src: "/brand/dd-robocon-2027-logo.png",
    alt: "DD Robocon 2027 — The National Robotics Championship",
    width: 1028,
    height: 552,
  },
} as const;

/**
 * India edition milestones — from the organizer's design PDF (page 4) in the
 * structure of the 2026 site's Important Dates. The PDF's "31st January 2026"
 * is a typo: the poster page in the same file says "31st Jan 2027 · Stage 1
 * Submission", so 2027 it is. Pre-registration has since been extended
 * from 31 December 2026 to 7 January 2027 by the site owner.
 */
export const importantDates = [
  {
    updated: true,
    previousDay: "31",
    previousOrdinal: "st",
    previousDate: " December 2026",
    day: "7",
    ordinal: "th",
    date: " January 2027",
    description: "Pre-registration for DD Robocon 2027",
    extensionNote:
      "Due to enthusiastic responses this year, we’re extending registration by 7 days, until 7 January 2027, to encourage other teams.",
  },
  {
    day: "31",
    ordinal: "st",
    date: " January 2027",
    description: "Submission of Concept note and idea solution",
  },
  {
    day: "15",
    ordinal: "th",
    date: " February 2027",
    description: "Shortlisting for Stage 1",
  },
  {
    day: "15",
    ordinal: "th",
    date: " May 2027",
    description: "Deadline for Stage 2 Video Submission",
  },
  {
    day: "31",
    ordinal: "st",
    date: " May 2027",
    description: "Stage 2 Shortlisting",
  },
  {
    day: "1-4 ",
    ordinal: null,
    date: "July 2027",
    description: "DD Robocon 2027 Final Event",
  },
] as const;
