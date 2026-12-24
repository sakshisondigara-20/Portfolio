import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { activeProfile } from "./content";
import { FooterReveal } from "./footer-reveal";
import { projects } from "./work/projects";

type HeroStyle = CSSProperties & {
  "--hero-last-name": string;
  "--hero-title-font-size"?: string;
  "--hero-title-row-font-size"?: string;
  "--hero-title-top-scale"?: string;
  "--hero-title-row-scale"?: string;
  "--hero-title-left-width"?: string;
  "--hero-title-right-width"?: string;
  "--hero-portrait-flex"?: string;
  "--hero-portrait-height"?: string;
  "--hero-portrait-aspect"?: string;
  "--hero-title-font-size-tablet"?: string;
  "--hero-title-row-font-size-tablet"?: string;
  "--hero-title-grid-tablet"?: string;
  "--hero-title-font-size-mobile"?: string;
  "--hero-title-row-font-size-mobile"?: string;
  "--hero-title-grid-mobile"?: string;
  "--hero-portrait-height-mobile"?: string;
};

function FooterBody({
  footer,
  decorative = false,
}: {
  footer: (typeof activeProfile)["footer"];
  decorative?: boolean;
}) {
  return (
    <div className="footer__body">
      <div className="footer__brand">
        <nav className="footer__links" aria-label="Social links">
          {footer.socialLinks.map((link) => (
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
          src={footer.wordmark.src}
          alt={decorative ? "" : footer.wordmark.alt}
          width={footer.wordmark.width}
          height={footer.wordmark.height}
        />
      </div>

      <div className="footer__actions">
        {footer.actions.map((action) => (
          <a
            className={`footer__button footer__button--${action.variant ?? "outline"}`}
            href={action.href}
            key={action.label}
            target={action.external ? "_blank" : undefined}
            rel={action.external ? "noreferrer" : undefined}
          >
            {action.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const profile = activeProfile;
  const heroLayout = profile.hero.layout;
  const heroStyle: HeroStyle = {
    "--hero-last-name": JSON.stringify(profile.hero.lastName.full),
    "--hero-title-font-size": heroLayout?.titleFontSize,
    "--hero-title-row-font-size": heroLayout?.titleRowFontSize,
    "--hero-title-top-scale": heroLayout?.titleTopScale,
    "--hero-title-row-scale": heroLayout?.titleRowScale,
    "--hero-title-left-width": heroLayout?.titleLeftWidth,
    "--hero-title-right-width": heroLayout?.titleRightWidth,
    "--hero-portrait-flex": heroLayout?.portraitFlex,
    "--hero-portrait-height": heroLayout?.portraitHeight,
    "--hero-portrait-aspect": heroLayout?.portraitAspect,
    "--hero-title-font-size-tablet": heroLayout?.tabletTitleFontSize,
    "--hero-title-row-font-size-tablet": heroLayout?.tabletTitleRowFontSize,
    "--hero-title-grid-tablet": heroLayout?.tabletTitleGrid,
    "--hero-title-font-size-mobile": heroLayout?.mobileTitleFontSize,
    "--hero-title-row-font-size-mobile": heroLayout?.mobileTitleRowFontSize,
    "--hero-title-grid-mobile": heroLayout?.mobileTitleGrid,
    "--hero-portrait-height-mobile": heroLayout?.mobilePortraitHeight,
  };

  return (
    <main className={`portfolio portfolio--${profile.id}`}>
      <section className="hero" aria-labelledby="hero-title" style={heroStyle}>
        <div className="hero__background" aria-hidden="true">
          <span className="hero__grain" />
        </div>

        <div className="hero__stack">
          {profile.hero.intro ? (
            <p className="hero__intro">{profile.hero.intro}</p>
          ) : null}
          <h1 id="hero-title" className="hero__title" aria-label={profile.name}>
            <span className="hero__title-mask hero__title-mask--top">
              <span className="hero__title-line hero__title-line--top">
                {profile.hero.firstName}
              </span>
            </span>
            <span className="hero__title-mask hero__title-mask--row">
              <span className="hero__title-row">
                <span className="hero__title-side hero__title-side--left">
                  {profile.hero.lastName.left}
                </span>
                <a
                  href="/about"
                  className="hero__portrait"
                  aria-label={`Read about ${profile.name}`}
                  data-cursor-label={profile.hero.portraitCursorLabel}
                >
                  <span className="hero__portrait-zoom" aria-hidden="true">
                    <Image
                      className="hero__portrait-image"
                      src={profile.hero.portrait.src}
                      alt={profile.hero.portrait.alt}
                      fill
                      priority
                      sizes="(max-width: 620px) 42vw, 34vw"
                      style={
                        profile.hero.portrait.objectPosition
                          ? { objectPosition: profile.hero.portrait.objectPosition }
                          : undefined
                      }
                    />
                  </span>
                </a>
                <span className="hero__title-side hero__title-side--right">
                  {profile.hero.lastName.right}
                </span>
              </span>
            </span>
          </h1>

          <nav className="hero__nav" aria-label="Primary navigation">
            {profile.navLinks.map((link) => (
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
              {profile.hero.tagline.split("\n").map((line, index) => (
                <span key={line}>
                  {index > 0 ? <br /> : null}
                  {line}
                </span>
              ))}
            </p>
            {profile.hero.focus ? (
              <p className="hero__focus">{profile.hero.focus}</p>
            ) : null}
          </div>
        </div>
        <span className="hero__curtain" aria-hidden="true" />
      </section>

      <section id="work" className="section section--work">
        <div className="section__heading">
          <h2>
            {profile.work.headingLines.map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </h2>
          <p>
            {profile.work.intro.split("\n").map((line, index) => (
              <span key={line}>
                {index > 0 ? <br /> : null}
                {line}
              </span>
            ))}
          </p>
        </div>

        <div className="project-list">
          {projects.map((project) => (
            <article className={`project-card project-card--${project.tone}`} key={project.title}>
              <Link
                className="project-card__link"
                href={`/work/${project.slug}`}
                data-cursor-label={project.cta}
              >
                <div className="project-card__media">
                  <Image
                    className="project-card__image"
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 900px) calc(100vw - 2rem), 32vw"
                  />
                </div>
                <div className="project-card__content">
                  <h3 className="project-card__name">{project.title}</h3>
                  <p className="project-card__headline">{project.headline}</p>
                  <p className="project-card__summary">{project.description}</p>
                  <div className="project-card__tags" aria-label={`${project.title} technologies`}>
                    {project.tags.map((item, index) => (
                      <span className="project-card__tag" key={item}>
                        {index > 0 ? <span className="project-card__dot" aria-hidden="true" /> : null}
                        {item}
                      </span>
                    ))}
                  </div>
                  <div className="project-card__bottom">
                    <div className="project-card__metrics">
                      {project.metrics.map((metric) => (
                        <div className="project-card__stat" key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                          {metric.note ? (
                            <small className="project-card__stat-note">{metric.note}</small>
                          ) : null}
                        </div>
                      ))}
                    </div>
                    <span className="project-card__cta">
                      SEE MORE
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M7 7h10v10" />
                        <path d="M7 17 17 7" />
                      </svg>
                    </span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id="experience" className="section section--split">
        <h2>EXPERIENCE</h2>
        <div className="timeline">
          {profile.experience.map((item) => (
            <article className="timeline__item" key={item.company}>
              <div className="timeline__content">
                <div className="timeline__heading">
                  <h3>{item.company}</h3>
                  <span>{item.period}</span>
                </div>
                <p className="timeline__role">{item.role}</p>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {profile.closing.items.map((item) => (
        <section
          key={item.eyebrow}
          id={item.eyebrow.toLowerCase()}
          className="section section--split"
          aria-labelledby={`${item.eyebrow.toLowerCase()}-heading`}
        >
          <h2 id={`${item.eyebrow.toLowerCase()}-heading`}>{item.eyebrow}</h2>
          <div className="timeline">
            {(item.entries ?? [{ title: item.title ?? "", detail: item.body }]).map((entry) => (
              <article className="timeline__item" key={entry.title}>
                <div className="timeline__heading">
                  <h3>{entry.title}</h3>
                  {entry.period ? <span>{entry.period}</span> : null}
                </div>
                {entry.detail ? (
                  <p>
                    {entry.href ? (
                      <a href={entry.href} target="_blank" rel="noreferrer">
                        {entry.detail}
                      </a>
                    ) : (
                      entry.detail
                    )}
                    {entry.note ? `. ${entry.note}` : null}
                  </p>
                ) : null}
              </article>
            ))}
          </div>
        </section>
      ))}

      <footer id="contact" className="footer" aria-label={profile.footer.ariaLabel}>
        <div className="footer__background" aria-hidden="true" />
        <FooterReveal invert={<FooterBody footer={profile.footer} decorative />}>
          <FooterBody footer={profile.footer} />
        </FooterReveal>
      </footer>
    </main>
  );
}
