import Image from "next/image";
import Link from "next/link";
import type { Project } from "../../content";
import { StudyIndex, type StudyIndexItem } from "./study-index";

const OMNICHANNEL_SLUG = "omnichannel-communication-platform";
const GARAGE_SLUG = "garageos";
const SCALIX_SLUG = "scalix-enterprises";

type MetaItem = { label: string; value: string };
type ImpactItem = { value: string; label: string };
type CardItem = { title: string; body: string };
type FlowItem = { title: string; body: string };

const omnichannelIndex: StudyIndexItem[] = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "ecosystem", label: "Product Ecosystem" },
  { id: "architecture", label: "Information Architecture" },
  { id: "flows", label: "Key Flows" },
  { id: "wireframes", label: "Wireframes" },
  { id: "design-system", label: "Design System" },
  { id: "product-ui", label: "Product UI" },
  { id: "brand", label: "Brand & Website" },
];

const omnichannelImpact: ImpactItem[] = [
  { value: "7", label: "Channels Unified" },
  { value: "4", label: "Core Flows Designed" },
  { value: "1", label: "Design System" },
  { value: "3", label: "Deliverables" },
];

const omnichannelMeta: MetaItem[] = [
  { label: "Role", value: "UI/UX Designer" },
  { label: "Responsibilities", value: "Brand Identity · Website Design|Product Design" },
  { label: "Tools", value: "Figma, FigJam, Affinity, AI Design Tools" },
  { label: "Time", value: "Jan 2026 - Present" },
];

const omnichannelCapabilities = ["UX Research", "User Flows", "Wireframing", "Design Systems"];

const omnichannelChallenges: CardItem[] = [
  {
    title: "Multiple User Levels",
    body: "Tenant admins, client sub-accounts and end operators all need different permissions and different views of the same data",
  },
  {
    title: "Channel Complexity",
    body: "7 channels each with its own setup, sender approvals & routing rules had to feel like one consistent system, not seven bolted-on tools",
  },
  {
    title: "Operational Trust",
    body: "Teams running live campaigns needed to see delivery status and routing health with no room for an unclear or cluttered dashboard",
  },
];

const omnichannelEcosystem: CardItem[] = [
  {
    title: "Tenant Admin Panel",
    body: "Billing rules, platform policy and workspace setup for the business running the platform.",
  },
  {
    title: "Client Sub - Accounts",
    body: "Independent dashboards, API access and performance insight for each client the tenant onboarded.",
  },
  {
    title: "Channel Management",
    body: "Activation, sender ID setup, template approval and routing configuration per channel.",
  },
  {
    title: "Campaign & Analytics",
    body: "Campaign automation tools and real-time delivery, engagement and throughput tracking.",
  },
];

const omnichannelFlows: FlowItem[] = [
  {
    title: "Register as a tenant",
    body: "Sign up, set billing rules and platform policy, and land in a configured workspace",
  },
  {
    title: "Add a business client",
    body: "Create a sub-account with its own dashboard, API access and performance insight",
  },
  {
    title: "Activate a channel",
    body: "Turn on SMS, RCS, WhatsApp or Telegram, assign sender IDs, approve templates and set routing rules",
  },
  {
    title: "Scale messaging globally",
    body: "Send campaigns and transactional messages while monitoring delivery and performance from one unified dashboard",
  },
];

const omnichannelArchitecture = [
  { step: "01", title: "Tenant", body: "Workspace, billing and platform policy" },
  { step: "02", title: "Clients", body: "Sub-accounts with their own access" },
  { step: "03", title: "Channels", body: "Setup, sender IDs and routing" },
  { step: "04", title: "Campaigns", body: "Sends across the active channels" },
  { step: "05", title: "Analytics", body: "Delivery, engagement and throughput" },
];

const garageIndex: StudyIndexItem[] = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "ecosystem", label: "Product Ecosystem" },
  { id: "architecture", label: "Information Architecture" },
  { id: "flows", label: "Key Flows" },
  { id: "wireframes", label: "Wireframes" },
  { id: "design-system", label: "Design System" },
  { id: "product-ui", label: "Product UI" },
  { id: "customer-app", label: "Customer App" },
];

const garageImpact: ImpactItem[] = [
  { value: "3", label: "User Roles" },
  { value: "2", label: "Platforms" },
  { value: "10", label: "Modules" },
  { value: "5", label: "Journey Stages" },
];

