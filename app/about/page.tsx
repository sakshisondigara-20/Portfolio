import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

const skillGroups = [
  {
    title: "Languages",
    items: ["JavaScript", "TypeScript", "Python", "C++", "SQL"],
  },
  {
    title: "Backend & Frameworks",
    items: [
      "Node.js",
      "NestJS",
      "Next.js",
      "React",
      "React Native",
      "Frappe/ERPNext",
      "REST APIs",
    ],
  },
  {
    title: "Databases & Infrastructure",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "ClickHouse",
      "Redis",
      "Docker",
      "NATS JetStream",
      "HAProxy",
      "Grafana",
    ],
  },
  {
    title: "AI, Automation & Systems",
    items: [
      "MCP",
      "LangChain",
      "Embeddings",
      "n8n custom nodes",
      "SMPP",
      "epoll",
      "pthreads",
    ],
  },
];

const contactRows = [
  {
    label: "Email",
    value: "sharveshsingh588@gmail.com",
    href: "mailto:sharveshsingh588@gmail.com",
  },
  {
    label: "GitHub",
    value: "/ss6239620",
    href: "https://github.com/ss6239620",
    external: true,
  },
  {
    label: "LinkedIn",
    value: "/in/sharvesh-singh-b507ba231",
    href: "https://linkedin.com/in/sharvesh-singh-b507ba231/",
    external: true,
  },
];

export const metadata: Metadata = {
  title: "About | Sharvesh Singh",
  description:
    "About Sharvesh Singh, a backend-leaning full-stack engineer building telecom, AI/code intelligence, automation, and CMS products.",
};

export default function AboutPage() {
  return (
    <main className="page-shell about-page">
      <Link className="back-link" href="/">
        <svg className="back-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
        BACK
      </Link>

      <div className="page-content">
        <h1 className="page-title">About</h1>

        <section className="story-section story-section--first">
          <h2>The short version</h2>
          <div className="story-copy">
            <p className="story-lead">
              I&apos;m Sharvesh, a backend-leaning full-stack engineer in Mumbai.
            </p>
            <p>
              I build systems where the backend has to hold up under real traffic
              and the interface still needs to feel clear, fast, and useful for
              the people operating it every day.
            </p>
          </div>
        </section>

        <div className="about-portrait" aria-hidden="true">
          <Image
            src="/name/sharvesh-silhouette.png"
            alt=""
            fill
            priority
            sizes="(max-width: 860px) calc(100vw - 40px), 800px"
          />
        </div>

        <section className="story-section">
          <h2>How I got here</h2>
          <div className="story-copy">
            <p className="story-lead">
              I learned by building products that could not stay theoretical.
            </p>
            <p>
              At Scalix, that meant leading a 5-member team on Scale2World and
              pushing an SMS API platform from 150 TPS to 5,878 sustained
              requests per second, with NATS JetStream workers, Redis rate
              limiting, HAProxy routing, ClickHouse analytics, and Grafana-backed
              monitoring holding the pieces together.
            </p>
            <p>
              The same thread runs through Introspect, where I built a
              tenant-scoped MCP context platform for AI clients, and through
              automation and CMS work across n8n, Frappe/ERPNext, Dytext, and
              Blend. I like the point where product constraints, data boundaries,
              and system performance all have to agree.
            </p>
            <p className="story-pull">
              The fun part is finding the bottleneck, making the system honest,
              and shipping the fix with an interface people can actually use.
            </p>
          </div>
        </section>

        <section className="story-section">
          <h2>Stack</h2>
          <div className="about-skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.items.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section">
          <h2>Off the clock</h2>
          <div className="story-copy">
            <ul className="interest-list">
              <li>
                <span>Chess.</span> I like the patience of it: quiet positions,
                delayed consequences, and the moment a small move changes the
                whole board.
              </li>
              <li>
                <span>Travel.</span> I enjoy stepping into new places, noticing
                how people move through them, and coming back with a slightly
                different sense of scale.
              </li>
              <li>
                <span>Watches.</span> I&apos;m into the craft of them: the
                engineering, the tiny details, and the way good design can live
                on your wrist without asking for attention.
              </li>
            </ul>
          </div>
        </section>

        <section className="story-section">
          <h2>Currently</h2>
          <div className="story-copy">
            <p>
              I&apos;m interested in teams building serious software with real
              scale, clear ownership, and enough product sense to care about the
              operator on the other side of the screen.
            </p>
            <p>If you&apos;re hiring or building something technical, reach out.</p>
            <div className="contact-row-list">
              {contactRows.map((row) => (
                <a
                  className="contact-row"
                  href={row.href}
                  key={row.label}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noreferrer" : undefined}
                >
                  <span className="contact-row__text">
                    <span className="contact-row__label">{row.label}</span>
                    <span className="contact-row__value">{row.value}</span>
                  </span>
                  <svg className="contact-row__arrow" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 7h10v10" />
                    <path d="M7 17 17 7" />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
