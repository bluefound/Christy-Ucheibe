// ============================================================================
// Christy Ucheibe — Player Data
// All stats and facts sourced from official records. Items marked [CONFIRM]
// or [PLACEHOLDER] must be verified with Christy before the site goes live.
// ============================================================================

export interface TimelineEntry {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
  quote?: string;
  image?: string;
}

export interface CareerClub {
  club: string;
  country: string;
  league: string;
  period: string;
  shirtNumber: number;
  appearances: number | string;
  goals: number | string;
  image: string;
  confirmNote?: string;
}

export interface Honour {
  title: string;
  detail: string;
  emoji: string;
  featured?: boolean;
  confirmNote?: string;
}

export interface Tournament {
  year: string;
  name: string;
  result: string;
  champion?: boolean;
}

// ── Hero Stats ──────────────────────────────────────────────────────────────
export const heroStats = [
  { value: "15", label: "Major Benfica Trophies" },
  { value: "179", label: "Benfica Appearances" },
  { value: "11", label: "Benfica Goals" },
  { value: "2×", label: "UEFA UWCL Player of the Match" },
  { value: "1", label: "Africa Cup of Nations Title" },
];

// ── Navigation ──────────────────────────────────────────────────────────────
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "My Journey", href: "#journey" },
  { label: "The Player", href: "#player" },
  { label: "Career", href: "#career" },
  { label: "Honours", href: "#honours" },
  { label: "Super Falcons", href: "#superfalcons" },
  { label: "Media", href: "#media" },
  { label: "Beyond Football", href: "#beyond" },
  { label: "Legacy", href: "#legacy" },
  { label: "Contact", href: "#contact" },
];

// ── Timeline / My Journey ───────────────────────────────────────────────────
export const timeline: TimelineEntry[] = [
  {
    year: "2000",
    title: "Born in Kano",
    description:
      "Born 25 December in Kano, Nigeria — a city steeped in football culture, where a future international star began her story.",
  },
  {
    year: "2016–2018",
    title: "Nigeria U-17",
    description:
      "Called up to the Nigeria U-17 national team, earning 2 caps and getting her first taste of representing the Super Falcons at youth level.",
  },
  {
    year: "2018–2019",
    title: "Nasarawa Amazons",
    description:
      "Joined Nasarawa Amazons in the Nigeria Women Premier League. Runner-up in NWPL 2018.",
    quote:
      '"My time with Amazons was a fantastic and amazing moment. It was a great privilege to play amongst great players. It really shaped the beginning of my career."',
    image: "/images/nigeria-green-shooting.jpeg",
  },
  {
    year: "2018",
    title: "FIFA U-20 Women's World Cup",
    description:
      'Before Benfica. Before the Super Falcons. There was France 2018. Three starts, Nigeria reached the quarter-finals. Nigerian football analysis described her as the tournament\'s "Unsung Heroine" for her ball-winning and defensive work.',
    highlight: true,
    image: "/images/nigeria-green-dribble.jpeg",
  },
  {
    year: "2019",
    title: "Assi IF, Sweden",
    description:
      "Moved to Europe for the first time, joining Assi IF in the Swedish Elitettan. Shirt No. 17. Won the Norrbotten Cup — her first trophy abroad.",
  },
  {
    year: "2020",
    title: "Signs for SL Benfica",
    description:
      "On 14 February 2020, aged just 19, she signed for SL Benfica in the Portuguese top flight. Shirt No. 16. The Benfica chapter begins.",
    highlight: true,
    image: "/images/benfica-headshot.jpeg",
  },
  {
    year: "2022",
    title: "Senior Nigeria Debut",
    description:
      "Earned her first senior cap for the Super Falcons. Played in WAFCON 2022, helping Nigeria reach the semi-finals.",
    image: "/images/nigeria-black-duel.jpeg",
  },
  {
    year: "2023",
    title: "FIFA Women's World Cup",
    description:
      "Played all 4 matches as Nigeria progressed to the Round of 16 in Australia/New Zealand. A coming-of-age tournament on the world stage.",
    highlight: true,
    image: "/images/nigeria-green-shooting.jpeg",
  },
  {
    year: "Dec 2023",
    title: "UEFA UWCL Player of the Match",
    description:
      "Named Player of the Match in the UEFA Women's Champions League clash against Eintracht Frankfurt — a statement performance on Europe's biggest stage.",
    image: "/images/benfica-vs-barca.jpeg",
  },
  {
    year: "2024",
    title: "Paris Olympic Games",
    description:
      "Represented Nigeria at the 2024 Olympic Games in Paris. Group stage matches against Brazil, Spain, and Japan.",
    image: "/images/nigeria-green-dribble.jpeg",
  },
  {
    year: "2025",
    title: "WAFCON Champion 🏆",
    description:
      "Won the CAF Women's Africa Cup of Nations with Nigeria. Final: 3-2 victory over Morocco. Wore No. 10. Played 5 of 6 matches, over 220 minutes of action.",
    highlight: true,
    image: "/images/hero-portrait.jpeg",
  },
  {
    year: "Nov 2025",
    title: "UWCL Player of the Match (Again)",
    description:
      "Second UEFA Women's Champions League Player of the Match award, this time against FC Twente.",
    image: "/images/benfica-ucl-action.jpeg",
  },
  {
    year: "June 2026",
    title: "Benfica Chapter Closes",
    description:
      "Completed her Benfica journey: 179 appearances, 11 goals, 6 league titles, and a legacy that will endure at the Estádio da Luz.",
    highlight: true,
    image: "/images/benfica-dribble.jpeg",
  },
  {
    year: "Present",
    title: "Next Chapter",
    description:
      "[PLACEHOLDER — confirm next club/plans with Christy before launch]",
  },
];

