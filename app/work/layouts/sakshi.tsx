import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../content";
import { StudyIndex, type StudyIndexItem } from "./study-index";

const SCALE2WORLD_SLUG = "omnichannel-communication-platform";

type StudyCard = {
  title: string;
  body: string;
};

type StudySection = {
  id: string;
  label: string;
  kicker: string;
  title: string;
  body: string[];
  cards?: StudyCard[];
  columns?: 2 | 3;
  stats?: Array<{ value: string; label: string }>;
};

const scale2WorldStats = [
  { value: "5,878", label: "Sustained req/s" },
  { value: "344 ms", label: "P99 latency" },
  { value: "6,800", label: "Peak req/s" },
  { value: "6,800", label: "Peak users" },
];

const scale2WorldMeta = [
  { label: "Role", value: "UI/UX Designer" },
  { label: "Timeline", value: "Sept 2025 – Present" },
  { label: "Tools", value: "Figma, FigJam, Affinity" },
  { label: "Platform", value: "Web app and dashboard" },
];

const scale2WorldSections: StudySection[] = [
  {
    id: "overview",
    label: "Overview",
    kicker: "01  Overview",
    title: "Turning complex messaging systems into a product people can actually operate",
    body: [
      "Product design for a CPaaS platform spanning UX research, user flows, and interactive prototyping. The project extended across the brand identity, the web UI, and a design system, so product and brand touchpoints stay consistent.",
    ],
  },
  {
    id: "problem",
    label: "Problem",
    kicker: "02  Problem",
    title: "One product, many audiences, fewer decisions",
    body: [
      "The same product has to serve people setting up messaging, people running it, and people checking that it is healthy. The work was to make those jobs readable without putting every control on the first screen.",
    ],
    columns: 3,
    cards: [
      {
        title: "Information hierarchy",
        body: "Put the next decision above the supporting detail, so a screen can be scanned before it is studied.",
      },
      {
        title: "Provider complexity",
        body: "Keep channels, routes, and provider choices available without making them the opening of every view.",
      },
      {
        title: "Operator trust",
        body: "Show status, throughput, and delivery in a form that can be checked at a glance.",
      },
    ],
  },
  {
    id: "role-process",
    label: "Role & process",
    kicker: "03  Role & process",
    title: "Mapping what the product actually was before designing it",
    body: [
      "The process started with the existing surfaces and the people moving through them, then moved into flows, wireframes, and prototypes.",
    ],
    columns: 2,
    cards: [
      {
        title: "Research and audit",
        body: "Review the product and brand surfaces that already existed before drawing new ones.",
      },
      {
        title: "Product surfaces",
        body: "Separate the marketing site, the product UI, and the identity so each one has a clear job.",
      },
      {
        title: "User journeys",
        body: "Follow the paths for setting up messaging, running a campaign, and checking the result.",
      },
      {
        title: "Design decisions",
        body: "Turn those paths into interface structure, wireframes, and an interactive prototype.",
      },
    ],
  },
  {
    id: "product-identity",
    label: "Product and identity",
    kicker: "04  Product and identity",
    title: "Four surfaces that define the product",
    body: [
      "The platform had to read as one product across the interface, the system around it, the brand, and the rules that hold them together.",
    ],
    columns: 2,
    cards: [
      {
        title: "Product",
        body: "The interface people use to run messaging day to day.",
      },
      {
        title: "Platform",
        body: "Campaigns, channels, and delivery treated as one system.",
      },
      {
        title: "Brand",
        body: "The identity that carries the product outside the app.",
      },
      {
        title: "Design system",
        body: "Shared rules so later screens do not drift apart.",
      },
    ],
  },
  {
    id: "impact",
    label: "Impact",
    kicker: "05  Impact",
    title: "A product that stays readable while the system is under load",
    body: [
      "The interface had to stay legible around the traffic this platform actually moves.",
    ],
    stats: [
      { value: "5,878", label: "Sustained req/s" },
      { value: "344 ms", label: "P99 latency" },
      { value: "6,800", label: "Peak req/s" },
    ],
  },
  {
    id: "visual-system",
    label: "Visual system",
    kicker: "06  Visual system",
    title: "One system, built from a few strong parts",
    body: [
      "Type, color, layout, and components stay in a small set so the product and the brand can share them.",
    ],
    columns: 2,
    cards: [
      {
        title: "Type",
        body: "One family, with a clear step between a label and a number.",
      },
      {
        title: "Color",
        body: "A quiet ground, dark text, and color reserved for status.",
      },
      {
        title: "Layout",
        body: "Wide screens that still have a single place to look first.",
      },
      {
        title: "Components",
        body: "Cards, tables, and actions reused instead of redrawn per screen.",
      },
    ],
  },
  {
    id: "design-system",
    label: "Design system",
    kicker: "07  Design system",
    title: "Data, operator, and system, each getting a clearer treatment",
    body: [
      "Numbers, the person reading them, and the state of the system each get their own treatment, so a dense operations screen can still be scanned.",
    ],
  },
  {
    id: "principles",
    label: "Principles",
    kicker: "08  Principles",
    title: "Carrying the same visual logic across product and brand",
    body: [
      "A screen inside the product and a page outside it use the same hierarchy, so they feel like one system rather than two designs that happen to share a name.",
    ],
  },
  {
    id: "foundations",
    label: "Foundations",
    kicker: "09  Foundations",
    title: "The pieces the rest of the system is built on",
    body: [
      "Spacing, type, and the core components are the parts later screens reuse. The case study treats them as the base, not as decoration added at the end.",
    ],
  },
  {
    id: "outcome",
    label: "Outcome",
    kicker: "10  Outcome",
    title: "A clearer product, and a system that can keep going",
    body: [
      "The outcome is a CPaaS product experience with a visual identity and a design system that can extend across the web UI and the product touchpoints.",
    ],
  },
];

