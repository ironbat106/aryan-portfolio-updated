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
};

export const profile = {
  name: "Aryan Ahad Ateeq",
  initials: "AAA",
  headline: "Software engineer building full-stack systems and explainable ML workflows.",
  location: "Dhaka, Bangladesh",
  email: "aryanahadateeq02@gmail.com",
  phone: "+880 1969480067",
  university: "American International University-Bangladesh",
  degree: "BSc in Computer Science and Engineering",
  major: "Software Engineering",
  graduation: "Summer 2026",
};

export const navItems = [
  { label: "Work", href: "#work" },
  { label: "Research", href: "#research" },
  { label: "Stack", href: "#stack" },
  { label: "Profile", href: "#profile" },
  { label: "Contact", href: "#contact" },
];

export const socials = [
  { label: "GitHub", href: "https://github.com/ironbat106", short: "GH" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/aryan-ahad-ateeq", short: "IN" },
  { label: "YouTube", href: "https://www.youtube.com/@ironbat106", short: "YT" },
  { label: "Konect.gg", href: "https://konect.gg/ironbat106", short: "KG" },
  { label: "Instagram", href: "https://www.instagram.com/aryan_ironbat106", short: "IG" },
  { label: "Facebook", href: "https://www.facebook.com/aryan.ahad.7", short: "FB" },
];

export const projects: Project[] = [
  {
    id: "fixitnow",
    index: "01",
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
    index: "02",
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
    index: "03",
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
    index: "04",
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
    title: "An Explainable AI Framework for Predicting and Prioritizing Security Risks in AI-Generated Software Code",
    status: "Ongoing thesis + conference manuscript",
    year: "2026",
    summary:
      "An interpretable vulnerability-prediction and risk-prioritization framework for AI-assisted code, evaluated on a reduced DiverseVul corpus of 244,231 C/C++ functions.",
    methods: ["TF-IDF", "CodeBERT", "Multi-view ensembles", "SHAP-style evidence", "Line occlusion"],
    role: "Model training and manuscript formatting",
    image: "/research/xai-security-code.png",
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
  Frontend: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"],
  "Backend / API": ["Node.js", "Express.js", "ASP.NET Core MVC", "REST API development"],
  "Data / ORM": ["PostgreSQL", "MongoDB", "Microsoft SQL Server", "Prisma ORM", "Mongoose", "Entity Framework Core"],
  "Auth / Validation": ["JWT", "Firebase Authentication", "Better Auth", "Role-based access control", "Zod"],
  "Tools / ML": ["Git", "GitHub", "Postman", "Vercel", "Stripe", "scikit-learn", "XGBoost", "SHAP", "CodeBERT"],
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
    note: "Major: Software Engineering · Graduation: Summer 2026",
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
  "Gaming",
  "Novel writing · Author",
  "Formula 1",
  "Football",
  "Cricket",
  "Valorant · AIUB Esports Club",
];
