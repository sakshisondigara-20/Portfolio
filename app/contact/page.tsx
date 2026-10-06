import type { Metadata } from "next";
import Link from "next/link";
import { activeProfile } from "../content";

const { contact } = activeProfile;

export const metadata: Metadata = {
  title: contact.metadata.title,
  description: contact.metadata.description,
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
          {contact.titleLines.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </h1>
        <p>{contact.intro}</p>

        <div className="contact-row-list">
          {contact.rows.map((row) => (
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