const garageMeta: MetaItem[] = [
  { label: "Role", value: "UI/UX Designer|(end-to-end)" },
  { label: "Scope", value: "Management system +|customer mobile app" },
  { label: "Tools", value: "Figma, FigJam" },
  { label: "Platforms", value: "Web (responsive) +|Mobile" },
];

const garageCapabilities = [
  "UX Research",
  "User Flows",
  "Wireframing",
  "Prototyping",
  "Design System",
  "Responsive Design",
];

const garageChallenges: CardItem[] = [
  {
    title: "Three roles, one record",
    body: "Customer, workshop and owner need different depth and different actions from the same job.",
  },
  {
    title: "Built for the shop floor",
    body: "Technicians are busy and often hands-free, so every screen had to be fast, scannable and forgiving.",
  },
  {
    title: "Trust and transparency",
    body: "Condition disputes and surprise bills erode trust, so the product had to make every step visible and verifiable.",
  },
];

const garageResearch = [
  {
    title: "Domain immersion",
    body: "Mapped how a job moves from intake to handover in a garage, and the vocabulary each team uses.",
  },
  {
    title: "Audience mapping",
    body: "Defined the three user roles and what each needs to get done at every stage.",
  },
  {
    title: "Pain-point mapping",
    body: "Traced where paper cards and spreadsheets cause lost details, delays and disputes.",
  },
  {
    title: "Synthesis",
    body: "Grouped findings in FigJam into design principles that guided every later decision.",
  },
];

const garagePersonas = [
  {
    label: "Persona 01",
    title: "Customer",
    goal: "Know what is happening to the car and approve work easily.",
    pain: "Calling the shop for updates; unclear costs.",
  },
  {
    label: "Persona 02",
    title: "Workshop Team",
    goal: "Log work quickly and know which job goes in which bay.",
    pain: "Paper cards that get lost or go out of date.",
  },
  {
    label: "Persona 03",
    title: "Owner",
    goal: "See stock, bays, technicians and payments at a glance.",
    pain: "No single view of how the business is running.",
  },
];

const garageDecisions = [
  {
    finding: "Job details are scattered across cards and sheets.",
    design: "One digital job record that every role reads from.",
  },
  {
    finding: "Customers lack visibility and keep asking for updates.",
    design: "Live status and notifications in the customer app.",
  },
  {
    finding: "Vehicle condition is a common source of disputes.",
    design: "Photo-verified inspection checkpoints before and after service.",
  },
  {
    finding: "Owners need the big picture, technicians need speed.",
    design: "Role-based views: summary dashboards versus quick-action task screens.",
  },
];

const garageEcosystem: CardItem[] = [
  {
    title: "Intake & Inspection",
    body: "Workshop digitalization and digital vehicle inspection, including pre- and post-service scans.",
  },
  {
    title: "Workshop Floor",
    body: "Live service tracking plus bay and technician allocation.",
  },
  {
    title: "Billing & Handover",
    body: "Invoicing, payments, and a verified handover with gate pass.",
  },
  {
    title: "Business & Insight",
    body: "Smart inventory tracking, built-in CRM, and reports and analytics.",
  },
];

const garageFlows: FlowItem[] = [
  { title: "Arrival", body: "The vehicle is checked in and a digital job is created." },
  {
    title: "Issue reporting",
    body: "The problem is recorded and a 360° pre-service scan documents the car's condition.",
  },
  {
    title: "Service in progress",
    body: "Status updates trigger automatic notifications, with a live view of the work.",
  },
  {
    title: "Approval & payment",
    body: "The customer reviews the quotation, approves in one tap and pays online.",
  },
  {
    title: "Handover",
    body: "Post-service scan, verified release and the delivery option the customer chose.",
  },
];

const scalixIndex: StudyIndexItem[] = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "Challenge" },
  { id: "research", label: "Research" },
  { id: "architecture", label: "Content & IA" },
  { id: "wireframes", label: "Wireframes" },
  { id: "design-system", label: "Visual Design" },
  { id: "pages", label: "Key Pages" },
  { id: "responsive", label: "Responsive" },
];

const scalixImpact: ImpactItem[] = [
  { value: "3", label: "Audiences" },
  { value: "4", label: "Products" },
  { value: "5", label: "Industries" },
  { value: "3", label: "Breakpoints" },
];

