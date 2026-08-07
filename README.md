# Aryan Ahad Ateeq — Software Engineering Portfolio
### Portfolio Link: https://aryan-portfolio-updated.vercel.app

<p align="center">
  <img src="./public/og-card.svg" alt="Aryan Ahad Ateeq Portfolio" width="100%" />
</p>

<p align="center">
  <strong>Software Engineering · Full-Stack Development · Applied Machine Learning</strong>
</p>

<p align="center">
  A custom-built, interactive portfolio showcasing my software engineering projects, research, technical stack, academic journey, and work at the intersection of full-stack systems and explainable machine learning.
</p>

<p align="center">
  <a href="https://github.com/ironbat106">GitHub</a> ·
  <a href="https://www.linkedin.com/in/aryan-ahad-ateeq">LinkedIn</a> ·
  <a href="https://www.youtube.com/@ironbat106">YouTube</a> ·
  <a href="https://konect.gg/ironbat106">Konect.gg</a> ·
  <a href="mailto:aryanahadateeq02@gmail.com">Email</a>
</p>

---

## About This Portfolio

This portfolio is designed as more than a conventional personal website. It acts as an **interactive engineering profile** that presents not only what I have built, but also how I approach software systems, architecture, research, and technical problem-solving.

The interface combines a clean editorial layout with a futuristic engineering aesthetic: structured grids, technical system diagrams, interactive project views, manuscript previews, responsive motion, theme switching, and a keyboard-accessible command palette.

The site was developed specifically for my professional identity rather than adapted from a generic portfolio template.

---

## About Me

I am **Aryan Ahad Ateeq**, a Computer Science and Engineering student at **American International University-Bangladesh (AIUB)**, majoring in **Software Engineering**.

My primary interests are:

- Full-stack software engineering
- Backend and REST API development
- Modern React and Next.js applications
- Database-backed application architecture
- Authentication and role-based systems
- Applied machine learning
- Explainable AI (XAI)
- Software quality and security research

I enjoy building applications that combine usable interfaces with well-structured backend systems, while also exploring machine learning for software engineering, security, and decision-support problems.

---

## Portfolio Highlights

### Interactive Project Workbench

The project section presents selected applications as engineering systems rather than ordinary portfolio cards. Each project includes its purpose, implementation details, technology stack, architecture-oriented artwork, and available source/live links.

Featured projects include:

#### FixItNow

A full-stack service marketplace connecting customers, technicians, and administrators through a complete service-booking workflow.

**Engineering highlights:**

- Next.js frontend
- TypeScript and Express REST API
- PostgreSQL with Prisma ORM
- JWT authentication
- Zod validation
- Role-based customer, technician, and administrator workflows
- Stripe Checkout and webhook integration
- Vercel deployment
- Postman API documentation

**Links:**  
[Live Application](https://fixitnow-frontend-seven.vercel.app) · [Frontend Repository](https://github.com/ironbat106/fixitnow-frontend) · [Backend Repository](https://github.com/ironbat106/fixitnow-backend) · [Live API](https://fixitnow-backend-rust.vercel.app/)

#### ClinicCare Management System

A three-tier ASP.NET Core MVC clinic management application developed with clear separation between presentation, business logic, and data-access layers.

**Engineering highlights:**

- C# and ASP.NET Core MVC
- Entity Framework Core
- Microsoft SQL Server
- Session-based authentication
- Role-based authorization
- Doctor, patient, and appointment management
- Dashboards, schedules, reports, and overdue alerts

[Repository](https://github.com/ironbat106/ClinicCareMS_.Net-Final)

#### VertiTask

A workforce, payroll, employee-tracking, and task-management platform with role-aware administrative workflows.

**Stack:** React, Node.js, Express, MongoDB, Firebase, JWT, Stripe, TanStack Query.

[Live Application](https://vertitask.web.app/)

#### ScarletTable

A restaurant management web application featuring dynamic menus, customer authentication, responsive workflows, and order-management functionality.

**Stack:** React, Tailwind CSS, Node.js, Express, MongoDB, Firebase.

[Live Application](https://scarlettable-5165e.firebaseapp.com/)

---

## Research & Thesis

The portfolio also includes an interactive research section with previews of my current academic work.

### An Explainable AI Framework for Predicting and Prioritizing Security Risks in AI-Generated Software Code

**Ongoing Thesis & Conference Manuscript — 2026**

Research on interpretable vulnerability prediction and security-risk prioritization for AI-assisted/generated source code using:

`TF-IDF` · `CodeBERT` · `Multi-view Ensembles` · `SHAP-style Evidence` · `Line Occlusion`

The work is evaluated on a reduced **DiverseVul** corpus containing C/C++ functions. My role includes model training and manuscript preparation/formatting.

### Machine Learning-Driven Early Software Failure Risk Prediction for Quality Assurance

**Research Manuscript — 2026**

A machine-learning framework based on the **NASA PROMISE JM1** dataset for identifying failure-prone software modules and classifying software risk.

Methods include:

`SMOTE` · `Logistic Regression` · `Random Forest` · `XGBoost` · `Risk Stratification`

### Decentralized Federated Learning and Explainable AI for Early Heart Disease Detection

**Machine Learning Course Research — 2026**

A privacy-aware machine-learning study using a five-node decentralized federated XGBoost probability ensemble with SHAP-based explanations under IID and non-IID simulated hospital environments.

---

## Technical Stack

### Languages

`TypeScript` `JavaScript` `Python` `C#` `Java` `C++` `SQL`

### Frontend

`React.js` `Next.js` `Tailwind CSS` `HTML5` `CSS3`

### Backend & APIs

`Node.js` `Express.js` `ASP.NET Core MVC` `REST APIs`

### Databases & ORMs

`PostgreSQL` `MongoDB` `Microsoft SQL Server` `Prisma ORM` `Mongoose` `Entity Framework Core`

### Authentication & Validation

`JWT` `Firebase Authentication` `Better Auth` `Role-Based Access Control` `Zod`

### Tools, Deployment & Machine Learning

`Git` `GitHub` `Postman` `Vercel` `Stripe` `scikit-learn` `XGBoost` `SHAP` `CodeBERT`

---

## Built With

This portfolio itself uses a deliberately lightweight stack:

- **Next.js 16** — App Router and application framework
- **React 19** — interactive UI
- **TypeScript** — type-safe application development
- **CSS** — custom visual system and responsive design
- **Next.js Route Handlers** — GitHub data endpoint
- **Vercel-ready deployment**

The site does **not** depend on a prebuilt UI component library or portfolio theme. The visual system and interaction model are custom-built.

---

## Key Features

- Responsive desktop, tablet, and mobile experience
- Dark/light theme support
- Custom engineering-oriented visual language
- Interactive project workbench
- Architecture/system illustrations for projects
- Research manuscript previews
- Categorized technical-skills console
- Live public GitHub statistics
- Education and certification timeline
- Downloadable résumé
- Contact workflow without a third-party form service
- `Ctrl + K` / `Cmd + K` command palette
- SEO metadata
- OpenGraph metadata/artwork
- JSON-LD Person structured data
- Sitemap and robots configuration

---

## Project Structure

```text
aryan-portfolio/
├── app/
│   ├── api/github/route.ts
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   ├── robots.ts
│   └── sitemap.ts
├── components/
│   └── Portfolio.tsx
├── data/
│   └── portfolio.ts
├── public/
│   ├── project-art/
│   ├── research/
│   ├── resume/
│   ├── aryan-portrait.png
│   └── og-card.svg
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md