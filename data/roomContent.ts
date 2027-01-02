import {
  AWARDS,
  CASE_STUDIES,
  EDUCATION,
  EXPERIENCE,
  PROFILE,
  SOCIALS,
  ALSO_SHIPPED,
} from "./site";
import { SERVICES_DATA } from "./serviceData";
import { PRICING_PLANS } from "./pricing";
import { NOTES } from "./notesData";

export type StationId =
  | "hero"
  | "monitor"
  | "wall"
  | "notice"
  | "bookshelf"
  | "letters"
  | "console";

export interface StationMeta {
  id: StationId;
  index: number;
  label: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  hint?: string;
}

export const STATIONS: StationMeta[] = [
  {
    id: "hero",
    index: 0,
    label: "Overview",
    eyebrow: "Welcome",
    title: "A Room Full Of Ideas",
    subtitle: "Scroll or click the rail to explore every corner of the studio.",
  },
  {
    id: "monitor",
    index: 1,
    label: "Projects",
    eyebrow: "Workstation",
    title: "Projects & Labs",
    subtitle: "Case studies, shipped tools, services & pricing inside the CRT.",
    hint: "Open monitor",
  },
  {
    id: "wall",
    index: 2,
    label: "Journey",
    eyebrow: "Experience",
    title: "My journey so far",
    subtitle: "Education, milestones and builds from 2020 to now, pinned to the wall.",
    hint: "Click to read",
  },
  {
    id: "notice",
    index: 3,
    label: "Notice board",
    eyebrow: "Beyond work",
    title: "The notice board",
    subtitle: "What I'm chasing, building, and sharing right now.",
    hint: "Click a note to read",
  },
  {
    id: "bookshelf",
    index: 4,
    label: "My story",
    eyebrow: "Bookshelf",
    title: "One book stands out",
    subtitle: "There's a story about me on this shelf — plus a working lamp.",
    hint: "Open my story",
  },
  {
    id: "letters",
    index: 5,
    label: "Highlights",
    eyebrow: "Desk notes",
    title: "Highlights & notes",
    subtitle: "Awards, milestones, and how we can build together.",
    hint: "Click to read",
  },
  {
    id: "console",
    index: 6,
    label: "Link Quest",
    eyebrow: "Say hi",
    title: "Find me online",
    subtitle: "Walk the little pixel village or jump straight to a link.",
    hint: "Play Link Quest",
  },
];

export const HERO_COPY = {
  eyebrow: "HELLO, I'M",
  name: PROFILE.name,
  role: "ML Engineer & Full-Stack Dev",
  tags: [
    { label: "AI & ML", color: "#ff7a59" },
  ],
  chipsLine1: [
    { text: "I " },
    { text: "build web apps", chip: true },
    { text: ", " },
    { text: "train ML models", chip: true },
    { text: ", and" },
  ],
  chipsLine2: [
    { text: "ship with " },
    { text: "code + AI", chip: true },
    { text: " to bring ideas to life." },
  ],
  scrollPrompt: "SCROLL TO EXPLORE",
};

export interface JourneyItem {
  year: string;
  badge?: string;
  tag: string;
  title: string;
  org: string;
  detail: string;
}