const scalixMeta: MetaItem[] = [
  { label: "Role", value: "UI/UX Designer" },
  { label: "Scope", value: "Visual design, layout,|responsive experience" },
  { label: "Tools", value: "Figma" },
  { label: "Platforms", value: "Desktop, tablet, mobile" },
];

const scalixCapabilities = [
  "Visual Design",
  "Wireframing",
  "Layout and Hierarchy",
  "Responsive Design",
  "Usability",
];

const scalixChallenges: CardItem[] = [
  {
    title: "Depth versus clarity",
    body: "Architecture, data pipelines and edge hardware are the proof of skill, but they can overwhelm a first-time visitor.",
  },
  {
    title: "Many entry points",
    body: "Visitors arrive looking for a product, an industry solution, past work or a conversation, and each needs a clear path.",
  },
  {
    title: "Trust before contact",
    body: "Buyers want proof, a process and a timeline before they reach out, so confidence had to be built into the page flow.",
  },
];

const scalixResearch = [
  {
    title: "Stakeholder understanding",
    body: "Learned the company's offering, positioning and goals for the website.",
  },
  {
    title: "Existing site audit",
    body: "Reviewed the current site for structure, content gaps and usability problems.",
  },
  {
    title: "Competitive review",
    body: "Studied how other engineering and ERP partner sites present services and proof.",
  },
  {
    title: "Synthesis",
    body: "Turned findings into content priorities and layout principles.",
  },
];

const scalixAudiences = [
  {
    label: "Audience 01",
    title: "Founder / Business Owner",
    goal: "Understand if Scalix can solve the business problem, and how fast.",
    pain: "Technical jargon with no clear outcome.",
  },
  {
    label: "Audience 02",
    title: "CTO / Tech Lead",
    goal: "Check architecture depth, stack choices and scale credibility.",
    pain: "Claims without technical proof.",
  },
  {
    label: "Audience 03",
    title: "Operations Head",
    goal: "See relevant industry solutions and what delivery looks like.",
    pain: "Unclear process, timeline and risk.",
  },
];

const scalixDecisions = [
  {
    finding: "Decision makers skim and need a clear promise fast.",
    design: "A focused hero with one message and a three-step timeline: audit, plan, V1.",
  },
  {
    finding: "Technical depth is the proof, but too much at once overwhelms.",
    design: "Specializations shown one at a time (1/4 to 4/4), each with a diagram and key tags.",
  },
  {
    finding: "Buyers fear unclear scope, time and cost.",
    design: "An execution protocol laid out as a day-by-day timeline with a stated goal per stage.",
  },
  {
    finding: "Trust is needed before a visitor reaches out.",
    design: "Client logos placed right below the hero, ahead of the detail.",
  },
];

const scalixArchitecture: CardItem[] = [
  {
    title: "Navigation",
    body: "Products, Industries, Our Work, Blogs, Company and ERP Next, with a clear call to action to discuss a use case.",
  },
  {
    title: "Products",
    body: "GarageOS, HROS, VaultOS and CRMOS, each reachable in one click.",
  },
  {
    title: "Industries",
    body: "Garage, Pharma, Retail, Fintech and CPaaS, so visitors find solutions that look like their own business.",
  },
  {
    title: "Homepage story",
    body: "Hero, client proof, execution protocol, specializations, talent offering, technology pipeline, contact.",
  },
];

