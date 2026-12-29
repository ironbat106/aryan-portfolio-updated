export type Project = {
  id: string;
  index: string;
  name: string;
  type: string;
  year: string;
  summary: string;
  engineering: string[];
  stack: string[];
  links: { label: string; href: string }[];
  art: string;
  isPhoto?: boolean;
  isMobile?: boolean;
};

export type ResearchItem = {
  index: string;
  title: string;
  status: string;
  year: string;
  summary: string;
  methods: string[];
  role: string;
  image: string;
  links?: { label: string; href: string }[];
  highlights?: { label: string; value: string }[];
};

export type BookItem = {
  number: string;
  title: string;
  subtitle: string;
  theme: string;
  tone: string;
  cover: string;
  logline: string;
  synopsis: string[];
  closingLine: string;
};

export type MusicTrack = {
  id: string;
  title: string;
  artist: string;
  tag: string;
  youtubeId: string;
  file?: string;
  searchUrl: string;
};

export const profile = {
  name: "Aryan Ahad Ateeq",
  initials: "AAA",
  headline: "Software engineer building full-stack systems, explainable ML workflows, and agentic AI products.",
  location: "Dhaka, Bangladesh",
  email: "aryanahadateeq02@gmail.com",
  phone: "+880 1969480067",
  university: "American International University-Bangladesh",
  degree: "BSc in Computer Science and Engineering",
  major: "Software Engineering",
  graduation: "Fall 2026",
};

export const navItems = [
  { label: "Experience", href: "#experience" },
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Stack", href: "#stack" },
  { label: "Profile", href: "#profile" },
  { label: "Gaming", href: "#gaming" },
  { label: "Writing", href: "#writing" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ironbat106", short: "GH" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aryan-ahad-ateeq", short: "IN" },
  { label: "YouTube", href: "https://www.youtube.com/@ironbat106", short: "YT" },
  { label: "Gaming IG", href: "https://www.instagram.com/ironbat106", short: "GG" },
  { label: "Konect.gg", href: "https://konect.gg/ironbat106", short: "KG" },
  { label: "Instagram", href: "https://www.instagram.com/aryan_ironbat106", short: "IG" },
  { label: "Facebook", href: "https://www.facebook.com/aryan.ahad.7", short: "FB" },
];

export const internship = {
  company: "Mercantile Bank PLC.",
  branch: "Pragati Sarani Branch, Baridhara, Dhaka",
  section: "General Banking Section (Front Desk)",
  role: "Front-Desk General Banking Operations Intern",
  period: "15 October 2026 — 15 January 2027",
  schedule: "Sun–Thu · 10:00 AM – 5:00 PM (On-site)",
  supervisor: "Md. Rasel Ikbal — FVP & Manager Operation",
  placementRef: "Ref. HRD/Internship/3082",
  evaluationScore: "20 / 24 (CO1: 9/12 · CO2: 11/12)",
  location: "Dhaka, Bangladesh",
  status: "3-Month Industry Internship · Completed Report (Dec 24, 2026)",
  summary:
    "Placed at Mercantile Bank PLC.'s Pragati Sarani Branch (General Banking Section, front desk) under Md. Rasel Ikbal. Handled high-accuracy preparation, verification, registration, and next-day reconciliation workflows — translating software engineering habits like RBAC, audit traceability, and validation discipline into regulated commercial banking operations.",
  metrics: [
    { label: "Branch & Section", value: "Pragati Sarani · General Banking" },
    { label: "Industry Supervisor", value: "Md. Rasel Ikbal (FVP & Mgr Ops)" },
    { label: "Schedule", value: "Sun–Thu · 10 AM – 5 PM" },
    { label: "Supervisor Eval", value: "20 / 24 (CO1 9 · CO2 11)" },
  ],
  taskGroups: [
    {
      code: "A",
      title: "Account & Deposit Forms",
      detail:
        "Prepared savings, current, FDR, and DPS account forms; verified nominee details, signature specimens, and required attachments before forwarding to authorizing officers.",
    },
    {
      code: "B",
      title: "Payment Instruments & Transfers",
      detail:
        "Drafted cheques, deposit slips, pay orders, RTGS (real-time gross settlement), and BEFTN (Nikash-BEFTN batch network) forms with zero-mismatch precision.",
    },
    {
      code: "C",
      title: "Registers & Traceability",
      detail:
        "Logged incoming cheques, debit cards, and PINs in branch PC registers so every instrument and card had a complete arrival-to-handover audit trail.",
    },
    {
      code: "D",
      title: "Documents & Day-End Control",
      detail:
        "Scanned and routed documents to authorizing officers, balanced pay order & FDR records, verified previous-day vouchers (credits vs. debits), and assisted with cheque clearing.",
    },
  ],
  highlights: [
    "Connected CSE principles — separation of duties (maker–checker / RBAC), relational consistency, and multi-step payment confirmations — directly to real banking controls.",
    "Scored 3/3 (Excellent) from the industry supervisor on Focus on the Task, Taking Responsibility, Collaboration & Compromise, and Valuing Team Members.",
    "Identified manual repetition pain points and proposed digital form validation (e.g., auto-checking amount in words vs. figures) to reduce branch rework.",
    "Operated inside a nationwide network of 153 branches, 52 sub-branches, 199 ATMs, and 188 agent banking outlets (2025 corporate profile).",
  ],
  note: "CS/REPT/0114/00/0005 · Placement Ref. HRD/Internship/3082 (Oct 14, 2026) · Submitted Dec 24, 2026 to Department of Computer Science, AIUB. Zero customer data or internal documents disclosed.",
  portrait: "/aryan-portrait-2.jpg",
};

