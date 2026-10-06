import Image from "next/image";
import CursorEffects from "./cursor-effects";

const linkedInUrl = "https://linkedin.com/in/sharvesh-singh-b507ba231/";

const navLinks = [
  { label: "ABOUT", href: "/about" },
  { label: "CONTACT ME", href: "/contact" },
  { label: "RESUME", href: "/sharvesh-resume.pdf", external: true },
];

const projects = [
  {
    title: "Scale2World",
    href: "https://www.scale2world.com/",
    tone: "telecom",
    image: "/projects/scale2world.png",
    headline: "Scaled an SMS API platform from 150 TPS to 5,878 sustained req/s",
    description:
      "Led a 5-member team across NATS JetStream workers, Redis rate limiting, HAProxy routing, SMPP/HTTP gateways, ClickHouse analytics, and Grafana-backed monitoring.",
    metrics: [
      { value: "6,800", label: "PEAK REQ/S" },
      { value: "344MS", label: "P99 LATENCY" },
    ],
    tags: ["NATS JETSTREAM", "REDIS", "HAPROXY", "CLICKHOUSE"],
    cta: "VISIT",
  },
  {
    title: "PMS EASY",
    href: "https://pmseasy.in/",
    tone: "operations",
    image: "/projects/pms-easy.png",
    headline: "End-to-end property operations with OTA booking and live inventory sync",
    description:
      "Built availability workflows that automate multi-channel reservations and reduce manual operations across booking, inventory, and property-management flows.",
    metrics: [
      { value: "OTA", label: "BOOKING FLOWS" },
      { value: "LIVE", label: "INVENTORY SYNC" },
    ],
    tags: ["REACT", "WORKFLOWS", "BOOKING", "OPS"],
    cta: "VISIT",
  },
  {
    title: "Introspect",
    href: "/contact",
    tone: "intelligence",
    image: "/projects/introspect.webp",
    headline: "Tenant-scoped MCP context platform for startup code intelligence",
    description:
      "Built an MCP server that authenticates AI clients per startup, unifies SQL/NoSQL/repository context, and exposes strict startupId-scoped analytics, relationship, and codebase tools.",
    metrics: [
      { value: "26+", label: "CONTEXT TOOLS" },
      { value: "4", label: "DATA SOURCES" },
    ],
    tags: ["MCP", "NEXT.JS", "NODE.JS", "EMBEDDINGS"],
    cta: "DISCUSS",
  },
  {
    title: "Crypt-Server",
    href: "https://github.com/ss6239620/multi-orm",
    tone: "systems",
    image: "/projects/crypt-server.webp",
    headline: "C++ Linux HTTP/1.1 server with reusable database infrastructure",
    description:
      "Implemented epoll LT/ET modes, Reactor/Proactor flows, pthread workers, keep-alive timers, mmap/writev static responses, rotating logs, and RAII-managed MySQL pooling.",
    metrics: [
      { value: "HTTP/1.1", label: "SERVER CORE" },
      { value: "MULTI-ORM", label: "DB LAYER" },
    ],
    tags: ["C++", "EPOLL", "PTHREADS", "MYSQL"],
    cta: "VIEW CODE",
  },
];

const experience = [
  {
    company: "Scalix Enterprise Solution LLP",
    period: "Jul 2025 - Present",
    role: "Full-stack Developer",
    description:
      "Building high-throughput telecom, CMS, AI assistant, and automation products across backend systems, dashboards, APIs, analytics, and operational tooling.",
    highlights: ["Scale2World", "Dytext CMS", "Blend AI assistant", "n8n custom node"],
  },
  {
    company: "Aspiring Celebrations Pvt. Ltd.",
    period: "Jul 2024 - Jan 2025",
    role: "Web Development Intern",
    description:
      "Built PMS EASY for property operations, bringing booking, availability, OTA workflows, and live inventory sync into a clearer web platform.",
    highlights: ["PMS EASY", "PHP", "phpMyAdmin", "OTA workflows"],
  },
  {
    company: "ShubhChintak Technology",
    period: "Jun 2023 - Jan 2024",
    role: "React Native Intern",
    description:
      "Worked on the UI layer of a mobile application in React Native, shaping reusable screens and interaction patterns for account and transaction flows.",
    highlights: ["React Native", "Redux.js", "Mobile UI", "Reusable screens"],
  },
];

