import type { SkillCategory } from "./portfolio";
export const certifications = [
  [
    "Cisco Networking Academy",
    "PCAP: Programming Essentials in Python",
    "Statement of achievement for the course delivered with the OpenEDG Python Institute. Topics included data structures, algorithms, functions and control flow.",
  ],
  [
    "AWS",
    "Cloud Practitioner learner badge",
    "Cloud fundamentals, core services and their use in applications. I applied that foundation in the Medicare assistant and Epsilon workflows.",
  ],
  [
    "Z-Security",
    "Ethical Hacking from Intermediate to Advanced",
    "Coursework in ethical hacking and security assessment, alongside my networking and cybersecurity studies.",
  ],
  [
    "Cisco Networking Academy",
    "Cybersecurity Essentials",
    "Course completion covering security principles, threats, defensive controls and protecting information.",
  ],
  [
    "Cisco Networking Academy",
    "Introduction to Cybersecurity",
    "Course completion covering online threats, data protection and common network vulnerabilities.",
  ],
  [
    "Cisco",
    "Networking Essentials",
    "Networking fundamentals and the principles behind device connectivity and communication.",
  ],
  [
    "Coursera",
    "Cybersecurity Professional Course",
    "Two course certificates covering cybersecurity foundations and the use of security frameworks.",
  ],
].map(([issuer, name, detail]) => ({ issuer, name, detail }));

// Each entry pairs the résumé skill with its application or area of study.
const groups: [string, string, Record<string, string>][] = [
  [
    "Data engineering",
    "Oracle, analytics and ETL",
    {
      "Oracle SQL":
        "Execution plans, index selectivity and statistics at Epsilon India",
      SQL: "My secondary language for relational queries",
      SnapLogic: "Scheduled ETL jobs across development and UAT",
      ETL: "30+ pipelines deployed",
      "AWR & ASH": "Oracle wait events and blocking sessions",
      RMAN: "Restore tests and archived redo logs",
      MySQL: "Relational database development",
      PostgreSQL: "ReferKaro and OutbidIndie",
      Redshift: "Epsilon n8n workflows",
      DBMS: "Database management systems and query optimization",
      Supabase: "ReferKaro storage and authentication",
      SFTP: "File transfer in n8n workflows",
    },
  ],
  [
    "Programming",
    "Languages and scripting",
    {
      Python: "My primary language for automation and ranking",
      Java: "Android translator with ML Kit",
      C: "Systems programming fundamentals",
      "C++": "Data structures and algorithms",
      "C#": ".NET development",
      ".NET": "Application development",
      "Bash / Shell": "Linux scripting and automation",
      JavaScript: "OutbidIndie and the CIC website",
      TypeScript: "ReferKaro application development",
      HTML: "Christ Incubation Wing website",
      CSS: "Responsive page layouts",
      "Automation scripts": "Repetitive data processing tasks",
    },
  ],
  [
    "Applied AI",
    "Models, data and evaluation",
    {
      "Generative AI": "Medicare assistant and document processing",
      "Amazon Q": "Assistant development at Epsilon",
      Bedrock: "Generative AI workflows at Epsilon",
      "Amazon Lex": "Conversational AI projects",
      TensorFlow: "Machine learning models",
      "Scikit-learn": "Classification and model evaluation",
      Pandas: "Data preparation and analysis",
      NumPy: "Numerical computing",
      Transformers: "Language model workflows",
      Matplotlib: "Data visualization",
      "Model evaluation": "AUC, F1 scores and confusion matrices",
      "Prompt engineering": "Google Prompt Wars and assistant testing",
      "ML Kit": "Offline Android translation",
      XGBoost: "Vehicle insurance claim classification",
      SMOTE: "Class balancing for fraud analysis",
    },
  ],
  [
    "Automation & tools",
    "Productivity and AI development",
    {
      n8n: "Four workflows built at Epsilon",
      UiPath: "Ship purchase invoice analysis",
      "Power Automate": "Business workflow automation",
      Kiro: "Generative AI development at Epsilon",
      Claude: "AI-assisted web development",
      "Google Antigravity": "Web development and deployment",
      "Microsoft Teams": "Team collaboration and AI workflows",
      Excel: "Operational data workflows",
      Canva: "Visual communication",
      GitHub: "Version control and polling for ReferKaro",
    },
  ],
  [
    "Cloud & operations",
    "Infrastructure and observability",
    {
      AWS: "Cloud services used in Epsilon workflows",
      EC2: "Cloud compute",
      S3: "Object storage for the Medicare assistant",
      CloudFront: "Content distribution",
      Lambda: "Workflow and assistant integrations",
      IAM: "Access management in workflow integrations",
      Docker: "Containerized applications",
      Kubernetes: "Container orchestration",
      Linux: "Operating systems and shell scripting",
      "Cloud monitoring": "Service health and operational telemetry",
      Datadog: "Monitoring for ReferKaro and OutbidIndie",
      Sentry: "Application monitoring for ReferKaro",
      Vercel: "OutbidIndie deployment",
    },
  ],
  [
    "Web & mobile",
    "Full-stack systems and integrations",
    {
      "Next.js": "ReferKaro web application",
      "Node.js": "Christ Incubation Wing backend",
      Firebase: "CIC website services",
      Razorpay: "CIC and ReferKaro payments",
      "Dodo Payments": "OutbidIndie card and UPI checkout",
      "REST APIs": "Product integrations and workflow automation",
      "Android Studio": "Accessible language translator",
      "Google OAuth": "ReferKaro sign-in",
      Flask: "Vehicle insurance claim prediction interface",
    },
  ],
  [
    "Core systems",
    "Computer science and security",
    {
      "Computer networks": "Cisco networking coursework",
      Wireshark: "Network traffic analysis",
      "Operating systems": "Linux and systems fundamentals",
      "Data structures": "Keeping top candidate records in memory",
      Algorithms: "Candidate ranking and scoring",
      Cybersecurity: "Cisco and Coursera coursework",
      "Ethical hacking": "Z-Security coursework",
      Scrum: "CIC website development cycles",
    },
  ],
];
export const skillCategories: SkillCategory[] = groups.map(
  ([title, subtitle, items], i) => ({
    title,
    subtitle,
    id: "skills-" + i,
    skills: Object.keys(items).map((name) => ({
      name,
      mono:
        name.split(/\s+/).length > 1
          ? name
              .split(/\s+/)
              .map((w) => w[0])
              .slice(0, 3)
              .join("")
          : name.slice(0, 2),
      note:
        name === "Python"
          ? "Primary"
          : name === "SQL"
            ? "Secondary"
            : undefined,
    })),
  }),
);
export const skillEvidence: Record<string, string[]> = Object.fromEntries(
  groups.flatMap(([, , items]) =>
    Object.entries(items).map(([key, value]) => [key, [value]]),
  ),
);