export const JOURNEY_TIMELINE: JourneyItem[] = [
  {
    year: "2020",
    tag: "FOUNDATION",
    title: "Secondary School",
    org: "Vidyavardhini High School, Udgir",
    detail: "Built an early interest in computers, mathematics, and logical problem solving.",
  },
  {
    year: "2021",
    tag: "SCIENCE + CS",
    title: "Higher Secondary",
    org: "Shivajiraje Mahavidyalaya Junior College",
    detail: "Focused on math, physics, chemistry, and computer science foundations.",
  },
  {
    year: "2023",
    tag: "B.SC. CS",
    title: "Computer Science",
    org: "Chhatrapati Shivajiraje Mahavidyalaya, Udgir",
    detail: "Started undergraduate degree (2023–2027), exploring ML, AI, and full-stack web.",
  },
  {
    year: "2025",
    tag: "ML + EVENT TECH",
    title: "IIT Guwahati & TEDx",
    org: "Data Science Course · TEDx Assam Univ",
    detail: "Completed Data Science & ML training from IIT Guwahati and served as Tech Head for TEDx.",
  },
  {
    year: "2026",
    badge: "NOW",
    tag: "SHIPPING",
    title: "Live Products & 1st Prize",
    org: "TechNova 2026 · CareSight · HomeWorth",
    detail: "Won 1st prize at TechNova 2026, shipped live ML/web products, and grew @techie.addy.",
  },
];

export const LIMITS_POSTER = {
  eyebrow: "REMINDER ON THE WALL",
  headline: "LIMITS.",
  subline: "EXCEED ALL",
  caption:
    "Every shipped project started as something I hadn't built before — YOLOv8 inside 512 MB RAM, messy spreadsheet parsing in the browser, and now a full 3D room in Three.js.",
  stats: [
    { label: "Live case studies", value: String(CASE_STUDIES.length) },
    { label: "Free guides", value: String(NOTES.length) },
    { label: "Graduation", value: "2027" },
  ],
};

export interface PhotoSlide {
  src: string;
  title: string;
  caption: string;
}

export const PHOTO_STRIP: PhotoSlide[] = [
  {
    src: "/about-img.webp",
    title: "The Builder",
    caption: `${PROFILE.name} — CS student, ML engineer & full-stack developer in ${PROFILE.place}.`,
  },
  {
    src: "/images/aboutIMG1.webp",
    title: "The Process",
    caption: "Turning messy ideas into deployed, fast, usable web apps and models.",
  },
  {
    src: "/images/aboutIMG2.jpg",
    title: "Beyond Code",
    caption: "Sharing free AI tools, guides, and builder notes as @techie.addy.",
  },
];

export interface StickyNote {
  id: string;
  kicker: string;
  title: string;
  body: string;
  bg: string;
  ink: string;
  rotate: number;
  actionLabel?: string;
  actionType?: "notes" | "services" | "console";
}

export const STICKY_NOTES: StickyNote[] = [
  {
    id: "mission",
    kicker: "ON A MISSION",
    title: "Ship Real ML + Web Apps",
    body: "Taking ideas all the way from notebook or sketch to a live link people can actually open, test, and use every day.",
    bg: "#f4b961",
    ink: "#3b2306",
    rotate: -2.2,
  },
  {
    id: "building",
    kicker: "BUILDING",
    title: "My Personal Brand & Tools",
    body: "Growing @techie.addy across Instagram, X, and YouTube — sharing free AI guides, practical developer workflows, and open-source tools.",
    bg: "#9be09f",
    ink: "#103816",
    rotate: 2.0,
    actionLabel: "Open Free Notes →",
    actionType: "notes",
  },
  {
    id: "free-notes",
    kicker: "FREE RESOURCES",
    title: `${NOTES.length} Guides & Cheatsheets`,
    body: "Downloadable PDFs on Data Science roadmaps, GitHub workflows, building with AI, Claude Code setups, and the techie.addy Chrome extension.",
    bg: "#f69ca0",
    ink: "#441016",
    rotate: -1.4,
    actionLabel: "Browse all PDFs →",
    actionType: "notes",
  },
  {
    id: "goals",
    kicker: "NEXT UP · 2027",
    title: "Internships & Freelance",
    body: "Graduating in Computer Science in 2027. Always excited to collaborate on full-stack apps, ML pipelines, and business websites.",
    bg: "#c7b2f8",
    ink: "#231247",
    rotate: 1.8,
    actionLabel: "See services & pricing →",
    actionType: "services",
  },
];

