/**
 * DD Robocon 2026 Newsletter — No. 1, 2026-2027.
 * Every string and asset below is taken verbatim from the organizer's PDF
 * (UI/DD Robocon 2026 Newsletter-final with corrections.pdf): copy, image
 * placement, captions, links, and credits. Never edit facts here without a
 * new source file in UI/.
 */

export const newsletter = {
  issue: "No. 1 2026-2027",
  wordmark: "Newsletter",
  title: "DD-ROBOCON 2026",
  tagline: ["IGNITING INNOVATION THROUGH", "ROBOTIC EXCELLENCE"],

  intro:
    "The DD-ROBOCON 2026, India’s premier robotics contest that blends technology, creativity, and teamwork, was successfully held during 2–5 July 2026 at IIT Delhi. Organized in collaboration with Doordarshan and STPI, this year’s edition featured the exciting theme of “Kung Fu Quest”, challenging teams to design robots capable of executing martial arts-inspired motions, intelligent pathfinding, and precision engineering. The competition showcased the evolving spirit of collaborative manual and fully autonomous systems working in flawless synchronization. Engineering teams from across India competed fiercely in the national rounds, with the winner earning the honor of representing the country at the prestigious ABU ROBOCON 2026 hosted in Hong Kong on August 23, 2026",

  kungFuQuest: {
    text: "The “Kung Fu Quest” theme for ABU Robocon 2026, hosted in Hong Kong, was inspired by traditional Chinese martial arts. Two robots collaborated to navigate the multi-tiered “Meihua Forest”, secure sacred scrolls, and battle their opponent in giant Tic-Tac-Toe",
    banner: {
      src: "/newsletter/kungfu-banner.png",
      alt: "“Kung Fu Quest” — the official ABU Robocon 2026 theme banner with golden dragon artwork",
      width: 651,
      height: 218,
    },
  },

  arena: {
    src: "/newsletter/arena-2026.webp",
    alt: "The blue and red robots at their marks on the multi-tiered “Meihua Forest” arena of DD-Robocon 2026",
    width: 512,
    height: 288,
    caption:
      "As the vibrant blue and red robots take their marks on the multi-tiered “Meihua Forest”, the true spirit of DD-ROBOCON 2026 shines through a seamless blend of martial arts tradition and cutting-edge engineering.",
  },

  robocoon2027: {
    pill: "Moving to Robocon 2027 - Pursuit of Mustika Nusantara",
    text: "Set in Solo, Indonesia, ABU Robocon 2027’s theme, “The Pursuit of Mustika Nusantara” challenges teams to rebuild an ancient, mythical energy network. During a three-minute match, each team operates two robots: a Transporter Robot (TR) and an automatic Builder Robot (BR). The TR acts as a gatherer, collecting Earth Blocks from the ground level and delivering them to a designated transfer zone. The BR then takes over, using these blocks to construct towers on elevated platforms by stacking two Earth Blocks and crowning them with a team-colored Sky Block. Once a team successfully builds at least two towers to fulfill the “Sanctuary Mandate”, their robots race to retrieve a spherical artifact called the Mustika and place it atop the highest central pillar to restore the grid’s power and secure maximum points.",
    art: {
      src: "/newsletter/mustika-2027.webp",
      alt: "ABU Robocon 2027 key art — robots before the temple towers of “The Pursuit of Mustika Nusantara”",
      width: 640,
      height: 256,
    },
  },

  workshops: {
    heading: "Look out for Preparation Workshops for Robocon 2027!",
    text: "Organisers are planning online workshops between Oct-Nov’26 to help participants (especially beginners) submit first phase proposals and a physical workshop to build real robots in Dec’26-Jan’27",
    note: "Please visit our website regularly for further updates",
  },

  journey: {
    heading: "Journey to the Finals of DD Robocon 2026",
    lede: "The road to the finals was as competitive as the final matches themselves:",
    stages: [
      {
        label: "Stage 1:",
        text: " A total of 77 teams from engineering institutions across India submitted their design concepts, complete with CAD models and mechanism animations. Out of those, 70 teams were shortlisted for Stage 2 based on their conceptual strength and strategic approach.",
      },
      {
        label: "Stage 2:",
        text: " From the 70 teams that advanced to Stage 2, each poured months of effort into transforming their concepts into functional prototypes, capturing their robots in action through detailed performance videos. Out of these, 50 teams successfully showcased their creations, and after rigorous evaluation, 43 earned their place in the final stage — marking them as some of the most innovative and well-prepared contenders in DD-ROBOCON 2026.",
      },
      {
        label: "Final Stage:",
        text: " Ultimately, 39 teams appeared for the physical competition at IIT Delhi, where the best of India’s robotics talent showcased their creations.",
      },
    ],
  },

  winner: {
    heading: "NATIONAL WINNER OF DD-ROBOCON 2026",
    paragraphs: [
      "This year, LD College of Engineering claimed the National Champion title, defeating MIT World Peace University (MIT-WPU) in a thrilling final match. Showcasing seamless design, quick execution, and pinpoint accuracy in assembling weapons, securing Kung-Fu scrolls, and mastering the strategic Tic-Tac-Toe arena, the Gujarat team impressed judges and audiences alike.",
      "MIT-WPU, as the First Runner-Up, demonstrated remarkable coordination, innovative mechanisms, and consistent performance throughout the Kung Fu Quest challenges, making the final a true clash of champions. With their victory, LD College of Engineering proudly represented India at ABU ROBOCON 2026 in Hong Kong, competing against the world’s best on the international stage.",
    ],
    photo: {
      src: "/newsletter/team-stage.webp",
      alt: "Team Robocon LDCE on the champions’ stage with the Indian flag and championship banner",
      width: 1039,
      height: 425,
      caption: "Team LDCE at ABU Robocon 2026",
    },
  },

  international: {
    heading: "Team LDCE at International Stage",
    text: "Representing India at the ABU Robocon 2026 International Competition in Hong Kong, Team Robocon LDCE from L.D. College of Engineering competed against formidable opponents on the global stage. During the August 2026 tournament, the Indian team faced off in challenging matches against Macao (China) and Thailand. Team India fought incredibly hard and gave it their absolute best on the field, showcasing strong engineering and robotics skills that earned them the prestigious Special Award from Tokyo Electron Ltd.",
    photo: {
      src: "/newsletter/team-hongkong.webp",
      alt: "Team Robocon LDCE together at the ABU Robocon 2026 international venue in Hong Kong",
      width: 768,
      height: 355,
      caption: "Team LDCE at ABU Robocon 2026",
    },
  },

  volunteers: {
    heading: "Beyond Competition: Volunteers",
    text: "The success of DD-ROBOCON 2026 was powered not only by the competing teams but also by its incredibly dedicated volunteers and organizing committee. From setting up the complex “Kung Fu Quest” arena and managing crucial booth infrastructure, to handling logistics, help desk and registration, they worked tirelessly to ensure smooth and safe operations. These individuals also played a critical role in guiding teams, maintaining arena safety during the high-speed martial arts-inspired challenges, assisting judges, and troubleshooting on the fly. Their behind-the-scenes efforts — mastering everything from event scheduling to on-the-ground infrastructure — made the competition a resounding triumph. Truly, they were the silent force powering the success of this year’s DD-ROBOCON",
    photo: {
      src: "/newsletter/volunteers.webp",
      alt: "The volunteers and organizing committee of DD-Robocon 2026 gathered on stage",
      width: 702,
      height: 437,
      caption: "Volunteers of ABU Robocon 2026",
    },
  },

  voices: {
    heading: ["Voices from DD-Robocon 2026:", "Reflections and Experiences"],
    intro:
      "A major takeaway was the crucial role of communication and collaboration, from initial brainstorming to troubleshooting during testing. The event proved that technical excellence must go hand-in-hand with resilience, adaptability, and mutual support. Ultimately, these lessons will guide our future projects, reinforcing that teamwork and perseverance are the true engines of innovation",
    quotes: [
      {
        tone: "blue",
        text: "Volunteering behind the scenes at DD-Robocon 2026 at IIT Delhi was an incredible journey of managing logistics and participant communication. The fast-paced competition was a thrilling experience, witnessing the immense energy of the engineering teams firsthand. It was a privilege to support such a massive showcase of innovation and dedication",
        attribution: "-COMMENT FROM THE VOLUNTEERS OF DD-ROBOCON 2026",
      },
      {
        tone: "pink",
        text: "We are pleased to share that Team Robocon LDCE recently represented India at the ABU Robocon International Competition 2026 in Hong Kong after emerging as National Champion at DD Robocon 2026. The international competition gave us a chance to put our engineering skills to the test, learn from teams around the world, and experience robotics from a different perspective. Representing India was a truly proud moment for all of us, and it made the months of hard work, teamwork, dedication, and perseverance all the more meaningful",
        attribution: "-COMMENT FROM TEAM LD COLLEGE OF ENGINEERING",
      },
      {
        tone: "lime",
        text: "As the Weight & Measurement Coordinator for DD Robocon 2026, I ensured all robots met strict technical compliances while seamlessly collaborating with participating teams, officials, and volunteers. A major highlight of the experience was the autonomy and trust given to coordinators under the empowering guidance of Prof. S. K. Saha and Prof. Sunil Jha. This freedom to make independent decisions fostered a strong sense of teamwork and responsibility, culminating in a grand, flawless event that deeply strengthened my skills in technical supervision, leadership, and event management",
        attribution: "-Comment from Mr. Jitendra Prasad , Dept. of Mech Engineering, IIT Delhi",
      },
    ],
  },

  results: {
    src: "/newsletter/results-bracket.webp",
    alt: "DD-ROBOCON 2026 result — the full knockout bracket from pre-quarter finals to the national winner, LD College of Engineering, Ahmedabad",
    width: 1152,
    height: 648,
  },

  desk: {
    heading: "From the Desk of Organizers",
    text: "We encourage creativity in robotics technology in our country through the participation of DD-Robocon by college students and select a team from India to represent the country. In 2026, we selected the winner (LD College of Engineering) from 12 teams (effectively, 77 who participated in stage 1) to represent India in Hong Kong. It has been always a great learning experience for engineering students to learn professional practices carried out in the industries while they design, make, assemble, and program robots for the competition. As a result, they become industry-ready. Hence, we appeal to all college administrations to encourage their students to take part in the future years of DD-Robocon. Jai Hind",
  },

  videos: [
    { label: "ABU-Robocon 2027 Game Theme:", url: "https://youtu.be/mByWoyuU7bo" },
    {
      label: "ABU-Robocon 2026 International Event Videos:",
      url: "https://www.youtube.com/watch?v=Ka1pMLSEVNo",
    },
    {
      label: "DD-Robocon 2026 National Event Video link:",
      url: "https://www.youtube.com/live/4qnlwdfnUiQ",
    },
  ],

  contacts: {
    website: "https://ddrobocon.iitd.ac.in/",
    email: "ddroboconiitd@gmail.com",
    emailNote: "(You can send your comments to this email address)",
    office: "Room No. 3B-31, Mechanical Engineering Department, IIT Delhi, Hauz Khas, New Delhi - 110016",
  },

  sponsors: {
    heading: "DD-Robocon 2026 Sponsors",
    logos: [
      { name: "MathWorks", src: "/newsletter/sponsor-mathworks.png", width: 768, height: 432 },
      { name: "Peer Robotics", src: "/newsletter/sponsor-peer-robotics.png", width: 150, height: 56 },
      { name: "Autodesk", src: "/newsletter/sponsor-autodesk.png", width: 155, height: 78 },
      { name: "IHFC", src: "/newsletter/sponsor-ihfc.png", width: 120, height: 120 },
      { name: "FSM", src: "/newsletter/sponsor-fsm.png", width: 129, height: 51 },
    ],
  },

  credit: "[This newsletter is designed and compiled by Ms. Sukriti Jha, Organising Committee@ DD-Robocon, IIT Delhi]",

  masthead: {
    art: {
      src: "/newsletter/masthead-robots.webp",
      alt: "The two DD-Robocon 2026 mascots — the pink martial-arts robot and the blue engineer robot — against a painted sky",
      width: 1190,
      height: 476,
    },
    logos: {
      left: [
        { name: "IIT Delhi", src: "/newsletter/logo-iitd-seal.png", width: 90, height: 90 },
        { name: "ABU Robocon 2026", src: "/newsletter/logo-robocon-2026.png", width: 203, height: 111 },
      ],
      right: [
        { name: "ABU Robocon 2026", src: "/newsletter/logo-robocon-2026.png", width: 203, height: 111 },
        { name: "Prasar Bharati", src: "/newsletter/logo-prasar-bharati.png", width: 86, height: 73 },
        { name: "STPI", src: "/newsletter/logo-stpi.png", width: 492, height: 272 },
      ],
    },
  },
} as const;