function BackLink() {
  return (
    <Link className="sakshi-study__back" href="/#work">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M19 12H5" />
        <path d="m12 19-7-7 7-7" />
      </svg>
      Back
    </Link>
  );
}

function ComingSoon({ project }: { project: Project }) {
  return (
    <main className="sakshi-study">
      <div className="sakshi-study__frame">
        <BackLink />
        <div className="sakshi-study__soon">
          <p>Case study</p>
          <h1>{project.title}</h1>
          <p>Coming soon.</p>
        </div>
      </div>
    </main>
  );
}

function Scale2WorldStudy() {
  const index: StudyIndexItem[] = scale2WorldSections.map((section) => ({
    id: section.id,
    label: section.label,
  }));

  return (
    <main className="sakshi-study">
      <article className="sakshi-study__frame">
        <BackLink />

        <header className="sakshi-study__masthead">
          <div>
            <p className="sakshi-study__eyebrow">Product design for a CPaaS platform</p>
            <h1>Omnichannel Communication Platform</h1>
            <p>
              Product design for a CPaaS platform spanning UX research, user flows, and
              interactive prototyping. The work covers brand identity, web UI, and a design
              system for a consistent experience across product and brand touchpoints.
            </p>
          </div>
          <dl>
            {scale2WorldMeta.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="sakshi-study__impact" aria-label="Impact">
          <p>Impact</p>
          <div>
            {scale2WorldStats.map((stat) => (
              <p key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </p>
            ))}
          </div>
        </section>

        <figure className="sakshi-study__hero">
          <Image
            src="/projects/scale2world.png"
            alt="Scale2World communication platform interface"
            width={1823}
            height={861}
            priority
          />
        </figure>

        <div className="sakshi-study__layout">
          <StudyIndex items={index} />
          <div className="sakshi-study__sections">
            {scale2WorldSections.map((section) => (
              <section id={section.id} key={section.id}>
                <p>{section.kicker}</p>
                <h2>{section.title}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {section.cards ? (
                  <div
                    className={`sakshi-study__cards sakshi-study__cards--${section.columns ?? 3}`}
                  >
                    {section.cards.map((card) => (
                      <article key={card.title}>
                        <h3>{card.title}</h3>
                        <p>{card.body}</p>
                      </article>
                    ))}
                  </div>
                ) : null}
                {section.stats ? (
                  <div className="sakshi-study__inline-stats">
                    {section.stats.map((stat) => (
                      <p key={stat.label}>
                        <strong>{stat.value}</strong>
                        <span>{stat.label}</span>
                      </p>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </div>

        <p className="sakshi-study__mark">Scalix</p>
      </article>
    </main>
  );
}

export function SakshiStudy({ project }: { project: Project }) {
  if (project.slug === SCALE2WORLD_SLUG) {
    return <Scale2WorldStudy />;
  }

  return <ComingSoon project={project} />;
}
