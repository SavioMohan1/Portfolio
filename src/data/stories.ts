export type Story = {
  id: string;
  title: string;
  role: string;
  period: string;
  summary: string;
  points: string[];
  tags: string[];
  art: import("../components/Cover").Art;
  link?: string;
  repo?: string;
};
export const stories: Record<string, Story> = {
  epsilon: {
    id: "epsilon",
    title: "Epsilon India",
    role: "Associate Software Engineer",
    period: "12 Aug 2025 – Present",
    summary:
      "I work with project and client teams on Oracle databases, scheduled data pipelines and AI workflows.",
    points: [
      "I deployed 30+ ETL pipelines and built scheduled SnapLogic jobs across development and user acceptance testing.",
      "I tune Oracle SQL using execution plans, index selectivity and optimizer statistics. I use AWR and ASH to investigate wait events, blocking sessions and tablespace usage.",
      "I tested RMAN restores and checked archived redo logs against recovery objectives.",
      "I built four n8n workflows connecting Lambda, IAM, Bedrock, Redshift and SFTP. One is in production.",
      "I also use Amazon Q and Kiro to build generative AI applications.",
    ],
    tags: ["Oracle SQL", "SnapLogic", "n8n", "AWS", "Amazon Q"],
    art: "servers",
  },
  referkaro: {
    id: "referkaro",
    title: "ReferKaro",
    role: "Founding Engineer",
    period: "Mar 2024 – Jan 2025 · Beta",
    summary:
      "I built a platform that matches candidates with referring employees and tracks each request through review.",
    points: [
      "I designed the application flow from Google sign-in and résumé upload to employee review and a recorded decision.",
      "I built referral matching, automated notifications and dashboards so teams could see where requests were waiting.",
      "I integrated task and calendar tracking, GitHub polling and Razorpay payments. I used Datadog and Sentry for monitoring.",
    ],
    tags: [
      "Next.js",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "Razorpay",
      "Datadog",
      "Sentry",
    ],
    art: "bridge",
    link: "https://referkaro-rose.vercel.app",
    repo: "https://github.com/SavioMohan1/ReferKaro",
  },
  outbidindie: {
    id: "outbidindie",
    title: "OutbidIndie",
    role: "Founding Engineer",
    period: "Aug 2026 · Production",
    summary:
      "I launched a bidding marketplace where Indian startups compete for visibility on a public leaderboard.",
    points: [
      "I built the INR bidding flow, automatic GST calculation and checkout by UPI or card through Dodo Payments.",
      "I added shareable SVG badges, deployed the site on Vercel and integrated Datadog monitoring.",
      "The platform went into production with two clients.",
    ],
    tags: [
      "JavaScript",
      "PostgreSQL",
      "Supabase",
      "Dodo Payments",
      "Vercel",
      "Datadog",
    ],
    art: "auction",
    link: "https://outbidindie.tech",
  },
  intern: {
    id: "intern",
    title: "Epsilon India",
    role: "Intern",
    period: "4 Feb – 4 Aug 2025",
    summary:
      "I joined Epsilon as an intern and returned as an Associate Software Engineer in August 2025.",
    points: [
      "In July 2025, I built a Medicare assistant using Amazon Q and generative AI at Epsilon.",
      "I tested how the assistant handled JSON input and refined its prompts. The project used Bedrock, Lambda and S3.",
    ],
    tags: ["Amazon Q", "Bedrock", "Lambda", "S3", "JSON"],
    art: "assistant",
  },
  cic: {
    id: "cic",
    title: "Christ Incubation Wing",
    role: "Founding Engineer",
    period: "Mar 2023 – Mar 2024",
    summary:
      "I developed and deployed the CIC website for the university’s incubation wing.",
    points: [
      "I built the website with HTML, CSS, JavaScript and Node.js, integrating Firebase and Razorpay.",
      "I worked with investors to translate feedback into changes during Scrum cycles.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Node.js", "Firebase", "Razorpay"],
    art: "cube",
  },
  education: {
    id: "education",
    title: "Christ University",
    role: "B.Tech in Information Technology",
    period: "Jun 2021 – Jun 2025 · Bengaluru",
    summary: "I graduated with Honors in AI/ML and a GPA of 3.37 out of 4.",
    points: [
      "My projects included an accessible Android translator and a machine learning study of vehicle insurance claims.",
      "I coordinated department events with ASCII and led the Industry Institute Interaction Cell.",
      "I completed higher secondary education at Nashik Cambridge School in May 2021.",
    ],
    tags: ["AI/ML", "Data structures", "Algorithms", "Operating systems"],
    art: "campus",
  },
  iiic: {
    id: "iiic",
    title: "IIIC",
    role: "Student Head",
    period: "Christ University · Kengeri Campus",
    summary: "I led 100+ students in the Industry Institute Interaction Cell.",
    points: [
      "I worked with companies to connect students and faculty with industry.",
      "Alongside IIIC, I coordinated computer science department events with the ASCII club.",
    ],
    tags: ["Student leadership", "Industry outreach"],
    art: "campus",
    link: "https://www.instagram.com/p/C1_oaisxe9W/?gwpx=MXJkZjA4eDgzYW95cA==",
  },
  csa: {
    id: "csa",
    title: "CSA",
    role: "Volunteer",
    period: "Centre for Social Action · 3 years",
    summary:
      "I volunteered with the Centre for Social Action for three years at university.",
    points: [
      "I took part in social welfare activities with the campus community. The Kengeri chapter shares its activities on Instagram.",
    ],
    tags: ["Community service", "Volunteering"],
    art: "star",
    link: "https://www.instagram.com/csakeng?fqnt=Y3ppcHZ2d251YTdm",
  },
  prompt: {
    id: "prompt",
    title: "Google Prompt Wars",
    role: "Invited participant",
    period: "Two-hour build",
    summary:
      "I built a working AI web application in two hours at an invitation-only Google event.",
    points: [
      "The challenge required a working web application within the event’s time limit. I used prompt engineering to move from an idea to an interactive build.",
    ],
    tags: ["Generative AI", "Prompt engineering"],
    art: "desk",
  },
  translation: {
    id: "translation",
    title: "Accessible translator",
    role: "Android development",
    period: "Mar 2024",
    summary:
      "I developed an Android translation app for students who need accessible ways to read and hear text.",
    points: [
      "I integrated Google ML Kit and downloadable models for offline translation.",
      "I added speech recognition, text-to-speech, TalkBack support and vibration feedback.",
    ],
    tags: ["Java", "Android Studio", "ML Kit"],
    art: "translator",
  },
  redrob: {
    id: "redrob",
    title: "Redrob",
    role: "Candidate discovery",
    period: "Python ranking challenge",
    summary:
      "I built an offline ranker that explains why each candidate matches a senior AI engineering role.",
    points: [
      "I turned the job description into signals for production search, retrieval, evaluation and relevant experience.",
      "The ranker streams JSONL records, keeps the strongest matches in memory and writes the shortlist to CSV.",
      "A separate audit file records each candidate’s score, features and reasoning.",
    ],
    tags: ["Python", "JSONL", "CSV"],
    repo: "https://github.com/SavioMohan1/redrob-intelligent-candidate-discovery",
    art: "ranker",
  },
  invoices: {
    id: "invoices",
    title: "Cochin Shipyard Ltd",
    role: "IT Intern",
    period: "Apr 2024 – Jun 2025",
    summary: "I built and deployed invoice automation for ship purchases.",
    points: [
      "The workflow read and analyzed 300 purchase invoices in around 30 minutes using UiPath and generative AI.",
      "I contributed to development meetings and worked with the team to resolve implementation questions.",
    ],
    tags: ["UiPath", "Generative AI", "Document processing"],
    art: "ship",
  },
};
export const priority = ["epsilon", "referkaro", "outbidindie"];
