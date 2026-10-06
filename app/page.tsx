import Image from "next/image";
import CursorEffects from "./cursor-effects";

const navLinks = [
  { label: "ABOUT", href: "#about" },
  { label: "CONTACT ME", href: "#contact" },
  { label: "RESUME", href: "#experience" },
];

const projects = [
  {
    title: "PORTFOLIO",
    headline: "A cinematic landing page built with Next.js",
    description:
      "A bold first fold with oversized typography, responsive motion, and a visual system ready for real work samples.",
    meta: ["NEXT.JS", "RESPONSIVE UI"],
  },
  {
    title: "DASHBOARD",
    headline: "Clean product surfaces for complex workflows",
    description:
      "Focused layouts, clear hierarchy, and interaction states designed for fast scanning and daily use.",
    meta: ["REACT", "UX SYSTEMS"],
  },
  {
    title: "WEB APP",
    headline: "Fast interfaces with polished front-end details",
    description:
      "Reusable sections, strong spacing, and small motion touches that make a page feel deliberate.",
    meta: ["TYPESCRIPT", "ANIMATION"],
  },
];

const experience = [
  {
    role: "Next.js Developer",
    period: "2026",
    description:
      "Building polished, responsive web experiences with React, TypeScript, and modern front-end tooling.",
  },
  {
    role: "Frontend Engineer",
    period: "2025",
    description:
      "Creating component-driven interfaces with performance, accessibility, and visual craft in mind.",
  },
];

export default function Home() {
  return (
    <main className="portfolio">
      <CursorEffects />

      <section className="hero" aria-labelledby="hero-title">
        <div className="hero__background" aria-hidden="true">
          <span className="hero__grain" />
          <span className="hero__flare hero__flare--left" />
          <span className="hero__flare hero__flare--right" />
        </div>

        <div className="hero__stack">
          <h1 id="hero-title" className="hero__title" aria-label="Sharvesh Singh">
            <span className="hero__title-line hero__title-line--top">
              SHARVESH
            </span>
            <span className="hero__title-row">
              <span className="hero__title-side hero__title-side--left">SIN</span>
              <a
                href="#about"
                className="hero__portrait"
                aria-label="Read about Sharvesh Singh"
                data-cursor-label="FIND OUT"
              >
                <span className="hero__portrait-zoom" aria-hidden="true">
                  <Image
                    className="hero__portrait-image"
                    src="/name/sharvesh-silhouette.png"
                    alt=""
                    fill
                    priority
                    sizes="(max-width: 620px) 100vw, 34vw"
                  />
                </span>
              </a>
              <span className="hero__title-side hero__title-side--right">GH</span>
            </span>
          </h1>

          <nav className="hero__nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a key={link.label} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <p className="hero__copy">
          I&apos;m a Next.js developer, crafting effortless web experiences
          across frontend and product with clean interactions.
        </p>
      </section>

      <section id="about" className="section section--intro">
        <p className="section__eyebrow">ABOUT</p>
        <div className="section__body">
          <h2>I build interfaces that feel sharp, calm, and easy to use.</h2>
          <p>
            This homepage is set up as a strong first impression for a developer
            portfolio: cinematic on entry, structured below, and ready for your
            real project details, resume, and contact links.
          </p>
        </div>
      </section>

      <section id="work" className="section section--work">
        <div className="section__heading">
          <h2>
            FEATURED
            <br />
            WORK
          </h2>
          <p>
            Selected placeholders for the projects you can swap in once your case
            studies are ready.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div className="project-card__media" aria-hidden="true">
                <span />
              </div>
              <div className="project-card__content">
                <p className="project-card__title">{project.title}</p>
                <div>
                  <h3>{project.headline}</h3>
                  <p>{project.description}</p>
                </div>
                <div className="project-card__footer">
                  <div>
                    {project.meta.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <a href="#contact">SEE MORE</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section section--split">
        <h2>EXPERIENCE</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline__item" key={item.role}>
              <div>
                <h3>{item.role}</h3>
                <p>{item.description}</p>
              </div>
              <span>{item.period}</span>
            </article>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer">
        <p>Available for thoughtful web projects.</p>
        <div>
          <a href="mailto:hello@example.com">EMAIL</a>
          <a href="https://www.linkedin.com" target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a href="https://github.com" target="_blank" rel="noreferrer">
            GITHUB
          </a>
        </div>
      </footer>
    </main>
  );
}