export interface BookChapter {
  number: string;
  title: string;
  dropCap: string;
  paragraphs: string[];
  icon: "spark" | "layers" | "cpu" | "trophy" | "compass";
}

export const STORY_CHAPTERS: BookChapter[] = [
  {
    number: "01",
    title: "Where It Started",
    dropCap: "I",
    icon: "spark",
    paragraphs: [
      "started with a simple curiosity about how software works — writing early code, tinkering with math, and enjoying the feeling of making something interactive appear on a screen.",
      "That curiosity grew into a Computer Science degree at Chhatrapati Shivajiraje Mahavidyalaya, Udgir (2023–2027), where I focused on software engineering, web development, and machine learning.",
      "Along the way, I completed the Data Science and Machine Learning course from IIT Guwahati and taught myself modern full-stack tooling by shipping real projects end to end.",
      "Turns out, the best way to learn any stack is to take an idea all the way to a live URL.",
    ],
  },
  {
    number: "02",
    title: "How I Work",
    dropCap: "M",
    icon: "layers",
    paragraphs: [
      "y approach is pragmatic: make it work cleanly, make it fast, and make sure a real person can actually use it without needing a manual.",
      "When I built LibraryHub, everything lived in the browser with smart fuzzy column matching for messy Excel and CSV sheets so anyone could try it instantly with zero backend setup.",
      "Whether it's a business website, an admin dashboard, or a real-time computer vision app, I care about both the engineering constraints underneath and the polish on top.",
    ],
  },
  {
    number: "03",
    title: "Building & ML",
    dropCap: "C",
    icon: "cpu",
    paragraphs: [
      "areSight AI pushed me hardest on real-world constraints — fitting a live YOLOv8n-pose fall detection pipeline into Render's 512 MB free tier using CPU-only PyTorch, streamed 1 MB upload chunks, frame skipping, and rate-limited Gmail alerts.",
      "HomeWorth taught me the full regression lifecycle on 20,640 California Housing districts: cleaning data, engineering features, comparing Linear Regression, Decision Trees, and Random Forests with cross-validation and RMSE, and shipping it in Streamlit.",
      "Pair that with Next.js 16, TypeScript, Tailwind CSS, FastAPI, WebSockets, and interactive Three.js — that intersection of ML and web engineering is where I feel most at home.",
    ],
  },
  {
    number: "04",
    title: "Outside Work",
    dropCap: "C",
    icon: "trophy",
    paragraphs: [
      "hess taught me how to stay patient, look a few moves ahead, and stay calm when a plan breaks mid-game — securing 2nd place in the B Zone Inter-Collegiate Chess Tournament is still one of my favorite milestones.",
      "In 2025, I led technical ops as Tech Head for TEDx Assam University, Silchar, building the real-time event booking site and keeping everything running smoothly on show day.",
      "And online as @techie.addy, I share practical AI tools, free roadmaps, and builder guides for students and creators who want to ship faster without fluff.",
    ],
  },
  {
    number: "05",
    title: "What's Next?",
    dropCap: "I",
    icon: "compass",
    paragraphs: [
      "won 1st prize at TechNova 2026 and I'm heading toward graduation in 2027 — focused on internships, meaningful freelance projects, and shipping sharper AI-powered web products.",
      "I want to keep bridging machine learning and creative front-end engineering: interfaces that feel alive, backed by reliable models and fast APIs.",
      "If you have a product, research idea, or business site you want built properly, step over to the desk console and say hi — let's build something worth opening.",
    ],
  },
];

export interface DeskLetter {
  id: string;
  label: string;
  quote: string;
  author: string;
  role: string;
  ctaLabel?: string;
  ctaType?: "services" | "console" | "notes";
}

