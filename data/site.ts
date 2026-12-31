// Content for the redesigned site. Every fact here already lives in the repo
// (portfolio.ts, ProjectData.ts, case-studies/*.json, Academic.tsx,
// Experience.tsx, serviceData.ts) or in the two side projects' own READMEs.

import { PROJECT_DATA, type Project } from "./ProjectData";
import homeworth from "@/case-studies/01-house-price-prediction-system.json";
import caresight from "@/case-studies/02-fall-detection.json";
import libraryhub from "@/case-studies/03-libraryhub.json";

export const PROFILE = {
  name: "Avadhut Giri",
  short: "Avadhut",
  email: "avadhutgiri143@gmail.com",
  place: "Udgir, Maharashtra, India",
  college: "Shivaji Mahavidyalaya, Udgir",
  handle: "@techie.addy",
  timezone: "Asia/Kolkata",
};

export const SOCIALS = [
  { label: "GitHub", handle: "avadhutgiri12", url: "https://github.com/avadhutgiri12" },
  { label: "LinkedIn", handle: "avadhutgiri12", url: "https://www.linkedin.com/in/avadhutgiri12" },
  { label: "Instagram", handle: "@techie.addy", url: "https://www.instagram.com/techie.addy/" },
  { label: "X", handle: "@techieaddyy", url: "https://x.com/techieaddyy" },
  { label: "YouTube", handle: "@techieaddyy", url: "https://www.youtube.com/@techieaddyy" },
];

export const NAV = [
  { label: "Work", href: "/work" },
  { label: "Services", href: "/services" },
  { label: "Hire", href: "/hire" },
  { label: "Notes", href: "/notes" },
  { label: "Academics", href: "/academics" },
  { label: "Contact", href: "/contact" },
];

export const HERO = {
  greeting: "I'M",
  monogram: "A",
  name: PROFILE.short,
  role: "DEVELOPER",
  roleAccentFrom: 7, // last two letters ("ER") highlighted in accent
  lead: "ML engineer and full-stack developer building web apps and models that ship.",
  meta: "CS · ML · Full-Stack",
  cta: { label: "Latest Project", href: "#work" },
};

export const ABOUT = {
  statement:
    "I'm Avadhut, a computer science student who builds web apps and machine learning projects and takes them all the way to a live link. I care about how they look, how fast they run, and whether people can actually use them.",
  facts: [
    { title: "Computer science", detail: "Student at Shivaji Mahavidyalaya, Udgir. Graduating 2027." },
    { title: "1st prize, TechNova 2026", detail: "First place at the TechNova 2026 college event." },
    { title: "Data Science, IIT Guwahati", detail: "Completed the Data Science and Machine Learning course." },
    { title: "2nd place, B Zone chess", detail: "Inter-Collegiate Chess Tournament. Chess taught me patience and strategy." },
    { title: "Tech Head, TEDx", detail: "TEDx Assam University, Silchar (2025). Built the event's booking site." },
    { title: "@techie.addy", detail: "I share free AI tools and builder notes on Instagram." },
  ],
};

export type Step = { key: string; node: string; sub: string; title: string; body: string };
export type Fix = { title: string; body: string };

export interface CaseStudy extends Project {
  slug: string;
  video?: string;
  metrics: { label: string; value: string }[];
  steps: Step[];
  explainerTitle: string;
  explainerLead: string;
  fixesTitle?: string;
  fixesLead?: string;
  fixes?: Fix[];
}