// ── The Player ──────────────────────────────────────────────────────────────
export const playerProfile = {
  position: "Defensive Midfielder / Centre-back",
  preferredFoot: "Right",
  height: "1.73m",
  shirtNumber: 10,
  strengths: [
    "Defensive awareness",
    "Ball recovery",
    "Physicality",
    "Versatility (midfield & defence)",
    "Passing",
    "Reading of the game",
    "Defensive solidity",
  ],
  styleNote:
    'A 2018 Nigerian football analysis highlighted her ball-winning and ability to protect the back four; Benfica later described her as a player used in both defence and midfield — a rare tactical duality.',
};

// ── Career (Club-by-club) ───────────────────────────────────────────────────
export const careerClubs: CareerClub[] = [
  {
    club: "Nasarawa Amazons",
    country: "Nigeria",
    league: "Nigeria Women Premier League",
    period: "2018–2019",
    shirtNumber: 0,
    appearances: "—",
    goals: "—",
    image: "/images/nigeria-green-shooting.jpeg",
  },
  {
    club: "Assi IF",
    country: "Sweden",
    league: "Elitettan",
    period: "2019–2020",
    shirtNumber: 17,
    appearances: "25",
    goals: "2",
    image: "/images/nigeria-green-dribble.jpeg",
    confirmNote:
      "[CONFIRM exact appearance/goal totals with Christy — sources vary slightly]",
  },
  {
    club: "SL Benfica",
    country: "Portugal",
    league: "Liga BPI / Campeonato Nacional Feminino",
    period: "Feb 2020 – June 2026",
    shirtNumber: 16,
    appearances: 179,
    goals: 11,
    image: "/images/benfica-dribble.jpeg",
  },
];

export const championsLeagueSeasons = [
  { season: "2021/22", appearances: "—", starts: "—" },
  { season: "2022/23", appearances: "—", starts: "—" },
  { season: "2023/24", appearances: "—", starts: "—" },
  {
    season: "2025/26",
    appearances: "5",
    starts: "4",
  },
];

// ── Honours ─────────────────────────────────────────────────────────────────
export const honours: Honour[] = [
  {
    title: "CAF Women's Africa Cup of Nations",
    detail: "Champion, 2025",
    emoji: "🏆",
    featured: true,
  },
  {
    title: "Portuguese Women's League",
    detail: "6× Champion",
    emoji: "🇵🇹",
  },
  {
    title: "Taça de Portugal",
    detail: "2× Winner",
    emoji: "🏆",
  },
  {
    title: "Taça da Liga (League Cup)",
    detail: "5× Winner",
    emoji: "🏆",
  },
  {
    title: "Portuguese Super Cup",
    detail: "2× Winner",
    emoji: "🏆",
  },
  {
    title: "Norrbotten Cup",
    detail: "2019 (Assi IF)",
    emoji: "🏆",
  },
];

export const individualAwards = [
  "2× UEFA Women's Champions League Player of the Match (Dec 2023 vs Eintracht Frankfurt; Nov 2025 vs FC Twente)",
];

