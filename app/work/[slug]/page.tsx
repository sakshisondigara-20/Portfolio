import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { activeProfile } from "../../content";
import { getNextProject, getProject, projects } from "../projects";

type WorkPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export const dynamicParams = false;

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 7h10v10" />
      <path d="M7 17 17 7" />
    </svg>
  );
}

export function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return {
      title: `Project | ${activeProfile.name}`,
    };
  }

  return {
    title: `${project.title} | ${activeProfile.name}`,
    description: project.headline,
  };
}

export default async function WorkProjectPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.slug);
  const detailTitleLines = project.detailTitleLines ?? [project.title];
  const metaItems = [
    { label: "Role", value: project.role },
    { label: "Period", value: project.period },
    { label: "Type", value: project.type },
    { label: "Stack", value: project.tags.slice(0, 4).join(", ") },
  ];

  return (
    <main className={`page-shell work-detail-page work-detail-page--${project.tone}`}>
      <Link className="back-link" href="/#work">
        <svg className="back-arrow" viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 7h10v10" />
          <path d="M7 17 17 7" />
        </svg>
        BACK
      </Link>

      <article className="work-detail">
        <header className="work-detail__masthead">
          <p className="work-detail__eyebrow">CASE STUDY</p>
          <h1 aria-label={project.title}>
            {detailTitleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p>{project.summary}</p>
        </header>

        <div className="work-detail__hero" aria-label={`${project.title} preview`}>
          <Image
            className="work-detail__hero-image"
            src={project.image}
            alt={project.imageAlt}
            fill
            priority
            sizes="(max-width: 900px) calc(100vw - 2rem), 92vw"
          />
          <span className="work-detail__hero-sheen" aria-hidden="true" />
        </div>

        <section className="work-detail__meta" aria-label={`${project.title} project details`}>
          {metaItems.map((item) => (
            <div className="work-detail__meta-item" key={item.label}>
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </section>

        <div className="work-detail__body">
          <section className="work-section work-section--metrics">
            <h2>Snapshot</h2>
            <div className="work-section__copy">
              <div className="work-metrics">
                {project.metrics.map((metric) => (
                  <div className="work-metric" key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {project.sections.map((section) => (
            <section className="work-section" key={section.title}>
              <h2>{section.title}</h2>
              <div className="work-section__copy">
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.bullets ? (
                  <ul>
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </section>
          ))}

          <section className="work-section">
            <h2>Links</h2>
            <div className="work-link-list">
              {project.links.map((link) =>
                link.external ? (
                  <a
                    className="work-link"
                    href={link.href}
                    key={link.label}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span>{link.label}</span>
                    <ArrowIcon />
                  </a>
                ) : (
                  <Link className="work-link" href={link.href} key={link.label}>
                    <span>{link.label}</span>
                    <ArrowIcon />
                  </Link>
                ),
              )}
            </div>
          </section>

          <nav className="work-detail__pager" aria-label="Project navigation">
            <Link href="/#work">ALL WORK</Link>
            <Link href={`/work/${nextProject.slug}`}>NEXT: {nextProject.title}</Link>
          </nav>
        </div>
      </article>
    </main>
  );
}
