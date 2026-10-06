import type { Metadata } from "next";
import Link from "next/link";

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
  {
    label: "Resume",
    value: "sharvesh-resume.pdf",
    href: "/sharvesh-resume.pdf",
    external: true,
  },
];

export const metadata: Metadata = {
  title: "Contact | Sharvesh Singh",
  description:
    "Contact Sharvesh Singh for backend-heavy full-stack engineering, automation, telecom, and AI/code intelligence work.",
};

export default function ContactPage() {
  return (
    <main className="page-shell contact-page">
      <Link className="back-link" href="/">
        <svg className="back-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
        BACK
      </Link>

      <section className="contact-card" aria-labelledby="contact-title">
        <h1 id="contact-title" className="contact-title">
          <span>Let&apos;s</span>
          <span>Talk.</span>
        </h1>
        <p>
          Got a role, a technical problem, or a product that needs a backend with
          some nerve? Email is the fastest way in.
        </p>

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
      </section>
    </main>
  );
}
