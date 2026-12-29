"use client";

import { useEffect, useMemo, useState } from "react";
import type { CSSProperties, FormEvent, ReactNode } from "react";
import MusicPlayer from "@/components/MusicPlayer";
import SpaceBackdrop from "@/components/SpaceBackdrop";
import {
  books,
  certifications,
  education,
  extraPortraits,
  extraProjects,
  gamingChannels,
  interests,
  internship,
  navItems,
  profile,
  projects,
  quotes,
  research,
  skills,
  socials,
  trilogyMeta,
  type BookItem,
  type ResearchItem,
} from "@/data/portfolio";

type GithubStats = {
  ok: boolean;
  publicRepos?: number;
  followers?: number;
  following?: number;
};

type IconName =
  | "arrow"
  | "download"
  | "mail"
  | "copy"
  | "external"
  | "github"
  | "command"
  | "close"
  | "sun"
  | "moon"
  | "chevron";

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    arrow: <><path d="M5 12h14"/><path d="m13 6 6 6-6 6"/></>,
    download: <><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
    copy: <><rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></>,
    external: <><path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5"/></>,
    github: <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3.3-.4 6.8-1.6 6.8-7A5.4 5.4 0 0 0 19.4 4 5 5 0 0 0 19.3.6S18.2.3 15 2a13.4 13.4 0 0 0-7 0C4.8.3 3.7.6 3.7.6A5 5 0 0 0 3.6 4 5.4 5.4 0 0 0 2.2 7.5c0 5.4 3.5 6.6 6.8 7A4.8 4.8 0 0 0 8 18v4"/>,
    command: <><path d="M18 9a3 3 0 1 0-3-3v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3Z"/></>,
    close: <><path d="M18 6 6 18"/><path d="m6 6 12 12"/></>,
    sun: <><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></>,
    moon: <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z"/>,
    chevron: <path d="m9 18 6-6-6-6"/>,
  };

  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {paths[name]}
    </svg>
  );
}

const allCommands = [
  ...navItems.map((item) => ({ label: `Go to ${item.label}`, href: item.href, group: "Navigate" })),
  ...socials.map((item) => ({ label: `Open ${item.label}`, href: item.href, group: "Social" })),
  { label: "Download résumé", href: "/resume/Aryan-Ahad-Ateeq-CV.pdf", group: "Document" },
  { label: "Email Aryan", href: `mailto:${profile.email}`, group: "Contact" },
];

function SectionHeader({
  index,
  title,
  intro,
}: {
  index: string;
  title: string;
  intro: string;
}) {
  return (
    <div className="section-head reveal">
      <div className="section-index">{index}</div>
      <div>
        <h2>{title}</h2>
        <p>{intro}</p>
      </div>
    </div>
  );
}

function QuoteStrip({ index, label }: { index: number; label: string }) {
  const quote = quotes[index % quotes.length];
  return (
    <div className="quote-strip section-frame reveal">
      <span className="quote-tag">{label}</span>
      <blockquote>
        <p>“{quote.text}”</p>
        {quote.author && <cite>— {quote.author}</cite>}
      </blockquote>
    </div>
  );
}