export const DESK_LETTERS: DeskLetter[] = [
  {
    id: "technova",
    label: "NOTE 1 OF 5 · AWARD",
    quote:
      "First prize at TechNova 2026 — built, presented, and shipped under competition pressure with a focus on real-world usability.",
    author: "TechNova 2026",
    role: "1st Prize · College Tech Event",
  },
  {
    id: "iitg",
    label: "NOTE 2 OF 5 · TRAINING",
    quote:
      "Completed the Data Science and Machine Learning course from IIT Guwahati — turning Python, Pandas, Scikit-learn, and evaluation metrics into live deployments.",
    author: "IIT Guwahati",
    role: "Data Science & Machine Learning Course",
  },
  {
    id: "tedx",
    label: "NOTE 3 OF 5 · LEADERSHIP",
    quote:
      "Served as Tech Head for TEDx Assam University, Silchar (2025). Built the real-time event booking website and ran technical operations on event day.",
    author: "TEDx Assam University",
    role: "Tech Head · Silchar, 2025",
  },
  {
    id: "freelance",
    label: "NOTE 4 OF 5 · SERVICES",
    quote:
      "From landing pages starting at ₹4,999 to business websites and full custom management systems — I take projects from first sketch to live deployment.",
    author: "Available for Freelance",
    role: "Web Apps · ML Models · Dashboards · Promo Videos",
    ctaLabel: "Open Services & Pricing",
    ctaType: "services",
  },
  {
    id: "collab",
    label: "NOTE 5 OF 5 · LET'S BUILD",
    quote:
      "Graduating in Computer Science in 2027 and actively open to software/ML internships, collaborations, and freelance builds. Walk over to the handheld console to connect!",
    author: PROFILE.name,
    role: `${PROFILE.place} · ${PROFILE.email}`,
    ctaLabel: "Play Link Quest & Connect",
    ctaType: "console",
  },
];

export const ROOM_DATA = {
  profile: PROFILE,
  socials: SOCIALS,
  caseStudies: CASE_STUDIES,
  alsoShipped: ALSO_SHIPPED,
  services: SERVICES_DATA,
  pricing: PRICING_PLANS,
  notes: NOTES,
  education: EDUCATION,
  experience: EXPERIENCE,
  awards: AWARDS,
};

export interface QuestHouse {
  id: string;
  label: string;
  sublabel: string;
  url: string;
  color: string;
  roofColor: string;
  x: number; // grid col
  y: number; // grid row
  external?: boolean;
}

export const QUEST_HOUSES: QuestHouse[] = [
  {
    id: "github",
    label: "GitHub",
    sublabel: "avadhutgiri12",
    url: "https://github.com/avadhutgiri12",
    color: "#e6ecf5",
    roofColor: "#4858a8",
    x: 2,
    y: 2,
    external: true,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    sublabel: "in/avadhutgiri12",
    url: "https://www.linkedin.com/in/avadhutgiri12",
    color: "#dde9ff",
    roofColor: "#2563eb",
    x: 7,
    y: 2,
    external: true,
  },
  {
    id: "instagram",
    label: "Instagram",
    sublabel: "@techie.addy",
    url: "https://www.instagram.com/techie.addy/",
    color: "#ffe3f1",
    roofColor: "#d9468f",
    x: 2,
    y: 6,
    external: true,
  },
  {
    id: "x",
    label: "X",
    sublabel: "@techieaddyy",
    url: "https://x.com/techieaddyy",
    color: "#e5e7eb",
    roofColor: "#1f2937",
    x: 7,
    y: 6,
    external: true,
  },
  {
    id: "youtube",
    label: "YouTube",
    sublabel: "@techieaddyy",
    url: "https://www.youtube.com/@techieaddyy",
    color: "#fee2e2",
    roofColor: "#dc2626",
    x: 2,
    y: 10,
    external: true,
  },
  {
    id: "contact",
    label: "Email",
    sublabel: PROFILE.email,
    url: `mailto:${PROFILE.email}`,
    color: "#fef3c7",
    roofColor: "#16a34a",
    x: 7,
    y: 10,
    external: false,
  },
];
