import { stories, priority } from "./stories";
import { certifications, skillCategories } from "./learning";
export { certifications, skillCategories, skillEvidence } from "./learning";
export type Palette = { from: string; via: string; to: string; accent: string };
export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  /** Omit when the repository isn't public — the GitHub button is hidden instead of linking to a 404. */
  github?: string;
  live?: string;
  palette: Palette;
  motif: "shield" | "flow" | "tenants";
};

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export type Certification = { issuer: string; name: string; link?: string };
export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = {
  id: string;
  title: string;
  subtitle: string;
  skills: Skill[];
};

export type Episode = {
  id: string;
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const amethyst: Palette = {
  from: "#1a0b2f",
  via: "#613393",
  to: "#0a0714",
  accent: "#c6a0ff",
};
const amber: Palette = {
  from: "#150728",
  via: "#692d85",
  to: "#0c0715",
  accent: "#e6a6ff",
};
const ocean: Palette = {
  from: "#04121f",
  via: "#0f4c6e",
  to: "#05080d",
  accent: "#978dff",
};
const violet: Palette = {
  from: "#120822",
  via: "#3d1a6e",
  to: "#07060c",
  accent: "#b98bff",
};
const jade: Palette = {
  from: "#0b1026",
  via: "#253e8e",
  to: "#080614",
  accent: "#88baff",
};

export type TopPick = {
  id: string;
  label: string;
  title: string;
  detail: string;
  palette: Palette;
};
export type IntroSlide = {
  kicker: string;
  title: string;
  lines: string[];
  chips?: string[];
};
const base = import.meta.env.BASE_URL;
const github = "https://github.com/SavioMohan1";
export const profile = {
  fullName: "Savio Mohan",
  displayName: "Savio Mohan",
  firstName: "SAVIO MOHAN",
  seriesTag: "THE SERIES",
  originalLabel: "A Savio's Original",
  role: "Associate Software Engineer",
  tagline: ["Oracle SQL", "Data pipelines", "Applied AI"],
  intro:
    "I’m an Associate Software Engineer at Epsilon India, working on data pipelines and AI workflows. As a Founding Engineer, I built hiring tools at ReferKaro and a startup auction platform at OutbidIndie.",
  location: "Bengaluru",
  email: "saviomohan2002@gmail.com",
  links: { github },
  resumePdf:
    "https://drive.google.com/file/d/1je8nkGsRXz3m37mqVf2AXAjmOAC2-G-2/view?usp=drivesdk",
  portrait: {
    src: base + "assets/savio.webp",
    srcSet: base + "assets/savio.webp 413w",
    alt: "Portrait of Savio Mohan",
  },
  interests: ["Data engineering", "Automation", "Applied AI"],
};
export const education = [
  {
    school: "Christ University",
    place: "Bengaluru",
    degree: "B.Tech in Information Technology with Honors in AI/ML",
    period: "Jun 2021 – Jun 2025",
    score: "GPA 3.37 / 4",
  },
];
export const experience = [...priority, "intern", "cic", "invoices"].map(
  (id) => ({ ...stories[id], company: stories[id].title }),
);

export const projects: Project[] = [
  ["epsilon", "ETL delivery", "30+", "Workflows", "4", "Live workflow", "1"],
  ["referkaro", "Sign-in", "Google", "Database", "PostgreSQL", "Stage", "Beta"],
  ["outbidindie", "Currency", "INR", "Checkout", "UPI", "Clients", "2"],
  ["cic", "Backend", "Node.js", "Payments", "Razorpay", "Services", "Firebase"],
  [
    "translation",
    "Platform",
    "Android",
    "Languages",
    "ML Kit",
    "Mode",
    "Offline",
  ],
  ["redrob", "Execution", "Offline", "Input", "JSONL", "Output", "CSV"],
  ["invoices", "Invoices", "300", "Time", "~30 min", "Tool", "UiPath"],
].map(([id, ...facts], i) => {
  const item = stories[id];
  return {
    id,
    title: id === "invoices" ? "Invoice automation" : item.title,
    year: String(i + 1).padStart(2, "0"),
    genre: item.role,
    logline: item.summary,
    stack: item.tags,
    build: item.points,
    features: [item.role, item.period],
    metrics: [0, 2, 4].map((n) => ({ label: facts[n], value: facts[n + 1] })),
    github: item.repo,
    live: item.link,
    palette: [ocean, violet, amethyst, jade, amber][i % 5],
    motif: "flow",
  };
});
export const achievements: Achievement[] = [
  [
    "epsilon",
    "30+ ETL pipelines deployed",
    "Epsilon India",
    "Data engineering",
    "I deployed scheduled data pipelines and built four n8n workflows.",
  ],
  [
    "referkaro",
    "ReferKaro",
    "Founding Engineer",
    "Hiring",
    "I launched the beta with smart matching, task tracking and analytics.",
  ],
  [
    "outbidindie",
    "OutbidIndie",
    "Founding Engineer",
    "Startups",
    "I launched the auction platform with two clients in production.",
  ],
  [
    "prompt",
    "Google Prompt Wars",
    "Invited participant",
    "AI development",
    stories.prompt.summary,
  ],
  [
    "cic",
    "CIC website",
    "Founding Engineer",
    "Incubation",
    stories.cic.summary,
  ],
  ["iiic", "IIIC", "Student Head", "Leadership", stories.iiic.summary],
  ["csa", "CSA", "Volunteer", "Community", stories.csa.summary],
  [
    "invoices",
    "Invoice automation",
    "Cochin Shipyard",
    "Automation",
    stories.invoices.points[0],
  ],
].map(([id, title, org, laurel, detail]) => ({
  id,
  title,
  org,
  laurel,
  detail,
  link: ["iiic", "csa"].includes(id) ? stories[id].link : undefined,
}));
export const seasons: Season[] = [
  {
    title: "Engineering",
    period: "2024 – Present",
    synopsis: "My work at Epsilon India, ReferKaro and OutbidIndie.",
    ids: priority,
  },
  {
    title: "Internships",
    period: "2024 – 2025",
    synopsis: "Two placements in applied AI and automation.",
    ids: ["intern", "invoices"],
  },
  {
    title: "Campus & community",
    period: "2021 – 2025",
    synopsis: "Engineering, leadership and service at Christ University.",
    ids: ["education", "cic", "iiic", "csa"],
  },
  {
    title: "Selected builds",
    period: "Projects",
    synopsis: "From accessible translation to candidate discovery.",
    ids: ["translation", "prompt", "redrob"],
  },
].map((s, i) => ({
  ...s,
  number: i + 1,
  episodes: s.ids.map((id, k) => {
    const item = stories[id];
    return {
      id,
      code: "S0" + (i + 1) + " E0" + (k + 1),
      title: item.title,
      description: item.summary,
      tags: item.tags.slice(0, 3),
      runtime: item.period,
      palette: violet,
    };
  }),
}));
export const topPicks: TopPick[] = [
  ...priority,
  "intern",
  "cic",
  "prompt",
  "iiic",
  "csa",
  "redrob",
  "invoices",
].map((id) => {
  const item = stories[id];
  return {
    id,
    label: item.role,
    title: id === "invoices" ? "Invoice automation" : item.title,
    detail:
      id === "epsilon"
        ? "30+ ETL pipelines deployed, Oracle performance tuning and n8n workflows."
        : item.summary,
    palette: amethyst,
  };
});
export const introSlides: IntroSlide[] = [
  {
    kicker: "The series",
    title: "Savio Mohan",
    lines: [profile.role, "Epsilon India · Bengaluru"],
    chips: profile.tagline,
  },
  ...[...priority, "intern", "cic", "prompt", "redrob", "invoices"].map(
    (id) => {
      const item = stories[id];
      return {
        kicker: item.role,
        title: item.title,
        lines: [id === "epsilon" ? item.points[0] : item.summary],
        chips: item.tags.slice(0, 3),
      };
    },
  ),
  { kicker: "Next episode", title: "Let’s build", lines: [profile.email] },
];
export type ProfileId = "savio" | "recruiter" | "developer" | "creative";
export type SectionId =
  "about" | "journey" | "originals" | "picks" | "skills" | "moments" | "story";

export const viewerProfiles: {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
}[] = [
  {
    id: "savio",
    name: "Savio",
    blurb: "The full series, in order",
    color: "#8241df",
    order: [
      "about",
      "journey",
      "originals",
      "picks",
      "skills",
      "moments",
      "story",
    ],
  },
  {
    id: "recruiter",
    name: "Recruiter",
    blurb: "Resume, achievements & skills first",
    color: "#978dff",
    order: [
      "story",
      "moments",
      "skills",
      "originals",
      "about",
      "journey",
      "picks",
    ],
  },
  {
    id: "developer",
    name: "Developer",
    blurb: "Projects, stack & GitHub first",
    color: "#88baff",
    order: [
      "originals",
      "skills",
      "journey",
      "moments",
      "about",
      "picks",
      "story",
    ],
  },
  {
    id: "creative",
    name: "Creative",
    blurb: "The story arc & highlights first",
    color: "#e6a6ff",
    order: [
      "journey",
      "picks",
      "originals",
      "moments",
      "about",
      "skills",
      "story",
    ],
  },
];

export const sectionMeta: Record<
  SectionId,
  { nav: string; card: string; meta: string; palette: Palette }
> = {
  about: {
    nav: "About",
    card: "About Me",
    meta: "The Pilot • Education & experience",
    palette: violet,
  },
  journey: {
    nav: "Journey",
    card: "My Journey",
    meta: `${seasons.length} Seasons • ${seasons.reduce((n, s) => n + s.episodes.length, 0)} Episodes`,
    palette: amber,
  },
  originals: {
    nav: "Originals",
    card: "My Projects",
    meta: `${projects.length} Originals • Selected work`,
    palette: amethyst,
  },
  picks: {
    nav: "Top Picks",
    card: "Top Picks",
    meta: "Ten career highlights",
    palette: jade,
  },
  skills: {
    nav: "Skills",
    card: "My Skills",
    meta: `${skillCategories.length} Categories`,
    palette: ocean,
  },
  moments: {
    nav: "Moments",
    card: "My Achievements",
    meta: `${achievements.length} Moments • ${certifications.length} Credentials`,
    palette: amethyst,
  },
  story: {
    nav: "Resume",
    card: "The Full Story",
    meta: "Résumé • Google Drive",
    palette: violet,
  },
};
