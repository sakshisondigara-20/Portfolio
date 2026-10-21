import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { activeProfile } from "../content";
import { skillIcons } from "../skill-icons";

const { about } = activeProfile;

export const metadata: Metadata = {
  title: about.metadata.title,
  description: about.metadata.description,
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
        <h1 className="page-title">{about.title}</h1>

        <section className="story-section story-section--first">
          <h2>{about.shortVersion.heading}</h2>
          <div className="story-copy">
            <p className="story-lead">{about.shortVersion.lead}</p>
            {about.shortVersion.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <div className="about-portrait" aria-hidden="true">
          <Image
            src={about.portrait.src}
            alt={about.portrait.alt}
            fill
            priority
            sizes="(max-width: 860px) calc(100vw - 40px), 800px"
          />
        </div>

        <section className="story-section">
          <h2>{about.story.heading}</h2>
          <div className="story-copy">
            <p className="story-lead">{about.story.lead}</p>
            {about.story.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {about.story.pull ? (
              <p className="story-pull">{about.story.pull}</p>
            ) : null}
          </div>
        </section>

        <section className="story-section">
          <h2>{about.skillsHeading}</h2>
          <div className="about-skill-grid">
            {about.skillGroups.map((group) => (
              <article className="skill-group" key={group.title}>
                <h3>{group.title}</h3>
                <div>
                  {group.items.map((item) => {
                    const icon = skillIcons[item];

                    return (
                      <span key={item}>
                        {icon ? (
                          <svg className="skill-group__logo" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d={icon.path}
                              fill={icon.hex === "000000" ? "currentColor" : `#${icon.hex}`}
                            />
                          </svg>
                        ) : null}
                        {item}
                      </span>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section">
          <h2>{about.interests.heading}</h2>
          <div className="story-copy">
            <ul className="interest-list">
              {about.interests.items.map((item) => (
                <li key={item.label}>
                  <span>{item.label}</span> {item.text}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="story-section">
          <h2>{about.currently.heading}</h2>
          <div className="story-copy">
            {about.currently.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <div className="contact-row-list">
              {about.currently.contactRows.map((row) => (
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