const scalixPages: FlowItem[] = [
  {
    title: "Hero: \"From MVP to 1000x Scale\"",
    body: "One promise, one action, and three timeframes (1 day, 1 week, 4 weeks) that make the offer concrete.",
  },
  {
    title: "Client proof",
    body: "A logo strip that builds credibility before any detail is read.",
  },
  {
    title: "Execution protocol",
    body: "Five stages from Day 1 to Day 30+, each with what happens and the goal, so scope and timing feel predictable.",
  },
  {
    title: "Specializations",
    body: "Four capability areas shown one at a time with a diagram and tags, so depth is available without overwhelming.",
  },
  {
    title: "Talent and technology",
    body: "Four expert roles and a six-stage delivery pipeline, closing with a clear invitation to collaborate.",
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

function NextStudy({ nextProject }: { nextProject: Project }) {
  return (
    <Link className="sakshi-study__next" href={`/work/${nextProject.slug}`}>
      <span>
        <small>Next case study</small>
        {nextProject.title}
      </span>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </svg>
    </Link>
  );
}

function Masthead({
  eyebrow,
  title,
  intro,
  meta,
}: {
  eyebrow: string;
  title: string;
  intro: string;
  meta: MetaItem[];
}) {
  return (
    <header className="sakshi-study__masthead">
      <div>
        <p className="sakshi-study__eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <dl>
        {meta.map((item) => (
          <div key={item.label}>
            <dt>{item.label}</dt>
            <dd>
              {item.value.split("|").map((line) => (
                <span key={line}>{line}</span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </header>
  );
}

function Impact({ items }: { items: ImpactItem[] }) {
  return (
    <section className="sakshi-study__impact" aria-label="Impact">
      <p>Impact</p>
      <div>
        {items.map((stat) => (
          <p key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </p>
        ))}
      </div>
    </section>
  );
}

function PlaceholderSlot({ label, wide = false }: { label: string; wide?: boolean }) {
  return (
    <figure className={`sakshi-study__slot${wide ? " sakshi-study__slot--wide" : ""}`}>
      <span aria-hidden="true" />
      <figcaption>{label}</figcaption>
    </figure>
  );
}

function PlaceholderGrid({ labels }: { labels: string[] }) {
  return (
    <div className="sakshi-study__slots">
      {labels.map((label) => (
        <PlaceholderSlot key={label} label={label} />
      ))}
    </div>
  );
}

function CardGrid({ items, columns }: { items: CardItem[]; columns: 2 | 3 }) {
  return (
    <div className={`sakshi-study__cards sakshi-study__cards--${columns}`}>
      {items.map((card) => (
        <article key={card.title}>
          <h3>{card.title}</h3>
          <p>{card.body}</p>
        </article>
      ))}
    </div>
  );
}

function FlowList({ items }: { items: FlowItem[] }) {
  return (
    <ol className="sakshi-study__flows">
      {items.map((flow, index) => (
        <li key={flow.title}>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <div>
            <h3>{flow.title}</h3>
            <p>{flow.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="sakshi-study__pills">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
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

function OmnichannelStudy({ nextProject }: { nextProject: Project }) {
  return (
    <main className="sakshi-study">
      <article className="sakshi-study__frame">
        <BackLink />
        <Masthead
          eyebrow="Communication platform as a service"
          title="Omnichannel Communication Platform"
          intro="Product design for a CPaaS platform, spanning UX research, user flows and interactive prototyping. The project extended across the brand identity, website and design system, establishing a visual language and connected experience across product and brand touchpoints."
          meta={omnichannelMeta}
        />
        <Impact items={omnichannelImpact} />
        <figure className="sakshi-study__hero">
          <Image
            src="/projects/omnichannel-hero.png"
            alt="Omnichannel product dashboard shown on a desktop display"
            width={1024}
            height={705}
            priority
            sizes="(max-width: 900px) calc(100vw - 2.5rem), 1360px"
          />
        </figure>

        <div className="sakshi-study__layout">
          <StudyIndex items={omnichannelIndex} />
          <div className="sakshi-study__sections">
            <section id="overview">
              <p>01 Overview</p>
              <h2>Turning Complex Messaging Backend Into A Product People Can Actually Operate</h2>
              <p>
                The business behind this platform sells communication infrastructure SMS, RCS,
                WhatsApp, Telegram, Email, Voice and Viber to other businesses. Those businesses
                then resell or use it to reach their own customers. My job was to design the
                surface layer of that infrastructure: the dashboards, flows and visual system that
                let a tenant, their clients and their operators actually use it, plus the logo and
                marketing site that introduce the product.
              </p>
              <Pills items={omnichannelCapabilities} />
            </section>

            <section id="challenge">
              <p>02 Challenge</p>
              <h2>One Product, Many Audiences, Seven Channels</h2>
              <p>
                The platform is multi-tenant: a business signs up, adds its own clients as
                sub-accounts, and each client activates whichever messaging channels they need.
                That structure creates a layered design problem rather than a single interface
                problem.
              </p>
              <CardGrid items={omnichannelChallenges} columns={3} />
            </section>

            <section id="ecosystem">
              <p>03 Product Ecosystem</p>
              <h2>Mapping What The Product Actually Was Before Designing It</h2>
              <p>
                Before any screens, I used FigJam to lay out every surface the product needed to
                cover so the design system and navigation could be planned around the whole
                ecosystem rather than one screen at a time.
              </p>
              <CardGrid items={omnichannelEcosystem} columns={2} />
            </section>

            <section id="architecture">
              <p>04 Information Architecture</p>
              <h2>A Hierarchy That Mirrors How Access Actually Works</h2>
              <p>
                The IA follows the real permission structure tenant → client → channel → campaign
                so navigation never shows a user data they shouldn’t see and every screen is
                reachable in at most three steps from the dashboard.
              </p>
              <div className="sakshi-study__diagram">
                <p>Information architecture diagram</p>
                <ol className="sakshi-study__ia" aria-label="Information architecture from tenant to analytics">
                  {omnichannelArchitecture.map((item) => (
                    <li key={item.title}>
                      <span>{item.step}</span>
                      <strong>{item.title}</strong>
                      <p>{item.body}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            <section id="flows">
              <p>05 Key Flows</p>
              <h2>Four Journeys That Define The Product</h2>
              <p>
                I mapped these as the core flows since every other feature in the product hangs
                off one of them.
              </p>
              <FlowList items={omnichannelFlows} />
            </section>

            <section id="wireframes">
              <p>06 Wireframes</p>
              <h2>Low-Fidelity First, To Agree On Structure Before Style</h2>
              <p>
                Each key flow was wireframed before visual design started, so layout and hierarchy
                decisions could be tested and signed off independently of color and branding.
              </p>
              <PlaceholderGrid
                labels={[
                  "Wireframe — tenant dashboard",
                  "Wireframe — channel activation",
                  "Wireframe — campaign builder",
                  "Wireframe — analytics overview",
                ]}
              />
            </section>

            <section id="design-system">
              <p>07 Design System</p>
              <h2>One System, Built Once, Reused Everywhere</h2>
              <p>
                To keep 7 channels and multiple account levels visually consistent, I built a
                shared design system in Figma color tokens, type scale and a component library and
                reused it across the product, the logo and the website.
              </p>
              <PlaceholderSlot label="Design system image" wide />
            </section>

            <section id="product-ui">
              <p>08 Product UI</p>
              <h2>Final Screens, With Client-Identifying Details Removed</h2>
              <p>
                Screens below are shown without client branding or data, in line with the
                confidentiality agreement for this project.
              </p>
              <figure className="sakshi-study__media">
                <Image
                  src="/projects/omnichannel-hero.png"
                  alt="Anonymized product dashboard for the omnichannel platform"
                  width={1024}
                  height={705}
                  sizes="(max-width: 900px) calc(100vw - 2.5rem), 980px"
                />
              </figure>
            </section>

            <section id="brand">
              <p>09 Brand & Website</p>
              <h2>Carrying The Same System Into Logo And Marketing Site</h2>
              <p>
                Beyond the product, I extended its visual language across the brand—designing the
                company logo and public-facing website as part of the same system. The logo’s
                geometry, website grid, typography, and type scale were all derived from the
                product’s design system, creating a cohesive experience where the brand’s first
                impression feels like a natural extension of the product itself.
              </p>
              <figure className="sakshi-study__media sakshi-study__media--site">
                <Image
                  src="/projects/scale2world.png"
                  alt="CPaaS marketing website homepage"
                  width={1823}
                  height={861}
                  sizes="(max-width: 900px) calc(100vw - 2.5rem), 980px"
                />
              </figure>
            </section>
          </div>
        </div>

        <NextStudy nextProject={nextProject} />
      </article>
    </main>
  );
}

function GarageStudy({ nextProject }: { nextProject: Project }) {
  return (
    <main className="sakshi-study">
      <article className="sakshi-study__frame">
        <BackLink />
        <Masthead
          eyebrow="UI/UX case study"
          title="GarageOS"
          intro="A garage management system and companion customer app that digitize a workshop from the moment a vehicle rolls in to the moment it rolls out: intake, inspection, service tracking, billing and handover."
          meta={garageMeta}
        />
        <Impact items={garageImpact} />
        <figure className="sakshi-study__hero sakshi-study__hero--photo">
          <Image
            src="/projects/garageos.png"
            alt="GarageOS customer app held in a hand"
            width={425}
            height={425}
            priority
            sizes="(max-width: 900px) calc(100vw - 2.5rem), 34rem"
          />
        </figure>

        <div className="sakshi-study__layout">
          <StudyIndex items={garageIndex} />
          <div className="sakshi-study__sections">
            <section id="overview">
              <p>01 Overview</p>
              <h2>One Job Record, Three People Who Need To See It Differently</h2>
              <p>
                In a workshop, every car is a job that passes through the customer, the workshop
                team and the owner. GarageOS puts that job in one connected system, so each role
                gets a purpose-built view of the same record. I designed the full UI/UX for both
                the management system and the customer mobile app, covering user flows, wireframes
                and responsive layouts from vehicle intake through service tracking.
              </p>
              <Pills items={garageCapabilities} />
            </section>

            <section id="challenge">
              <p>02 Challenge</p>
              <h2>Replacing Paper Job Cards Without Slowing The Shop Floor</h2>
              <p>
                Workshops ran on paper job cards and spreadsheets. Information got lost between
                teams, and customers had little visibility into what was happening to their car.
                The design had to fix that without getting in the way of people who work with
                their hands.
              </p>
              <CardGrid items={garageChallenges} columns={3} />
            </section>

            <section id="research">
              <p>03 Research</p>
              <h2>Learning How A Car Moves Through A Workshop Before Designing For It</h2>
              <p>
                I started by understanding the real journey of a vehicle, who touches it at each
                stage, and where information breaks down. That became the foundation for every
                flow and layout.
              </p>
              <h3 className="sakshi-study__subhead">Research approach</h3>
              <FlowList items={garageResearch} />
              <h3 className="sakshi-study__subhead">Who I designed for</h3>
              <div className="sakshi-study__cards sakshi-study__cards--3">
                {garagePersonas.map((persona) => (
                  <article key={persona.title}>
                    <p className="sakshi-study__kicker">{persona.label}</p>
                    <h3>{persona.title}</h3>
                    <p>
                      <strong>Goal</strong>
                      {persona.goal}
                    </p>
                    <p>
                      <strong>Pain point</strong>
                      {persona.pain}
                    </p>
                  </article>
                ))}
              </div>
              <h3 className="sakshi-study__subhead">From insight to design decision</h3>
              <ol className="sakshi-study__decisions">
                {garageDecisions.map((item) => (
                  <li key={item.finding}>
                    <p>
                      <span>What research showed</span>
                      {item.finding}
                    </p>
                    <p>
                      <span>What I designed</span>
                      {item.design}
                    </p>
                  </li>
                ))}
              </ol>
              <PlaceholderSlot label="FigJam board — journey map and affinity map" wide />
            </section>

            <section id="ecosystem">
              <p>04 Product Ecosystem</p>
              <h2>Ten Modules, Grouped By Where They Live In The Workshop</h2>
              <p>
                Before designing screens, I grouped the product&apos;s modules by workshop stage so
                navigation and the design system could be planned around the whole ecosystem.
              </p>
              <CardGrid items={garageEcosystem} columns={2} />
              <p className="sakshi-study__note">Plus the Customer App, covered in section 10.</p>
            </section>

            <section id="architecture">
              <p>05 Information Architecture</p>
              <h2>Three Role-Based Views Built On One Shared Job Record</h2>
              <p>
                The IA starts from the job, then branches by role. Each role sees only what it
                needs, and moving between related screens, such as job, inspection and invoice,
                never requires starting over.
              </p>
              <PlaceholderSlot
                label="Information architecture diagram — job record → customer / workshop / owner views"
                wide
              />
            </section>

            <section id="flows">
              <p>06 Key Flows</p>
              <h2>The Customer Journey, In Five Stages</h2>
              <p>
                I mapped the journey from the customer&apos;s side first, then designed the workshop
                and owner flows to support each stage.
              </p>
              <FlowList items={garageFlows} />
            </section>

            <section id="wireframes">
              <p>07 Wireframes</p>
              <h2>Structure First: Wireframes For Web And Mobile</h2>
              <p>
                I wireframed the key screens at low fidelity first, so layout and hierarchy could
                be agreed before visual design started.
              </p>
              <PlaceholderGrid
                labels={[
                  "Wireframe — job intake",
                  "Wireframe — bay allocation",
                  "Wireframe — inspection",
                  "Wireframe — customer app",
                ]}
              />
            </section>

            <section id="design-system">
              <p>08 Design System</p>
              <h2>One Component Library Across Web And Mobile</h2>
              <p>
                With ten modules and two platforms, consistency mattered. I built shared tokens
                and components in Figma, with responsive rules so the same patterns adapt from
                the workshop&apos;s desktop to the customer&apos;s phone.
              </p>
              <p className="sakshi-study__note">
                Contents: color tokens (base, primary, surface, warning, success), type scale
                (display, heading, body, caption), and a shared component library.
              </p>
              <PlaceholderSlot label="Design system board — tokens, type scale, components" wide />
            </section>

            <section id="product-ui">
              <p>09 Product UI</p>
              <h2>The Management System, Final Screens</h2>
              <p>Screens are shown with client and customer data removed.</p>
              <PlaceholderGrid
                labels={[
                  "Dashboard overview",
                  "Job card & inspection",
                  "Bay & technician allocation",
                  "Invoicing & payments",
                ]}
              />
            </section>

            <section id="customer-app">
              <p>10 Customer App</p>
              <h2>Giving Customers The Same Visibility The Workshop Has</h2>
              <p>
                The companion mobile app was designed around one idea: customers should never
                have to call to ask what is happening. It covers automatic status notifications, a
                live workshop view, quotation chat, one-tap approval, and flexible payment and
                delivery options.
              </p>
              <figure className="sakshi-study__media sakshi-study__media--photo">
                <Image
                  src="/projects/garageos.png"
                  alt="GarageOS customer app held in a hand"
                  width={425}
                  height={425}
                  sizes="(max-width: 900px) calc(100vw - 2.5rem), 28rem"
                />
              </figure>
              <PlaceholderGrid
                labels={["App — status & notifications", "App — quotation & approval"]}
              />
            </section>
          </div>
        </div>

        <NextStudy nextProject={nextProject} />
      </article>
    </main>
  );
}

function ScalixStudy({ nextProject }: { nextProject: Project }) {
  return (
    <main className="sakshi-study">
      <article className="sakshi-study__frame">
        <BackLink />
        <Masthead
          eyebrow="Web design case study"
          title="Scalix Enterprises"
          intro="A website redesign for an engineering firm that builds high-scale enterprise systems. The goal: turn deeply technical services into a clear, credible story that a non-technical decision maker can follow."
          meta={scalixMeta}
        />
        <Impact items={scalixImpact} />
        <figure className="sakshi-study__hero sakshi-study__hero--photo">
          <Image
            src="/projects/scalix-enterprises.png"
            alt="Scalix Enterprises website on a phone"
            width={425}
            height={425}
            priority
            sizes="(max-width: 900px) calc(100vw - 2.5rem), 34rem"
          />
        </figure>

        <div className="sakshi-study__layout">
          <StudyIndex items={scalixIndex} />
          <div className="sakshi-study__sections">
            <section id="overview">
              <p>01 Overview</p>
              <h2>Making Complex Engineering Easy To Understand At A Glance</h2>
              <p>
                Scalix is a Mumbai-based engineering firm and official Frappe and ERPNext partner.
                It builds transaction-heavy systems, data platforms and offline-first products,
                and ships its own products such as GarageOS, HROS, VaultOS and CRMOS. I redesigned
                its website: the visual design, the page layout and the responsive experience, so
                the site matches the brand and is easier to use.
              </p>
              <Pills items={scalixCapabilities} />
            </section>

            <section id="challenge">
              <p>02 Challenge</p>
              <h2>A Technical Story For A Mixed Audience</h2>
              <p>
                The website has to impress engineers and reassure business owners at the same
                time. That created three design problems.
              </p>
              <CardGrid items={scalixChallenges} columns={3} />
            </section>

            <section id="research">
              <p>03 Research</p>
              <h2>Understanding The Business And Its Buyers Before Redesigning</h2>
              <p>
                I started with the company itself: what it sells, who buys it and what makes a
                visitor decide to get in touch. That became the base for every layout decision.
              </p>
              <h3 className="sakshi-study__subhead">Research approach</h3>
              <FlowList items={scalixResearch} />
              <h3 className="sakshi-study__subhead">Who I designed for</h3>
              <div className="sakshi-study__cards sakshi-study__cards--3">
                {scalixAudiences.map((audience) => (
                  <article key={audience.title}>
                    <p className="sakshi-study__kicker">{audience.label}</p>
                    <h3>{audience.title}</h3>
                    <p>
                      <strong>Goal</strong>
                      {audience.goal}
                    </p>
                    <p>
                      <strong>Pain point</strong>
                      {audience.pain}
                    </p>
                  </article>
                ))}
              </div>
              <h3 className="sakshi-study__subhead">From insight to design decision</h3>
              <ol className="sakshi-study__decisions">
                {scalixDecisions.map((item) => (
                  <li key={item.finding}>
                    <p>
                      <span>What research showed</span>
                      {item.finding}
                    </p>
                    <p>
                      <span>What I designed</span>
                      {item.design}
                    </p>
                  </li>
                ))}
              </ol>
              <PlaceholderSlot label="Research board — site audit and competitor review" wide />
            </section>

            <section id="architecture">
              <p>04 Content & Information Architecture</p>
              <h2>Organising A Large Site Around How Visitors Look For Answers</h2>
              <p>
                The navigation groups the site by intent instead of by internal teams, and the
                homepage tells the story in a fixed order: promise, proof, process, capability,
                then contact.
              </p>
              <CardGrid items={scalixArchitecture} columns={2} />
              <PlaceholderSlot label="Sitemap and homepage content flow diagram" wide />
            </section>

            <section id="wireframes">
              <p>05 Wireframes</p>
              <h2>Agreeing The Structure Before The Style</h2>
              <p>
                I wireframed the homepage and key pages at low fidelity first, to settle section
                order, hierarchy and spacing before any colour or typography.
              </p>
              <PlaceholderGrid
                labels={[
                  "Wireframe — homepage",
                  "Wireframe — products",
                  "Wireframe — industries",
                  "Wireframe — mobile homepage",
                ]}
              />
            </section>

            <section id="design-system">
              <p>06 Visual Design System</p>
              <h2>A Visual Language That Feels Engineered</h2>
              <p>
                The visual direction is dark, high-contrast and precise, to match the brand&apos;s
                technical character. Colour, type and spacing rules keep dense diagrams and tags
                readable across the whole site.
              </p>
              <p className="sakshi-study__note">
                Contents: color tokens (base, surface, text, muted, accent), type scale (display,
                heading, body, caption), buttons, cards and tags.
              </p>
              <PlaceholderSlot
                label="Style guide board — colours, type, buttons, cards, tags"
                wide
              />
            </section>

            <section id="pages">
              <p>07 Key Page Design</p>
              <h2>The Homepage, Block By Block</h2>
              <FlowList items={scalixPages} />
              <figure className="sakshi-study__media sakshi-study__media--photo">
                <Image
                  src="/projects/scalix-enterprises.png"
                  alt="Scalix Enterprises website on a phone"
                  width={425}
                  height={425}
                  sizes="(max-width: 900px) calc(100vw - 2.5rem), 28rem"
                />
              </figure>
              <PlaceholderGrid
                labels={[
                  "Final design — hero",
                  "Final design — execution protocol",
                  "Final design — specializations",
                  "Final design — products and industries",
                ]}
              />
            </section>

            <section id="responsive">
              <p>08 Responsive Experience</p>
              <h2>Complex Diagrams That Still Work On A Phone</h2>
              <p>
                Wide architecture diagrams and multi-column sections were the hardest part to
                adapt. I redesigned them to stack, simplify and scroll in a controlled way on
                smaller screens, so no content is lost and nothing needs sideways scrolling.
              </p>
              <PlaceholderGrid labels={["Desktop layout", "Mobile layout"]} />
            </section>
          </div>
        </div>

        <NextStudy nextProject={nextProject} />
      </article>
    </main>
  );
}

export function SakshiStudy({
  project,
  nextProject,
}: {
  project: Project;
  nextProject: Project;
}) {
  if (project.slug === OMNICHANNEL_SLUG) {
    return <OmnichannelStudy nextProject={nextProject} />;
  }

  if (project.slug === GARAGE_SLUG) {
    return <GarageStudy nextProject={nextProject} />;
  }

  if (project.slug === SCALIX_SLUG) {
    return <ScalixStudy nextProject={nextProject} />;
  }

  return <ComingSoon project={project} />;
}