export default function Portfolio() {
  const [activeProject, setActiveProject] = useState(0);
  const [skillGroup, setSkillGroup] = useState(Object.keys(skills)[0]);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteQuery, setPaletteQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedResearch, setSelectedResearch] = useState<ResearchItem | null>(null);
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const [github, setGithub] = useState<GithubStats>({ ok: false });
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  useEffect(() => {
    const stored = window.localStorage.getItem("aryan-theme") as "dark" | "light" | null;
    const initial = stored || "dark";
    setTheme(initial);
    document.documentElement.dataset.theme = initial;

    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPaletteOpen((current) => !current);
      }
      if (event.key === "Escape") {
        setPaletteOpen(false);
        setSelectedResearch(null);
        setSelectedBook(null);
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));

    const quoteTimer = window.setInterval(() => {
      setQuoteIdx((current) => (current + 1) % quotes.length);
    }, 6500);

    fetch("/api/github")
      .then((res) => res.json())
      .then((data) => setGithub(data))
      .catch(() => undefined);

    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearInterval(quoteTimer);
      observer.disconnect();
    };
  }, []);

  const filteredCommands = useMemo(() => {
    const query = paletteQuery.trim().toLowerCase();
    if (!query) return allCommands;
    return allCommands.filter((item) => item.label.toLowerCase().includes(query));
  }, [paletteQuery]);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.dataset.theme = next;
    window.localStorage.setItem("aryan-theme", next);
  };

  const executeCommand = (href: string) => {
    setPaletteOpen(false);
    setPaletteQuery("");
    if (href.startsWith("#")) {
      document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    window.open(href, "_blank", "noopener,noreferrer");
  };

  const copyEmail = async () => {
    await navigator.clipboard.writeText(profile.email);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  const submitContact = (event: FormEvent) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name || "a visitor"}`);
    const body = encodeURIComponent(
      `${form.message}\n\nFrom: ${form.name || "Not provided"}\nReply-to: ${form.email || "Not provided"}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  const selectedProject = projects[activeProject];
  const activeQuote = quotes[quoteIdx];

  return (
    <div className="site-shell">
      <SpaceBackdrop />
      <a href="#main" className="skip-link">Skip to content</a>

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Aryan Ahad Ateeq, home">
          <span className="brand-mark">AAA</span>
          <span className="brand-slash">/</span>
          <span className="brand-number">106</span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item) => (
            <a href={item.href} key={item.href}>{item.label}</a>
          ))}
        </nav>

        <div className="top-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}>
            <Icon name={theme === "dark" ? "sun" : "moon"} size={17} />
          </button>
          <button className="command-button" onClick={() => setPaletteOpen(true)} aria-label="Open command palette">
            <Icon name="command" size={15} />
            <span>Quick jump</span>
            <kbd>⌘K</kbd>
          </button>
          <button className="mobile-trigger" onClick={() => setMobileOpen((v) => !v)} aria-label="Toggle menu" aria-expanded={mobileOpen}>
            <span />
            <span />
          </button>
        </div>
      </header>

      {mobileOpen && (
        <div className="mobile-menu">
          {navItems.map((item, index) => (
            <a key={item.href} href={item.href} onClick={() => setMobileOpen(false)}>
              <span>0{index + 1}</span>{item.label}
            </a>
          ))}
        </div>
      )}

      <main id="main">
        {/* HERO */}
        <section className="hero section-frame" id="top">
          <div className="hero-grid-bg" aria-hidden="true" />
          <div className="dune-horizon" aria-hidden="true" />
          <div className="orbital-ring ring-one" aria-hidden="true" />
          <div className="orbital-ring ring-two" aria-hidden="true" />

          <div className="hero-copy reveal is-visible">
            <div className="hero-kicker">
              <span className="signal-dot" />
              <span>Software Engineering / Full-stack / Applied ML / Agentic AI</span>
            </div>
            <h1>
              I build software with
              <span className="accent-line">systems thinking.</span>
            </h1>
            <p className="hero-lead">
              {profile.headline} I care about architecture, traceable decisions, and interfaces that stay out of the user&apos;s way.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Inspect selected work <Icon name="arrow" />
              </a>
              <a className="button button-quiet" href="/resume/Aryan-Ahad-Ateeq-CV.pdf" target="_blank" rel="noreferrer">
                <Icon name="download" /> Résumé
              </a>
            </div>
            <div className="hero-meta">
              <div><span>Base</span><strong>{profile.location}</strong></div>
              <div><span>Focus</span><strong>Software Engineering & AI</strong></div>
              <div><span>Graduation</span><strong>{profile.graduation}</strong></div>
            </div>
          </div>

          <div className="hero-visual reveal is-visible">
            <div className="portrait-stage">
              <div className="portrait-cross cross-a" />
              <div className="portrait-cross cross-b" />
              <div className="portrait-radar" aria-hidden="true" />
              <div className="portrait-label portrait-label-top">ARYAN / 2026</div>
              <img src={extraPortraits.main} alt="Aryan Ahad Ateeq" className="portrait portrait-photo" />
              <div className="portrait-caption">
                <span>Computer Science & Engineering</span>
                <strong>AIUB · Dhaka</strong>
              </div>
            </div>
            <div className="live-panel">
              <div className="live-panel-head">
                <span>GITHUB_SIGNAL</span>
                <span className="live-dot">LIVE</span>
              </div>
              <div className="live-stats">
                <div><span>Public repos</span><strong>{github.ok ? github.publicRepos : "35+"}</strong></div>
                <div><span>Followers</span><strong>{github.ok ? github.followers : "08"}</strong></div>
                <div><span>Handle</span><strong>@ironbat106</strong></div>
              </div>
              <a href="https://github.com/ironbat106" target="_blank" rel="noreferrer">
                View source graph <Icon name="external" size={15} />
              </a>
            </div>
          </div>

          <div className="scroll-code" aria-hidden="true">SCROLL / 01 — 08</div>
        </section>

        {/* MARQUEE */}
        <div className="ticker" aria-label="Core technologies">
          <div className="ticker-track">
            {[
              "NEXT.JS", "TYPESCRIPT", "AGENTIC AI", "FASTAPI", "POSTGRESQL", "PRISMA", "NODE.JS", "REACT NATIVE",
              "ASP.NET CORE", "XGBOOST", "CODEBERT", "REDIS", "REST APIs",
              "NEXT.JS", "TYPESCRIPT", "AGENTIC AI", "FASTAPI", "POSTGRESQL", "PRISMA", "NODE.JS", "REACT NATIVE",
              "ASP.NET CORE", "XGBOOST", "CODEBERT", "REDIS", "REST APIs",
            ].map((item, i) => (
              <span key={`${item}-${i}`}>{item}<i>◆</i></span>
            ))}
          </div>
        </div>

        {/* 01 / INTERNSHIP (Mercantile Bank PLC.) */}
        <section id="experience" className="content-section section-frame internship-section">
          <SectionHeader
            index="01"
            title="Industry internship"
            intro="Stepping from university labs into real-world enterprise banking operations at Mercantile Bank PLC."
          />

          <div className="internship-grid reveal">
            <div className="internship-card">
              <div className="internship-head">
                <div>
                  <span className="eyebrow">{internship.status}</span>
                  <h3>{internship.company}</h3>
                  <p className="internship-role">{internship.role} · {internship.location}</p>
                </div>
                <span className="internship-period">{internship.period}</span>
              </div>

              <p className="internship-summary">{internship.summary}</p>

              <div className="internship-metrics">
                {internship.metrics.map((m) => (
                  <div key={m.label}>
                    <span>{m.label}</span>
                    <strong>{m.value}</strong>
                  </div>
                ))}
              </div>

              <div className="internship-tasks">
                {internship.taskGroups.map((group) => (
                  <div key={group.code} className="internship-task-card">
                    <span className="task-code">GROUP {group.code}</span>
                    <h4>{group.title}</h4>
                    <p>{group.detail}</p>
                  </div>
                ))}
              </div>

              <ul className="engineering-list internship-highlights">
                {internship.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="internship-note">
                <code>REPORT_VERIFIED</code>
                <p>{internship.note}</p>
              </div>
            </div>

            <div className="internship-photo-card">
              <div className="photo-frame">
                <img src={internship.portrait} alt="Aryan Ahad Ateeq" />
                <div className="photo-frame-tag">MERCANTILE BANK PLC. · 2026–2027</div>
              </div>
            </div>
          </div>
        </section>

        <QuoteStrip index={0} label="PRINCIPLE / I" />

        {/* 02 / SELECTED ENGINEERING WORK */}
        <section id="work" className="content-section section-frame">
          <SectionHeader
            index="02"
            title="Selected engineering work"
            intro="Not a gallery of screenshots. Each project is presented as a system: the problem boundary, the engineering choices, and the implementation surface."
          />

          <div className="project-workbench reveal">
            <div className="project-index-list" role="tablist" aria-label="Projects">
              {projects.map((project, index) => (
                <button
                  key={project.id}
                  className={`project-index-item ${activeProject === index ? "active" : ""}`}
                  onClick={() => setActiveProject(index)}
                  role="tab"
                  aria-selected={activeProject === index}
                >
                  <span>{project.index}</span>
                  <div>
                    <strong>{project.name}</strong>
                    <small>{project.type}</small>
                  </div>
                  <em>{project.year}</em>
                </button>
              ))}
            </div>

            <article className="project-detail" key={selectedProject.id}>
              <div className={`project-art-shell ${selectedProject.isMobile ? "is-mobile" : ""}`}>
                <div className="project-art-topline">
                  <span>PROJECT_NODE / {selectedProject.index}</span>
                  <span>{selectedProject.id}.system</span>
                </div>
                {selectedProject.isMobile ? (
                  <div className="mobile-device-frame">
                    <img src={selectedProject.art} alt={`${selectedProject.name} mobile interface`} />
                  </div>
                ) : (
                  <img
                    src={selectedProject.art}
                    alt={`${selectedProject.name} preview`}
                    className={`project-art ${selectedProject.isPhoto ? "project-art-photo" : ""}`}
                  />
                )}
              </div>

              <div className="project-copy">
                <div className="project-title-row">
                  <div>
                    <span className="eyebrow">{selectedProject.type}</span>
                    <h3>{selectedProject.name}</h3>
                  </div>
                  <span className="project-year">{selectedProject.year}</span>
                </div>
                <p>{selectedProject.summary}</p>
                <ul className="engineering-list">
                  {selectedProject.engineering.map((point) => <li key={point}>{point}</li>)}
                </ul>
                <div className="tech-row">
                  {selectedProject.stack.map((tech) => <span key={tech}>{tech}</span>)}
                </div>
                <div className="link-row">
                  {selectedProject.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <Icon name="external" size={14} />
                    </a>
                  ))}
                </div>
              </div>
            </article>
          </div>

          <div className="archive-strip reveal">
            <span>ACADEMIC / SMALLER BUILDS</span>
            <div>
              {extraProjects.map((item) => <p key={item}>{item}</p>)}
            </div>
          </div>
        </section>

        <QuoteStrip index={1} label="REFLECTION" />

        {/* 03 / RESEARCH */}
        <section id="research" className="content-section section-frame research-section">
          <SectionHeader
            index="03"
            title="Research as engineering"
            intro="My work sits where software quality, security, machine learning, and explainability meet — led by my completed BSc thesis on AI-generated C code vulnerability detection."
          />

          <div className="research-grid">
            {research.map((paper, index) => (
              <button className="research-card reveal" key={paper.title} onClick={() => setSelectedResearch(paper)}>
                <div className="paper-window">
                  <img src={paper.image} alt={`First page of ${paper.title}`} />
                  <div className="paper-scanline" />
                </div>
                <div className="research-card-copy">
                  <div className="paper-meta"><span>{paper.index}</span><span>{paper.year}</span></div>
                  <h3>{paper.title}</h3>
                  <p>{paper.summary}</p>
                  <div className="paper-status">{paper.status}</div>
                  <div className="paper-methods">
                    {paper.methods.slice(0, index === 0 ? 5 : 4).map((method) => <span key={method}>{method}</span>)}
                  </div>
                  <span className="inspect-link">Inspect manuscript <Icon name="arrow" size={15} /></span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <QuoteStrip index={3} label="MINDSET" />

        {/* 04 / STACK */}
        <section id="stack" className="content-section section-frame stack-section">
          <SectionHeader
            index="04"
            title="Working stack"
            intro="Grouped by how I use the tools, not by logo collection. Select a layer to inspect the technologies I work with."
          />

          <div className="stack-console reveal">
            <div className="stack-tabs" role="tablist" aria-label="Skill groups">
              {Object.keys(skills).map((group, index) => (
                <button
                  key={group}
                  className={skillGroup === group ? "active" : ""}
                  onClick={() => setSkillGroup(group)}
                  role="tab"
                  aria-selected={skillGroup === group}
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{group}
                </button>
              ))}
            </div>
            <div className="stack-output">
              <div className="stack-output-head">
                <span>capability://{skillGroup.toLowerCase().replaceAll(" ", "-")}</span>
                <span>{skills[skillGroup as keyof typeof skills].length} nodes</span>
              </div>
              <div className="skill-cloud" key={skillGroup}>
                {skills[skillGroup as keyof typeof skills].map((item, index) => (
                  <span key={item} style={{ "--delay": `${index * 55}ms` } as CSSProperties}>{item}</span>
                ))}
              </div>
              <div className="stack-note">
                <code>$ approach</code>
                <p>Choose the simplest stack that preserves clarity, maintainability, and the required product behavior.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 05 / PROFILE */}
        <section id="profile" className="content-section section-frame profile-section">
          <SectionHeader
            index="05"
            title="Profile / trajectory"
            intro="Computer science education, structured full-stack training, research practice, and the things I spend time on outside the editor."
          />

          <div className="profile-grid">
            <div className="profile-column reveal">
              <div className="column-label">EDUCATION</div>
              <div className="timeline">
                {education.map((item) => (
                  <article key={item.title}>
                    <span>{item.period}</span>
                    <div>
                      <h3>{item.title}</h3>
                      <strong>{item.place}</strong>
                      <p>{item.note}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            <div className="profile-column reveal">
              <div className="column-label">CERTIFICATIONS / TRAINING</div>
              <div className="cert-list">
                {certifications.map((cert) => (
                  <a href={cert.href} target="_blank" rel="noreferrer" key={cert.title}>
                    <span className="cert-mark">{cert.mark}</span>
                    <div>
                      <h3>{cert.title}</h3>
                      <strong>{cert.issuer}</strong>
                      <p>{cert.meta}</p>
                    </div>
                    <Icon name="external" size={15} />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="interest-board reveal">
            <div className="interest-portrait">
              <img src={extraPortraits.profile} alt="Aryan Ahad Ateeq portrait" />
            </div>
            <div>
              <span className="column-label">OFF-HOURS SIGNALS</span>
              <h3>Not everything belongs in a tech stack.</h3>
              <div className="interest-cloud">
                {interests.map((interest) => <span key={interest}>{interest}</span>)}
              </div>
            </div>
            <a href="#gaming" className="text-link">
              Explore passions below <Icon name="arrow" size={16} />
            </a>
          </div>
        </section>

        {/* 06 / GAMING */}
        <section id="gaming" className="content-section section-frame gaming-section">
          <SectionHeader
            index="06"
            title="Gaming content"
            intro="Outside engineering, I run IronBat — gameplay, highlights, edited Valorant montages, and honest low-end PC gaming moments."
          />

          <div className="gaming-grid">
            {gamingChannels.map((channel) => (
              <a
                key={channel.id}
                href={channel.url}
                target="_blank"
                rel="noreferrer"
                className="gaming-card reveal"
              >
                <div className="gaming-media">
                  <img src={channel.image} alt={`${channel.platform} profile ${channel.handle}`} />
                  <span className="gaming-badge">{channel.platform} · {channel.handle}</span>
                </div>
                <div className="gaming-copy">
                  <span className="eyebrow">{channel.stats}</span>
                  <h3>{channel.title}</h3>
                  <p>{channel.tagline}</p>
                  <span className="inspect-link">{channel.cta} <Icon name="external" size={14} /></span>
                </div>
              </a>
            ))}
          </div>
        </section>

        <QuoteStrip index={2} label="BATTLE CRY" />

        {/* 07 / WRITING — THE QUINTESSENCE TRILOGY */}
        <section id="writing" className="content-section section-frame writing-section">
          <SectionHeader
            index="07"
            title="Writing & fiction"
            intro={`${trilogyMeta.title} — ${trilogyMeta.genre}. A story about ego vs responsibility, written one chapter at a time.`}
          />

          <div className="trilogy-banner reveal">
            <div className="trilogy-banner-copy">
              <span className="eyebrow">{trilogyMeta.genre}</span>
              <h3>{trilogyMeta.title}</h3>
              <p className="trilogy-epigraph">“{trilogyMeta.epigraph}”</p>
              <p className="trilogy-sub">{trilogyMeta.subEpigraph}</p>
              <p className="trilogy-body">{trilogyMeta.coreTheme}</p>
              <p className="trilogy-quote"><em>{trilogyMeta.quote}</em></p>
            </div>
            <div className="trilogy-author-frame">
              <img src={trilogyMeta.portrait} alt="Aryan Ahad Ateeq — Author portrait" />
              <span>AUTHOR · ARYAN AHAD ATEEQ</span>
            </div>
          </div>

          <div className="books-grid">
            {books.map((book) => (
              <button
                key={book.title}
                className="book-card reveal"
                onClick={() => setSelectedBook(book)}
              >
                <div className="book-cover-wrap">
                  <img src={book.cover} alt={`${book.title} cover`} />
                </div>
                <div className="book-copy">
                  <div className="paper-meta">
                    <span>{book.number}</span>
                    <span>{book.tone}</span>
                  </div>
                  <h3>{book.title}</h3>
                  <span className="book-subtitle">{book.subtitle}</span>
                  <p>{book.logline}</p>
                  <span className="inspect-link">Read synopsis <Icon name="arrow" size={14} /></span>
                </div>
              </button>
            ))}
          </div>

          <div className="trilogy-aftermath reveal">
            <span className="column-label">AFTER THE STORY ENDS</span>
            <p>{trilogyMeta.aftermath}</p>
          </div>
        </section>

        {/* ROTATING QUOTES ARCHIVE */}
        <section className="quotes-vault section-frame reveal" aria-label="Favorite quotes">
          <div className="quotes-vault-head">
            <span className="eyebrow">PERSONAL ARCHIVE // {String(quoteIdx + 1).padStart(2, "0")} OF {quotes.length}</span>
            <div className="quotes-vault-nav">
              <button onClick={() => setQuoteIdx((c) => (c - 1 + quotes.length) % quotes.length)} aria-label="Previous quote">←</button>
              <button onClick={() => setQuoteIdx((c) => (c + 1) % quotes.length)} aria-label="Next quote">→</button>
            </div>
          </div>
          <blockquote key={quoteIdx} className="vault-quote">
            <p>“{activeQuote.text}”</p>
            {activeQuote.author && <cite>— {activeQuote.author}</cite>}
          </blockquote>
          <div className="quotes-chips">
            {quotes.map((q, i) => (
              <button
                key={q.text}
                className={i === quoteIdx ? "active" : ""}
                onClick={() => setQuoteIdx(i)}
                aria-label={`Show quote ${i + 1}`}
              />
            ))}
          </div>
        </section>

        {/* 08 / CONTACT */}
        <section id="contact" className="contact-section section-frame">
          <div className="contact-copy reveal">
            <span className="eyebrow">08 / CONTACT</span>
            <h2>Have a useful problem?</h2>
            <p>
              Send the context, the constraint, and what success should look like. I&apos;ll take it from there.
            </p>
            <div className="direct-contact">
              <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
              <button onClick={copyEmail}><Icon name="copy" size={15} /> {copied ? "Copied" : "Copy email"}</button>
            </div>
            <div className="social-grid">
              {socials.map((social) => (
                <a href={social.href} target="_blank" rel="noreferrer" key={social.label}>
                  <span>{social.short}</span><strong>{social.label}</strong><Icon name="chevron" size={15} />
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form reveal" onSubmit={submitContact}>
            <div className="form-terminal-bar"><span>new_message.compose</span><span>MAILTO</span></div>
            <label>
              <span>Name</span>
              <input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Your name" />
            </label>
            <label>
              <span>Email</span>
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@example.com" />
            </label>
            <label>
              <span>Message</span>
              <textarea required rows={6} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Project, role, collaboration, or a precise question…" />
            </label>
            <button className="button button-primary" type="submit">Open mail client <Icon name="arrow" /></button>
            <small>This form does not store data. It composes a message in your email client.</small>
          </form>
        </section>
      </main>

      <footer className="footer">
        <div><span>AAA / 106</span><strong>ARYAN AHAD ATEEQ</strong></div>
        <p>Software Engineering · Full-stack · Applied ML · Agentic AI · Author</p>
        <a href="#top">Back to top ↑</a>
      </footer>

      <MusicPlayer />

      {paletteOpen && (
        <div className="overlay" role="presentation" onMouseDown={() => setPaletteOpen(false)}>
          <div className="command-palette" role="dialog" aria-modal="true" aria-label="Quick jump" onMouseDown={(e) => e.stopPropagation()}>
            <div className="command-input-wrap">
              <Icon name="command" size={18} />
              <input autoFocus value={paletteQuery} onChange={(e) => setPaletteQuery(e.target.value)} placeholder="Navigate or open a profile…" />
              <button onClick={() => setPaletteOpen(false)} aria-label="Close"><kbd>ESC</kbd></button>
            </div>
            <div className="command-results">
              {filteredCommands.length ? filteredCommands.map((command, index) => (
                <button key={`${command.href}-${index}`} onClick={() => executeCommand(command.href)}>
                  <span>{command.group}</span><strong>{command.label}</strong><Icon name="arrow" size={14} />
                </button>
              )) : <p className="command-empty">No command matches “{paletteQuery}”.</p>}
            </div>
          </div>
        </div>
      )}

      {selectedResearch && (
        <div className="overlay research-overlay" role="presentation" onMouseDown={() => setSelectedResearch(null)}>
          <div className="research-modal" role="dialog" aria-modal="true" aria-label={selectedResearch.title} onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedResearch(null)} aria-label="Close paper preview"><Icon name="close" /></button>
            <div className="modal-paper"><img src={selectedResearch.image} alt={`First page of ${selectedResearch.title}`} /></div>
            <div className="modal-copy">
              <span className="eyebrow">{selectedResearch.index} / {selectedResearch.year}</span>
              <h2>{selectedResearch.title}</h2>
              <p>{selectedResearch.summary}</p>
              {selectedResearch.highlights && (
                <div className="modal-highlights">
                  {selectedResearch.highlights.map((h) => (
                    <div key={h.label}><span>{h.label}</span><strong>{h.value}</strong></div>
                  ))}
                </div>
              )}
              <div className="modal-detail"><span>Status</span><strong>{selectedResearch.status}</strong></div>
              <div className="modal-detail"><span>My role</span><strong>{selectedResearch.role}</strong></div>
              <div className="paper-methods">{selectedResearch.methods.map((method) => <span key={method}>{method}</span>)}</div>
              {selectedResearch.links && (
                <div className="link-row">
                  {selectedResearch.links.map((link) => (
                    <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
                      {link.label} <Icon name="external" size={14} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {selectedBook && (
        <div className="overlay research-overlay" role="presentation" onMouseDown={() => setSelectedBook(null)}>
          <div className="research-modal book-modal" role="dialog" aria-modal="true" aria-label={selectedBook.title} onMouseDown={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedBook(null)} aria-label="Close book synopsis"><Icon name="close" /></button>
            <div className="modal-paper book-modal-cover"><img src={selectedBook.cover} alt={`${selectedBook.title} cover`} /></div>
            <div className="modal-copy">
              <span className="eyebrow">{selectedBook.number} · {selectedBook.tone}</span>
              <h2>{selectedBook.title}</h2>
              <p className="book-modal-sub">{selectedBook.subtitle} — {selectedBook.theme}</p>
              <p className="book-modal-logline"><em>“{selectedBook.logline}”</em></p>
              {selectedBook.synopsis.map((para) => <p key={para}>{para}</p>)}
              <p className="book-modal-close"><strong>{selectedBook.closingLine}</strong></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