const contactLinks = [
  { label: "LINKEDIN", href: linkedInUrl, external: true },
  { label: "GITHUB", href: "https://github.com/ss6239620", external: true },
  { label: "EMAIL", href: "mailto:sharveshsingh588@gmail.com" },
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
          <p className="hero__intro">Hi, I&apos;m</p>
          <h1 id="hero-title" className="hero__title" aria-label="Sharvesh Singh">
            <span className="hero__title-mask hero__title-mask--top">
              <span className="hero__title-line hero__title-line--top">
                SHARVESH
              </span>
            </span>
            <span className="hero__title-mask hero__title-mask--row">
              <span className="hero__title-row">
                <span className="hero__title-side hero__title-side--left">SIN</span>
                <a
                  href="/about"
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
                      sizes="(max-width: 620px) 42vw, 34vw"
                    />
                  </span>
                </a>
                <span className="hero__title-side hero__title-side--right">GH</span>
              </span>
            </span>
          </h1>

          <nav className="hero__nav" aria-label="Primary navigation">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? "_blank" : undefined}
                rel={link.external ? "noreferrer" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hero__bottom">
          <div className="hero__copy-mask">
            <p className="hero__copy">
              Backend-leaning full-stack engineer building high-throughput telecom,
              AI/code intelligence, automation, and CMS products.
            </p>
          </div>
        </div>
        <span className="hero__curtain" aria-hidden="true" />
      </section>

      <section id="work" className="section section--work">
        <div className="section__heading">
          <h2>
            FEATURED
            <br />
            WORK
          </h2>
          <p>
           Good System gets out of the way — functional, intentional, and built
            around real people. Here is how I approached each project below.
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card project-card--${project.tone}`} key={project.title}>
              <a
                className="project-card__link"
                href={project.href}
                target={project.href.startsWith("http") ? "_blank" : undefined}
                rel={project.href.startsWith("http") ? "noreferrer" : undefined}
                data-cursor-label={project.cta}
              >
                <div className="project-card__media" aria-hidden="true">
                  <Image
                    className="project-card__image"
                    src={project.image}
                    alt=""
                    fill
                    sizes="(max-width: 900px) calc(100vw - 2rem), 38vw"
                  />
                  <span className="project-card__media-vignette" />
                </div>
                <div className="project-card__content">
                  <div className="project-card__top">
                    <p className="project-card__title">{project.title}</p>
                    <div className="project-card__textgroup">
                      <h3>{project.headline}</h3>
                      <p>{project.description}</p>
                    </div>
                  </div>
                  <div className="project-card__bottom">
                    <div className="project-card__metrics">
                      {project.metrics.map((metric) => (
                        <div className="project-card__stat" key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="project-card__tags" aria-label={`${project.title} technologies`}>
                      {project.tags.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                    <span className="project-card__cta">
                      {project.cta}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section section--split">
        <h2>EXPERIENCE</h2>
        <div className="timeline">
          {experience.map((item) => (
            <article className="timeline__item" key={item.company}>
              <div className="timeline__content">
                <div className="timeline__heading">
                  <h3>{item.company}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="timeline__role">{item.role}</p>
                <p>{item.description}</p>
                <div className="timeline__chips">
                  {item.highlights.map((highlight) => (
                    <span key={highlight}>{highlight}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="section section--closing" aria-label="Education and awards">
        <article>
          <p className="section__eyebrow">EDUCATION</p>
          <h2>B.E. in Computer Science</h2>
          <p>
            Vidyavardhini&apos;s College of Engineering and Technology, May 2025.
            GPA: 9.201 / 10.00.
          </p>
        </article>
        <article>
          <p className="section__eyebrow">AWARDS</p>
          <h2>Built under pressure, shipped in public.</h2>
          <p>
            Winner of Kriyeta 3.0 at AITR Indore for a healthcare app and 1st
            runner-up at VCET for a multi-social-media management app.
          </p>
        </article>
      </section>

      <footer id="contact" className="footer" aria-label="Hire Sharvesh">
        <div className="footer__background" aria-hidden="true" />

        <div className="footer__body">
          <div className="footer__brand">
            <nav className="footer__links" aria-label="Social links">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noreferrer" : undefined}
                >
                  {link.label}
                </a>
              ))}
            </nav>
            <Image
              className="footer__wordmark"
              src="/hire-me.svg"
              alt="HIRE ME"
              width={608}
              height={106}
            />
          </div>

          <div className="footer__actions">
            <a
              className="footer__button footer__button--solid"
              href="/sharvesh-resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              RESUME
            </a>
            <a className="footer__button footer__button--outline" href="/contact">
              CONTACT ME
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