export const nationalHonour = {
  title: "Officer of the Order of the Niger (OON)",
  description:
    "Awarded to the 2025 WAFCON-winning Super Falcons squad",
  confirmNote:
    "[PLACEHOLDER — confirm exact official wording with Christy before publishing]",
};

// ── Super Falcons ───────────────────────────────────────────────────────────
export const superFalcons = {
  seniorCaps:
    "[CONFIRM CURRENT NUMBER WITH CHRISTY/NFF — do not publish an estimated figure]",
  shirtNote:
    "No. 10 at 2025 WAFCON — tournament-specific, not a permanent number",
};

export const tournaments: Tournament[] = [
  {
    year: "2016",
    name: "FIFA U-17 Women's World Cup",
    result: "Group Stage",
  },
  {
    year: "2018",
    name: "FIFA U-20 Women's World Cup",
    result: "Quarter-final",
  },
  {
    year: "2022",
    name: "WAFCON",
    result: "Semi-final",
  },
  {
    year: "2023",
    name: "FIFA Women's World Cup",
    result: "Round of 16",
  },
  {
    year: "2024",
    name: "Olympic Games (Paris)",
    result: "Group Stage",
  },
  {
    year: "2025",
    name: "WAFCON",
    result: "Champion 🏆",
    champion: true,
  },
];

// ── Images Map (for Media gallery) ──────────────────────────────────────────
export const mediaImages = {
  benfica: [
    {
      src: "/images/benfica-vs-barca.jpeg",
      alt: "Christy Ucheibe in action for Benfica vs Barcelona in the UEFA Women's Champions League",
      caption: "UEFA Champions League — Benfica vs Barcelona",
    },
    {
      src: "/images/benfica-dribble.jpeg",
      alt: "Christy Ucheibe dribbling for SL Benfica",
      caption: "Liga BPI — Benfica",
    },
    {
      src: "/images/benfica-kick.jpeg",
      alt: "Christy Ucheibe striking the ball for Benfica",
      caption: "Benfica — Match Action",
    },
    {
      src: "/images/benfica-ucl-action.jpeg",
      alt: "Christy Ucheibe in UEFA Champions League action for Benfica",
      caption: "UEFA Champions League — Benfica",
    },
    {
      src: "/images/benfica-headshot.jpeg",
      alt: "Christy Ucheibe official portrait in Benfica kit",
      caption: "Official Portrait — SL Benfica",
    },
  ],
  nigeria: [
    {
      src: "/images/hero-portrait.jpeg",
      alt: "Christy Ucheibe in Nigeria green home kit, #10, holding the ball",
      caption: "Nigeria — Official Portrait",
    },
    {
      src: "/images/nigeria-green-shooting.jpeg",
      alt: "Christy Ucheibe shooting in Nigeria green kit",
      caption: "Super Falcons — Match Action",
    },
    {
      src: "/images/nigeria-green-dribble.jpeg",
      alt: "Christy Ucheibe on the ball in Nigeria green kit",
      caption: "Super Falcons — On the Ball",
    },
    {
      src: "/images/nigeria-black-duel.jpeg",
      alt: "Christy Ucheibe in Nigeria black away kit, #10, in a duel",
      caption: "Super Falcons — Away Kit",
    },
  ],
};

// ── Social Links ────────────────────────────────────────────────────────────
export const socialLinks = {
  instagram: "https://instagram.com/u.christy4",
  instagramHandle: "@u.christy4",
};

// ── Confirm/Placeholder Checklist ───────────────────────────────────────────
export const verificationChecklist = [
  {
    item: "Senior cap count",
    status: "CONFIRM",
    note: "Must be verified with Christy/NFF — do not publish an estimated figure",
  },
  {
    item: "Assi IF appearances/goals",
    status: "CONFIRM",
    note: "Sources vary slightly — exact totals (approx 25 apps/2 goals) need confirmation",
  },
  {
    item: "OON honour wording",
    status: "PLACEHOLDER",
    note: "Exact official wording of Officer of the Order of the Niger needs confirmation",
  },
  {
    item: "Next chapter / Next club",
    status: "PLACEHOLDER",
    note: "Confirm next club/plans with Christy before launch",
  },
  {
    item: "Beyond Football content",
    status: "PLACEHOLDER",
    note: "All personal story, family, faith, community, and commercial content must come directly from Christy",
  },
];