export function slugify(title: string) {
  return title.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

const STEPS: Record<string, Step[]> = {
  "02": [
    {
      key: "capture",
      node: "Webcam or upload",
      sub: "Next.js on Vercel",
      title: "Capture",
      body: "The browser streams webcam frames live, or uploads a recorded video in 1 MB chunks for batch analysis with progress tracking.",
    },
    {
      key: "socket",
      node: "WebSocket",
      sub: "wss:// /ws/detect",
      title: "Stream",
      body: "Live frames travel over a secure WebSocket; uploads go over HTTPS. The dashboard and the API are deployed separately.",
    },
    {
      key: "api",
      node: "FastAPI on Render",
      sub: "512 MB free tier",
      title: "Serve",
      body: "A FastAPI service on Render's free tier receives each frame and queues it for the model, one inference at a time.",
    },
    {
      key: "model",
      node: "YOLOv8n-pose",
      sub: "CPU-only PyTorch",
      title: "Detect people",
      body: "YOLOv8n-pose locates every person in the frame. Uploads are resized to 640px and every 3rd frame is analysed to keep CPU inference fast.",
    },
    {
      key: "rule",
      node: "Fall rule",
      sub: "conf > 0.6 · w > h",
      title: "Classify the fall",
      body: "A person is flagged as fallen when detection confidence passes 0.6 and their bounding box turns wider than it is tall. Fallen people are boxed in red on the feed.",
    },
    {
      key: "alert",
      node: "Gmail SMTP alert",
      sub: "1 per minute",
      title: "Alert",
      body: "The backend emails the caregiver over Gmail SMTP with the confidence score and source, limited to one alert per minute per session so nobody gets spammed.",
    },
  ],
  "01": [
    {
      key: "data",
      node: "California Housing",
      sub: "20,640 records",
      title: "Load the data",
      body: "The pipeline starts from the California Housing dataset: 20,640 districts with income, rooms, population and location.",
    },
    {
      key: "prep",
      node: "Preprocessing",
      sub: "Pandas + NumPy",
      title: "Clean and engineer",
      body: "Cleans housing data, handles missing values, engineers useful features, and prepares numerical and categorical inputs for machine learning.",
    },
    {
      key: "train",
      node: "Model training",
      sub: "Scikit-learn",
      title: "Train and compare",
      body: "Trains and compares Linear Regression, Decision Tree and Random Forest to estimate house values.",
    },
    {
      key: "eval",
      node: "Evaluation",
      sub: "RMSE + cross-validation",
      title: "Evaluate",
      body: "Each model is scored with RMSE and cross-validation, so the choice rests on how it does on data it has not seen.",
    },
    {
      key: "serve",
      node: "Streamlit app",
      sub: "Joblib model",
      title: "Predict",
      body: "The trained pipeline is saved with Joblib and served in a Streamlit app that turns housing features into an estimated value.",
    },
  ],
  "03": [
    {
      key: "login",
      node: "Admin sign-in",
      sub: "Demo credentials",
      title: "Sign in",
      body: "An admin logs in with the demo credentials shown on the login page. The session is kept in localStorage.",
    },
    {
      key: "books",
      node: "Catalogue",
      sub: "Add · edit · view · delete",
      title: "Manage books",
      body: "The dashboard shows the total book count and the list of books. Each book has a title, author, category, copies, year and cover, with a confirmation before delete.",
    },
    {
      key: "find",
      node: "Search + filter",
      sub: "Title, author, stock",
      title: "Find books",
      body: "Search by title or author, and filter by category and by availability (in stock or out of stock).",
    },
    {
      key: "import",
      node: "Bulk import",
      sub: "SheetJS · Excel + CSV",
      title: "Import a spreadsheet",
      body: "Columns are detected with fuzzy header matching and content checks, even on sheets with no header row. The detected mapping is shown before anything is imported.",
    },
    {
      key: "store",
      node: "localStorage",
      sub: "No backend",
      title: "Store",
      body: "Everything lives in the browser's localStorage, seeded with sample books, so the demo runs anywhere with no server to set up.",
    },
  ],
};

const EXTRA: Record<string, Partial<CaseStudy>> = {
  "02": {
    explainerTitle: "From a webcam frame to an email",
    explainerLead: "Six hops, one frame at a time. Scroll to follow a frame through the system.",
    fixesTitle: "Fitting YOLOv8 into 512 MB",
    fixesLead: "The ML backend runs on Render's free tier. These are the changes that keep it alive there.",
    fixes: [
      { title: "CPU-only PyTorch", body: "Installs the CPU wheel instead of the CUDA build, which would not fit in 512 MB of RAM." },
      { title: "Serialized inference", body: "Single-thread inference, one frame at a time, so concurrent requests never double the memory." },
      { title: "Streamed uploads", body: "Videos arrive in 1 MB chunks and are written to disk as they come, never held whole in memory." },
      { title: "Frame skipping", body: "Uploaded videos analyse every 3rd frame, which keeps batch jobs fast on a CPU." },
      { title: "640px cap", body: "Frames are resized to 640px before inference, the size YOLOv8 expects anyway." },
      { title: "File cleanup", body: "Finished jobs and their files are cleaned up automatically, so the disk never fills." },
    ],
  },
  "01": {
    explainerTitle: "From raw data to a price",
    explainerLead: "An end-to-end regression pipeline. Scroll through each stage.",
    fixesTitle: "Three models, one choice",
    fixesLead: "The project compares regression models instead of trusting the first one.",
    fixes: [
      { title: "Linear Regression", body: "The baseline: fast and readable, a reference point for the other models." },
      { title: "Decision Tree", body: "Captures non-linear splits in the housing features." },
      { title: "Random Forest", body: "An ensemble of trees, compared on the same RMSE and cross-validation folds." },
    ],
  },
  "03": {
    explainerTitle: "A catalogue with no server",
    explainerLead: "The whole admin flow runs in the browser. Scroll through it.",
    fixesTitle: "Reading messy spreadsheets",
    fixesLead: "The importer is the hard part. It works out which column is which before importing anything.",
    fixes: [
      { title: "Fuzzy headers", body: "Header names are matched loosely, so 'Book Name' and 'Title' land in the same field." },
      { title: "Content checks", body: "Columns are also identified by what is in them, which works on sheets with no header row." },
      { title: "Ignored columns", body: "Sr No, ISBN, price and publisher columns are skipped, and the mapping is shown before import." },
    ],
  },
};

const JSON_BY_ID: Record<string, { videoUrl?: string; extra: { metrics: { label: string; value: string }[] } }> = {
  "01": homeworth,
  "02": caresight,
  "03": libraryhub,
};

export const CASE_STUDIES: CaseStudy[] = PROJECT_DATA.map((p) => {
  const json = JSON_BY_ID[p.id];
  // LibraryHub is live now, so its stale "Not deployed" metric is dropped.
  const metrics = (json?.extra.metrics ?? []).filter((m) => !/not deployed/i.test(m.value));
  return {
    ...p,
    slug: slugify(p.title),
    video: json?.videoUrl,
    metrics,
    steps: STEPS[p.id] ?? [],
    explainerTitle: "How it works",
    explainerLead: "",
    ...EXTRA[p.id],
  } as CaseStudy;
});

// Home order: the flagship first.
export const FEATURED = ["02", "01", "03"].map((id) => CASE_STUDIES.find((c) => c.id === id)!);

export const ALSO_SHIPPED: {
  title: string;
  kind: string;
  body: string;
  image: string;
  art?: "clips" | "studio";
  live: string;
  liveLabel?: string;
  repo: string;
  tags: string[];
}[] = [
  {
    title: "Lazy",
    kind: "Windows desktop assistant",
    body: "Control Windows apps, real Chrome or Edge, and multi-step tasks by voice or text. Local Whisper speech-to-text, C# UI Automation, and it builds .docx and .pptx files for you. Free and open source.",
    image: "/images/lazy.webp",
    live: "https://avadhutgiri12.github.io/Lazy/",
    repo: "https://github.com/avadhutgiri12/Lazy",
    tags: ["Electron", "C# UI Automation", "Whisper", "Windows"],
  },
  {
    title: "Addy Studio",
    kind: "Camera & teleprompter studio",
    body: "A creator studio for web and Android that records 16:9 and 9:16 video at 1080p 30fps, with a floating teleprompter that never shows in the export, live colour filters and a clip bin for takes.",
    image: "",
    art: "studio",
    live: "",
    repo: "https://github.com/avadhutgiri12/addy-studio",
    tags: ["React", "Vite", "Canvas 2D", "Capacitor"],
  },
  {
    title: "HireCraft",
    kind: "ATS resume builder",
    body: "A free resume builder that checks your resume against applicant tracking systems. Next.js and TypeScript; your data stays in the browser.",
    image: "/images/hirecraft.webp",
    live: "https://hirecraftt.vercel.app",
    repo: "https://github.com/avadhutgiri12/hirecraft",
    tags: ["Next.js 16", "TypeScript", "localStorage"],
  },
  {
    title: "Addy Clips",
    kind: "AI gameplay clipper",
    body: "A local-first tool that finds the best moments in gameplay footage and cuts them into clips. Open source under MIT.",
    image: "",
    art: "clips",
    live: "",
    repo: "https://github.com/avadhutgiri12/Addy_clips",
    tags: ["FastAPI", "FFmpeg", "Gemini", "Docker"],
  },
];

export { SERVICES_DATA as SERVICES, SERVICE_HERO_DATA, SERVICE_SECTION_DATA } from "./serviceData";
export { FRONTEND_SKILLS, BACKEND_SKILLS, TOOLING_SKILLS } from "./skills";

export const EXPERIENCE = [
  {
    period: "2025",
    type: "Event tech",
    title: "Tech Head",
    org: "TEDx Assam University, Silchar",
    body: "Technical head for the event. Built a website to book and manage the event in real time, and handled the technical issues on the day.",
    tags: ["Web", "Event ops"],
  },
  {
    period: "2025",
    type: "Academic project",
    title: "StoreWay",
    org: "College project",
    body: "Designed a digital solution aimed at helping small retailers compete with modern e-commerce platforms.",
    tags: ["React", "Next.js", "Firebase", "UI/UX"],
  },
  {
    period: "2025 — now",
    type: "Projects",
    title: "Shipped products",
    org: "CareSight AI · HomeWorth · LibraryHub · HireCraft",
    body: "Real-time fall detection, a house-price model, a library management system and an ATS resume builder, each with a live link.",
    tags: ["Python", "YOLOv8", "Next.js", "Scikit-learn"],
  },
];

export const EDUCATION = [
  {
    period: "2023 — 2027",
    degree: "Bachelor's degree in Computer Science",
    institution: "Chhatrapati Shivajiraje Mahavidyalaya, Udgir",
    location: "Udgir, Latur, India",
    body: "Pursuing Computer Science with a strong interest in machine learning, artificial intelligence, software development and modern web technologies.",
    focus: ["Machine learning", "Artificial intelligence", "Data science", "Web development", "Python", "Software engineering"],
    projects: ["StoreWay", "House Price Prediction", "Weather Forecasting"],
  },
  {
    period: "2021 — 2023",
    degree: "Higher secondary education",
    institution: "Chhatrapati Shivajiraje Mahavidyalaya Junior College, Udgir",
    location: "India",
    body: "Higher secondary education focused on science, mathematics and computer science, building a strong foundation in analytical thinking.",
    focus: ["Mathematics", "Physics", "Chemistry", "Computer science"],
    projects: [],
  },
  {
    period: "2020 — 2021",
    degree: "Secondary school education",
    institution: "Vidyavardhini High School, Udgir",
    location: "Udgir, Latur, India",
    body: "Secondary school, where an early interest in computers, mathematics and problem solving started.",
    focus: ["Mathematics", "Science", "Logical reasoning", "Technology"],
    projects: [],
  },
];

export const AWARDS = [
  { big: "1st", title: "Prize at TechNova 2026", where: "College event" },
  { big: "IIT", title: "Data Science course, IIT Guwahati", where: "Completed" },
  { big: "2nd", title: "B Zone Inter-Collegiate Chess Tournament", where: "Second place" },
];
