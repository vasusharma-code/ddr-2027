/**
 * All site copy and contest facts in one place.
 * Facts sourced from docs/research/abu-robocon-2027.md (official ABU Robocon
 * 2027 site + rulebook v1.1) and docs/research/site-audit.md (DD Robocon
 * identity). Never hardcode facts in components — add them here.
 */

export const site = {
  name: "DD Robocon 2027",
  tagline: "India's national robotics championship",
  // India edition details are not yet announced — shown as TBA everywhere.
  indiaEdition: {
    status: "To be announced",
    note: "Dates and registration for DD Robocon 2027 India will be announced here.",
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
    "Ancient engineers built monumental temple circuits across the archipelago as one energy network. Teams resurrect the stone architecture — a three-minute marathon of relentless vertical logistics.",
  match: "3-minute red-vs-blue matches. No early finish — the full three minutes are always played.",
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
    "DD Robocon is India's national robotics championship, organized by Doordarshan. Engineering teams from across the country design and fabricate robots to the ABU Robocon rulebook — the national champion represents India at the ABU Asia-Pacific Robot Contest.",
  path: [
    {
      step: "01",
      title: "Build to the rulebook",
      detail: "Undergraduate teams of 3 students + 1 instructor, one institution per team.",
    },
    {
      step: "02",
      title: "Win DD Robocon India",
      detail: "National selection contest following the official ABU Robocon 2027 rulebook.",
    },
    {
      step: "03",
      title: "Represent India",
      detail: "The champion travels to Solo, Indonesia for ABU Robocon 2027.",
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