export const projects: Project[] = [
  {
    id: "bridge",
    index: "01",
    name: "Bridge",
    type: "AI-powered CRM & sales pipeline (Team project)",
    year: "2026",
    summary:
      "An AI-powered business CRM and sales pipeline platform built by Team Lobsters to unify WhatsApp, Facebook, phone, and walk-in leads with Bangla, Banglish, and English intelligence.",
    engineering: [
      "Built core frontend and API workflows with Next.js (App Router), TypeScript, Tailwind CSS, Zustand, TanStack Query, and Socket.IO.",
      "Backed by Python FastAPI, Pydantic, SQLAlchemy, Alembic migrations, and PostgreSQL 18 with JWT authentication and RBAC.",
      "Supported Chat-to-Lead extraction for Bangla/Banglish/English messages with BD phone (+880) and currency normalization.",
      "Implemented drag-and-drop Kanban deal pipelines, AI Daily Action Plan, quotation generator, lost deal analysis, and real-time alerts.",
    ],
    stack: ["Next.js", "TypeScript", "FastAPI", "Python", "PostgreSQL", "Alembic", "Socket.IO", "Zustand", "TanStack Query"],
    links: [
      { label: "Live app", href: "https://bridge-seven-fawn.vercel.app" },
      { label: "Repository", href: "https://github.com/MahdiHassanGo/Bridge" },
      { label: "API docs", href: "https://bridge-s92e.onrender.com/docs" },
    ],
    art: "/project-art/bridge.jpg",
    isPhoto: true,
  },
  {
    id: "workline",
    index: "02",
    name: "Workline",
    type: "Multi-role project management SaaS",
    year: "2026",
    summary:
      "A sprint-focused project management SaaS separating Admin, Organization Owner, and Team Member areas with strict task, sprint, and project lifecycle rules.",
    engineering: [
      "Built with Next.js 16 (App Router), TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, TanStack Form, Zod, and Zustand.",
      "Connected to a separate Express, Prisma, PostgreSQL, and Redis backend with httpOnly cookie JWT auth and automatic token refresh.",
      "Implemented organizations, teams, projects, sprints, tasks, subtasks, comments, URL-synced filters, and admin audit logs.",
      "Integrated Stripe Checkout in test mode with payment history, role-specific analytics charts (Recharts), and one-click demo access.",
    ],
    stack: ["Next.js 16", "TypeScript", "Express", "Prisma", "PostgreSQL", "Redis", "Zod", "Stripe", "Recharts"],
    links: [
      { label: "Live app", href: "https://workline-frontend-beta.vercel.app" },
      { label: "Frontend", href: "https://github.com/ironbat106/project-management-saas-frontend" },
      { label: "Backend", href: "https://github.com/ironbat106/project-management-saas-backend" },
    ],
    art: "/project-art/workline.png",
    isPhoto: true,
  },
  {
    id: "stockpulse",
    index: "03",
    name: "StockPulse",
    type: "React Native mobile prototype",
    year: "2026",
    summary:
      "A mobile-first insider-activity explorer built with Expo and React Native for browsing fictional filings, signal strengths, and plain-language trade breakdowns.",
    engineering: [
      "Designed three core mobile screens: Market Pulse dashboard, Latest Trades screener, and Trade Details with 7-day activity chart.",
      "Built real-time search by ticker/company alongside transaction type, insider role, and value filters with clear empty states.",
      "Structured cleanly with typed mock data, theme tokens, reusable components, custom hooks, and React Navigation.",
      "Included explicit fictional-data badges, signal strength indicators, plain-language explanations, and investment disclaimers.",
    ],
    stack: ["React Native", "Expo", "TypeScript", "React Navigation", "Mobile UI"],
    links: [
      { label: "Repository", href: "https://github.com/ironbat106/insider-activity-mobile-prototype" },
    ],
    art: "/project-art/stockpulse.jpg",
    isPhoto: true,
    isMobile: true,
  },
  {
    id: "fixitnow",
    index: "04",
    name: "FixItNow",
    type: "Full-stack service marketplace",
    year: "2026",
    summary:
      "A role-aware home-services platform connecting customers, technicians, and administrators through a complete booking and payment lifecycle.",
    engineering: [
      "Built a Next.js App Router interface against a TypeScript/Express REST API.",
      "Designed role-aware flows for customers, technicians, and administrators.",
      "Implemented JWT authentication, Zod validation, PostgreSQL/Prisma persistence, and Stripe Checkout/webhooks.",
      "Deployed both frontend and backend on Vercel with API documentation in Postman.",
    ],
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL", "Prisma", "JWT", "Zod", "Stripe"],
    links: [
      { label: "Live app", href: "https://fixitnow-frontend-seven.vercel.app" },
      { label: "Frontend", href: "https://github.com/ironbat106/fixitnow-frontend" },
      { label: "Backend", href: "https://github.com/ironbat106/fixitnow-backend" },
      { label: "Live API", href: "https://fixitnow-backend-rust.vercel.app/" },
      { label: "Postman docs", href: "https://github.com/ironbat106/fixitnow-backend/tree/main/postman" },
    ],
    art: "/project-art/fixitnow.svg",
  },
  {
    id: "cliniccare",
    index: "05",
    name: "ClinicCare",
    type: "ASP.NET Core management system",
    year: "2026",
    summary:
      "A three-tier clinic management system separating presentation, business logic, and data access for appointments, users, schedules, and reporting.",
    engineering: [
      "Structured the solution into MVC presentation, BLL, and DAL layers.",
      "Used Entity Framework Core with Microsoft SQL Server for persistence.",
      "Implemented session-based authentication and role-based authorization.",
      "Covered doctor, patient, and appointment CRUD plus dashboards, schedules, reports, and overdue alerts.",
    ],
    stack: ["C#", "ASP.NET Core MVC", "EF Core", "SQL Server", "Razor", "RBAC"],
    links: [
      { label: "Repository", href: "https://github.com/ironbat106/ClinicCareMS_.Net-Final" },
    ],
    art: "/project-art/cliniccare.svg",
  },
  {
    id: "vertitask",
    index: "06",
    name: "VertiTask",
    type: "Payroll + workforce dashboard",
    year: "2025",
    summary:
      "An administrative dashboard for payroll, employee tracking, HR approval, and task delegation with secure role-aware workflows.",
    engineering: [
      "Built the application with React, Node.js, Express, and MongoDB.",
      "Integrated Stripe for payroll-related payment flow and Firebase for authentication/hosting.",
      "Used JWT authorization and TanStack Query for server-state handling.",
      "Designed interactive dashboards for employee management and task monitoring.",
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Stripe", "Firebase", "JWT", "TanStack Query"],
    links: [{ label: "Live app", href: "https://vertitask.web.app/" }],
    art: "/project-art/vertitask.svg",
  },
  {
    id: "scarlettable",
    index: "07",
    name: "ScarletTable",
    type: "Restaurant operations platform",
    year: "2024",
    summary:
      "A restaurant management application focused on dynamic menus, secure customer access, and order tracking across a responsive web interface.",
    engineering: [
      "Built a React frontend and Node/Express backend connected to MongoDB.",
      "Implemented Firebase Authentication and protected user flows.",
      "Created dynamic menu, pricing, and grouped-order experiences.",
      "Focused on responsive interaction patterns for everyday restaurant operations.",
    ],
    stack: ["React", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Firebase"],
    links: [{ label: "Live app", href: "https://scarlettable-5165e.firebaseapp.com/" }],
    art: "/project-art/scarlettable.svg",
  },
];

export const research: ResearchItem[] = [
  {
    index: "R/01",
    title: "Vulnerability Detection and Risk Prioritization in AI-Generated C Code: A Task-Disjoint Multi-Generator Evaluation",
    status: "Completed BSc Thesis · Dataset & code archived on Zenodo",
    year: "2026",
    summary:
      "A controlled benchmark of 1,448 AI-generated C functions (666 secure/vulnerable twin pairs) across four LLMs, 196 tasks, and 15 CWEs. Shows DiverseVul-trained detectors drop from 0.822 ROC-AUC on human CVEs to 0.483 on AI twins, while a zero-shot LLM judge hits 0.844 pair accuracy and 43.3% top-1 line localization. On 17,874 LLMVul functions, fusing DiverseVul and twin-trained models lifts R@20% review recall from 0.378 to 0.474.",
    methods: ["Task-Disjoint Folds", "CodeBERT", "UniXcoder", "Qwen2.5-Coder-14B", "Holm-Corrected Tests", "DiverseVul", "LLMVul"],
    role: "Co-author · Benchmark engineering, evaluation & manuscript (UCH Research Group, AIUB)",
    image: "/research/ai-c-vulnerability-thesis.jpg",
    highlights: [
      { label: "Benchmark", value: "1,448 functions / 666 pairs" },
      { label: "Human Review", value: "416 funcs (κ = 0.789)" },
      { label: "LLM Judge PA", value: "0.844 (43.3% top-1 line)" },
      { label: "Fusion R@20%", value: "0.378 → 0.474 on LLMVul" },
    ],
    links: [
      { label: "GitHub Benchmark", href: "https://github.com/rahmann-fahim/ai-generated-c-vulnerability-detection" },
      { label: "Zenodo Archive", href: "https://doi.org/10.5281/zenodo.23245718" },
    ],
  },
  {
    index: "R/02",
    title: "Machine Learning-Driven Early Software Failure Risk Prediction for Quality Assurance",
    status: "Decision pending",
    year: "2026",
    summary:
      "A software quality risk framework using the NASA PROMISE JM1 dataset to identify failure-prone modules and assign low, medium, and high risk levels.",
    methods: ["SMOTE", "Logistic Regression", "Random Forest", "XGBoost", "Risk stratification"],
    role: "Model training and IEEE-format manuscript preparation",
    image: "/research/software-failure-risk.png",
  },
  {
    index: "R/03",
    title: "An Application Based on Decentralized Federated Learning and Explainable AI for Early Heart Disease Detection",
    status: "Machine learning course research — not submitted",
    year: "2026",
    summary:
      "A five-node decentralized federated XGBoost probability ensemble with SHAP explanations for privacy-aware heart-disease prediction under IID and non-IID simulated hospital settings.",
    methods: ["Decentralized FL", "XGBoost", "SHAP", "IID / non-IID", "Probability ensemble"],
    role: "Model training and paper formatting",
    image: "/research/dfl-heart-disease.png",
  },
];

export const skills = {
  Languages: ["TypeScript", "JavaScript", "Python", "C#", "Java", "C++", "SQL"],
  Frontend: ["React.js", "Next.js", "React Native", "Expo", "Tailwind CSS", "HTML5", "CSS3"],
  "Backend / API": ["Node.js", "Express.js", "FastAPI", "ASP.NET Core MVC", "REST APIs", "Socket.IO"],
  "Data / ORM": ["PostgreSQL", "MongoDB", "Microsoft SQL Server", "Redis", "Prisma ORM", "SQLAlchemy", "Alembic", "EF Core"],
  "Auth / Validation": ["JWT", "Firebase Auth", "Better Auth", "Role-based access control", "Zod", "Pydantic"],
  "Tools / AI / ML": ["Agentic AI", "LLM Workflows", "Git", "GitHub", "Postman", "Vercel", "Stripe", "XGBoost", "SHAP", "CodeBERT"],
};

export const certifications = [
  {
    title: "AI-Driven Full Stack Web Engineer",
    issuer: "Programming Hero Next Level",
    meta: "2026",
    mark: "PH",
    href: "https://www.linkedin.com/in/aryan-ahad-ateeq",
  },
  {
    title: "Web Development Course",
    issuer: "Programming Hero",
    meta: "Credential listed on LinkedIn",
    mark: "PH",
    href: "https://www.linkedin.com/in/aryan-ahad-ateeq",
  },
  {
    title: "IT Essentials",
    issuer: "Cisco Networking Academy",
    meta: "Issued 2022",
    mark: "CS",
    href: "https://www.linkedin.com/in/aryan-ahad-ateeq",
  },
  {
    title: "The Pathway to Game Development and The Future of the Industry",
    issuer: "AIUB Esports Club × Studio Aloukik",
    meta: "Seminar completion — Apr 2026",
    mark: "GD",
    href: "https://www.linkedin.com/in/aryan-ahad-ateeq",
  },
];

export const education = [
  {
    period: "2022 — 2026",
    title: "BSc in Computer Science and Engineering",
    place: "American International University-Bangladesh",
    note: "Major: Software Engineering · Graduation: Fall 2026",
  },
  {
    period: "2020",
    title: "Higher Secondary Certificate",
    place: "College of Science Business and Humanities",
    note: "Science",
  },
  {
    period: "2018",
    title: "Secondary School Certificate",
    place: "Independent School and College",
    note: "Science",
  },
];

export const extraProjects = [
  "Family Holiday Planner — itineraries, budgets, and task assignment",
  "Car Management System — Java rental and inventory application",
  "Project Marketplace System — C# authentication and transactions",
  "Hotel Management System — SQL booking, customer, and inventory database",
];

export const interests = [
  "Video editing · DaVinci Resolve",
  "Gaming · @ironbat106",
  "Novel writing · The Quintessence Trilogy",
  "Formula 1",
  "Football",
  "Cricket",
  "Valorant · AIUB Esports Club",
];

export const gamingChannels = [
  {
    id: "youtube",
    platform: "YouTube",
    handle: "@ironbat106",
    title: "IronBat",
    stats: "201 videos · Gameplay, highlights & montages",
    tagline: "A Bangladeshi gamer with a low-end PC who uploads gameplay, highlights, and Valorant montages.",
    url: "https://www.youtube.com/@ironbat106",
    image: "/gaming/youtube-ironbat.jpg",
    cta: "Visit YouTube Channel",
  },
  {
    id: "instagram",
    platform: "Instagram",
    handle: "@ironbat106",
    title: "IronBat Gaming",
    stats: "55 posts · Clips, reels & game takes",
    tagline: "Hesitation is Defeat. Low-end PC gamer sharing clips, horror nights, FPS plays, and gaming awards vote cards.",
    url: "https://www.instagram.com/ironbat106",
    image: "/gaming/instagram-ironbat.jpg",
    cta: "Follow @ironbat106",
  },
];

export const trilogyMeta = {
  title: "The Quintessence Trilogy",
  genre: "A Political Science Fantasy War Trilogy",
  epigraph: "Humanity does not deserve saving. It chooses to be saved.",
  subEpigraph: "You cannot save the world. But you can choose who you are when it burns.",
  quote: "Being human is heavy. We carry it anyway.",
  coreTheme:
    "The trilogy is about ego vs responsibility. Mars' leaders acted from ego. Legion leaders act from ego. Annie and Rhys clash because of ego. Even mercy can be ego if it refuses consequence. In the end, Rhys lets go of ego — and that's why Death finds him calm.",
  aftermath:
    "After the story ends, the world still has Draugrs. Radiation still exists. Quintessence still exists. Power is still dangerous. Humanity still has responsibility. People turn miracles into inevitabilities — but it wasn't fate. It was burden carried by flawed people.",
  portrait: "/aryan-portrait-3.jpg",
};

export const books: BookItem[] = [
  {
    number: "Book I",
    title: "Fall from Mars",
    subtitle: "Truth vs Illusion",
    theme: "Humanity falls from illusion.",
    tone: "Discovery / Disillusionment",
    cover: "/books/fall-from-mars.jpg",
    logline: "Humanity survived the end of the world. They just never told the truth about it.",
    synopsis: [
      "A hundred years after Earth's destruction, life on Mars is stable, controlled, and built on a history no one questions. Rhys Aravan has always believed in something better — until a public execution and a forbidden message spark a single question: what really happened to Earth?",
      "Far beyond Mars, Annie Veyra lives inside the ruins of a world that was supposed to be gone. Behind towering walls, humanity fights creatures that should not exist, in a place where every answer only leads to something worse.",
    ],
    closingLine: "On Mars, questions are dangerous. On Earth, survival is not enough. And somewhere between silence and ruin, the truth waits.",
  },
  {
    number: "Book II",
    title: "Ashes of Earth",
    subtitle: "Morality vs Survival",
    theme: "Humanity burns in consequence.",
    tone: "Loss / Fracture",
    cover: "/books/ashes-of-earth.jpg",
    logline: "Earth was never meant to be saved.",
    synopsis: [
      "The Draugrs roam freely now — myths reborn as weapons under unseen powers. Rhys still believes mercy is strength. Annie believes mercy is what gets people killed. When a spared Legion Leader slaughters one of their own, the Monster Subjugation Squad fractures from within.",
      "Governments tampered with bloodlines. Radiation awakened what should have slept. And something ancient is watching every choice they make.",
    ],
    closingLine: "If saving the world requires becoming something monstrous… who will refuse?",
  },
  {
    number: "Book III",
    title: "Weight of Heaven",
    subtitle: "Meaning vs Extinction",
    theme: "Humanity confronts transcendence.",
    tone: "Acceptance / Sacrifice",
    cover: "/books/weight-of-heaven.jpg",
    logline: "The final war begins not with fury — but with understanding.",
    synopsis: [
      "Cities fall. Ideologies crumble. The last defenders of Earth fight not for victory, but for meaning. Rhys has lost everything — his sister, his certainty, his belief that he could change the world. What remains is choice.",
      "When the truth of Quintessence is finally revealed and the cost of survival demands absolute sacrifice, Rhys must decide whether hope is naïve — or necessary.",
    ],
    closingLine: "As Death itself waits at the edge of the battlefield, calm and patient, one truth becomes undeniable: Humanity does not deserve salvation. It must choose it.",
  },
];

export const quotes = [
  { text: "Perfection is always a work in progress." },
  { text: "Allah does not burden a soul beyond that it can bear.", author: "Quran 2:286" },
  { text: "Hesitation is defeat." },
  { text: "The closer that you get to reaching your true potential, the more violently your psyche fights to drag you back to the life that you were meant to outgrow.", author: "jettfranzen (Instagram)" },
  { text: "Faking bravery when you're terrified is bravery." },
  { text: 'When the world asks if you\'d lose, tell them "Nah, I\'d win".' },
  { text: "You either quit or keep going, both hurt." },
  { text: "Humanity is the greatest religion." },
  { text: "I dream of things everyday knowing the success rate for authors is less than 1%." },
  { text: "The path of Allah is the path of love." },
  { text: "When the world pushes you to your knees, you're in the perfect position to pray.", author: "Rumi" },
  { text: "If you know yourself, then you'll not be harmed by what is said about you.", author: "Sufyan al-Thawri" },
  { text: "I have dedicated my life to the way of Allah, Most High.", author: "Khalid ibn al-Walid" },
  { text: "Patience is the key of content.", author: "Sultan Mehmed II" },
  { text: "No one can defeat a nation whose youth is awakened.", author: "Salahuddin Ayyubi" },
  { text: "Go out and EMBARRASS yourself, if you want to succeed." },
];

export const extraPortraits = {
  main: "/aryan-portrait-main.jpg",
  internship: "/aryan-portrait-2.jpg",
  writing: "/aryan-portrait-3.jpg",
  profile: "/aryan-portrait-4.jpg",
};

export const playlist: MusicTrack[] = [
  {
    id: "winner-takes-it-all",
    title: "The Winner Takes It All",
    artist: "ABBA",
    tag: "Classic Pop",
    youtubeId: "92cwKCU8Z5c",
    searchUrl: "https://www.youtube.com/watch?v=92cwKCU8Z5c",
  },
  {
    id: "do-i-wanna-know",
    title: "Do I Wanna Know?",
    artist: "Arctic Monkeys",
    tag: "Alt Rock",
    youtubeId: "bpOSxM0rNPM",
    searchUrl: "https://www.youtube.com/watch?v=bpOSxM0rNPM",
  },
  {
    id: "fearless",
    title: "FEARLESS",
    artist: "LE SSERAFIM",
    tag: "K-Pop",
    youtubeId: "4vbDFu0PUew",
    searchUrl: "https://www.youtube.com/watch?v=4vbDFu0PUew",
  },
  {
    id: "lotr-theme",
    title: "The Lord of the Rings Theme",
    artist: "Howard Shore",
    tag: "Epic OST",
    youtubeId: "CL_3mlOPnGI",
    searchUrl: "https://www.youtube.com/watch?v=CL_3mlOPnGI",
  },
  {
    id: "dune-golden-path",
    title: "The Golden Path / War Chant",
    artist: "Hans Zimmer (feat. Timothée Chalamet)",
    tag: "Dune: Part Three OST",
    youtubeId: "nLY5GFZumLE",
    searchUrl: "https://www.youtube.com/watch?v=nLY5GFZumLE",
  },
  {
    id: "immigrant-song",
    title: "Immigrant Song (Remaster)",
    artist: "Led Zeppelin",
    tag: "Classic Rock",
    youtubeId: "y8OtzJtp-EM",
    searchUrl: "https://www.youtube.com/watch?v=y8OtzJtp-EM",
  },
  {
    id: "drama",
    title: "Drama",
    artist: "aespa",
    tag: "K-Pop",
    youtubeId: "D8VEhcPeSlc",
    searchUrl: "https://www.youtube.com/watch?v=D8VEhcPeSlc",
  },
  {
    id: "sign-of-the-times",
    title: "Sign of the Times",
    artist: "Harry Styles",
    tag: "Pop Rock",
    youtubeId: "qN4ooNx77u0",
    searchUrl: "https://www.youtube.com/watch?v=qN4ooNx77u0",
  },
  {
    id: "let-down-orchestral",
    title: "Let Down (Orchestral Version)",
    artist: "Alessandro Veloz",
    tag: "Orchestral",
    youtubeId: "atvXFUzaOK0",
    searchUrl: "https://www.youtube.com/watch?v=atvXFUzaOK0",
  },
  {
    id: "dj-hampster-mashup",
    title: "Wannabe x Macarena x Bring Em Out",
    artist: "DJ Hampster Dance Mashup",
    tag: "Mashup",
    youtubeId: "KWkz1sQG2Kk",
    searchUrl: "https://www.youtube.com/watch?v=KWkz1sQG2Kk",
  },
  {
    id: "bhaag-milkha-bhaag",
    title: "Bhaag Milkha Bhaag (Rock Version)",
    artist: "Shankar–Ehsaan–Loy",
    tag: "Rock Anthem",
    youtubeId: "Bx2ZUe45Pt8",
    searchUrl: "https://www.youtube.com/watch?v=Bx2ZUe45Pt8",
  },
  {
    id: "love-me-not",
    title: "Love Me Not",
    artist: "Ravyn Lenae",
    tag: "R&B / Soul",
    youtubeId: "cswfR85D7jM",
    searchUrl: "https://www.youtube.com/watch?v=cswfR85D7jM",
  },
  {
    id: "arctic-monkeys-505",
    title: "505",
    artist: "Arctic Monkeys",
    tag: "Indie Rock",
    youtubeId: "MrmPDUvKyLs",
    searchUrl: "https://www.youtube.com/watch?v=MrmPDUvKyLs",
  },
  {
    id: "legend-of-the-eagle-bearer",
    title: "Legend of the Eagle Bearer (Main Theme)",
    artist: "The Flight · Assassin's Creed",
    tag: "Game OST",
    youtubeId: "eA0nbtxfeq4",
    searchUrl: "https://www.youtube.com/watch?v=eA0nbtxfeq4",
  },
  {
    id: "ela-ke-leitada",
    title: "Ela ké Leitada",
    artist: "Prod.Nifour, Mc Gw, Cacau Chuu, Storys Funk",
    tag: "Phonk / Funk",
    youtubeId: "AqLATnmNyHY",
    searchUrl: "https://www.youtube.com/watch?v=AqLATnmNyHY",
  },
  {
    id: "the-night-we-met",
    title: "The Night We Met",
    artist: "Lord Huron",
    tag: "Indie Folk",
    youtubeId: "KtlgYxa6BMU",
    searchUrl: "https://www.youtube.com/watch?v=KtlgYxa6BMU",
  },
  {
    id: "twice-enemy",
    title: "Enemy",
    artist: "TWICE",
    tag: "K-Pop",
    youtubeId: "xWldBK4d2Ps",
    searchUrl: "https://www.youtube.com/watch?v=xWldBK4d2Ps",
  },
];
