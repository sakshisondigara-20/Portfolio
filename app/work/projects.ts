export type ProjectTone = "telecom" | "operations" | "intelligence" | "systems";

export type ProjectMetric = {
  value: string;
  label: string;
};

export type ProjectLink = {
  label: string;
  href: string;
  external?: boolean;
};

export type ProjectSection = {
  title: string;
  body: string[];
  bullets?: string[];
};

export type Project = {
  slug: string;
  title: string;
  tone: ProjectTone;
  image: string;
  imageAlt: string;
  headline: string;
  description: string;
  summary: string;
  role: string;
  period: string;
  type: string;
  metrics: ProjectMetric[];
  tags: string[];
  cta: string;
  links: ProjectLink[];
  sections: ProjectSection[];
};

export const projects: Project[] = [
  {
    slug: "scale2world",
    title: "Scale2World",
    tone: "telecom",
    image: "/projects/scale2world.png",
    imageAlt: "Scale2World communication platform interface",
    headline: "Scaled an SMS API platform from 150 TPS to 5,878 sustained req/s",
    description:
      "Led a 5-member team across NATS JetStream workers, Redis rate limiting, HAProxy routing, SMPP/HTTP gateways, ClickHouse analytics, and Grafana-backed monitoring.",
    summary:
      "Scale2World is a CPaaS and telecom operations platform for modern business communication, built around SMS, RCS, WhatsApp, Telegram, campaign automation, analytics, and reseller-ready infrastructure.",
    role: "Full-stack Developer, team lead",
    period: "Jul 2025 - Present",
    type: "Telecom / CPaaS platform",
    metrics: [
      { value: "5,878", label: "SUSTAINED REQ/S" },
      { value: "344MS", label: "P99 LATENCY" },
      { value: "6,800", label: "PEAK REQ/S" },
    ],
    tags: ["NATS JETSTREAM", "REDIS", "HAPROXY", "CLICKHOUSE", "SMPP"],
    cta: "VIEW PROJECT",
    links: [
      {
        label: "VISIT WEBSITE",
        href: "https://www.scale2world.com/",
        external: true,
      },
      { label: "CONTACT ME", href: "/contact" },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "Scale2World sits in the communication infrastructure space: business messaging, campaign delivery, reseller workflows, provider configuration, and operational monitoring in one product surface.",
          "My work focused on turning that product into a platform that could handle real traffic while still giving operators clean dashboards for throughput, campaigns, provider routing, and delivery behavior.",
        ],
      },
      {
        title: "Problem",
        body: [
          "The platform needed to move beyond a normal SMS API into high-throughput infrastructure. Message delivery had to stay reliable while provider routing, tenant controls, rate limits, analytics, and dashboard workflows all stayed visible to the team running it.",
        ],
      },
      {
        title: "What I built",
        body: [
          "I led a 5-member team across the backend and dashboard work, joining message ingestion, worker orchestration, gateway integrations, analytics, and product operations into one coherent system.",
        ],
        bullets: [
          "NATS JetStream workers for resilient asynchronous message processing.",
          "Redis-backed rate limiting and traffic control around high-volume API paths.",
          "HAProxy routing with SMPP and HTTP gateway integrations.",
          "Next.js admin dashboards and REST APIs for campaigns, providers, throughput, and operations.",
          "ClickHouse analytics and Grafana-backed monitoring for fast visibility into delivery and load.",
        ],
      },
      {
        title: "Impact",
        body: [
          "The SMS API platform moved from 150 TPS to 5,878 sustained requests per second, reached a 6,800 req/s peak, and held 344ms p99 latency under load.",
          "The result was not only faster infrastructure. It also gave the operating team a clearer way to configure providers, watch throughput, and react to traffic behavior.",
        ],
      },
      {
        title: "Stack",
        body: [
          "Next.js, TypeScript, Node.js, NATS JetStream, Redis, HAProxy, SMPP/HTTP gateways, ClickHouse, Grafana, REST APIs, and telecom delivery workflows.",
        ],
      },
    ],
  },
  {
    slug: "pms-easy",
    title: "PMS EASY",
    tone: "operations",
    image: "/projects/pms-easy.png",
    imageAlt: "PMS EASY hotel property management interface",
    headline: "End-to-end property operations with OTA booking and live inventory sync",
    description:
      "Built availability workflows that automate multi-channel reservations and reduce manual operations across booking, inventory, and property-management flows.",
    summary:
      "PMS EASY is a property management product for hotels and stays, centered on front desk work, bookings, OTA channels, payments, inventory, reporting, and daily operations.",
    role: "Web Development Intern",
    period: "Jul 2024 - Jan 2025",
    type: "Hospitality operations platform",
    metrics: [
      { value: "OTA", label: "BOOKING FLOWS" },
      { value: "LIVE", label: "INVENTORY SYNC" },
      { value: "OPS", label: "AUTOMATION" },
    ],
    tags: ["PHP", "PHPMYADMIN", "OTA", "BOOKING", "OPERATIONS"],
    cta: "VIEW PROJECT",
    links: [
      {
        label: "VISIT WEBSITE",
        href: "https://pmseasy.in/",
        external: true,
      },
      { label: "CONTACT ME", href: "/contact" },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "PMS EASY brings hotel operations into one management surface: front desk management, OTA booking, channel manager workflows, POS, reservation control, reporting, and mobile access.",
          "The project was built during my internship at Aspiring Celebrations Pvt. Ltd., where I worked on the product end to end and focused on practical hotel workflows rather than a decorative dashboard.",
        ],
      },
      {
        title: "Problem",
        body: [
          "Hotel teams need room availability, channel reservations, and inventory changes to stay aligned. When those pieces are handled manually, small mismatches can turn into double bookings, slow updates, and extra coordination work.",
        ],
      },
      {
        title: "What I built",
        body: [
          "I worked on the core web flows that connect booking, inventory, and availability into a clearer operating system for property teams.",
        ],
        bullets: [
          "OTA booking flows for multi-channel reservations.",
          "Real-time inventory sync so room availability stays current.",
          "Availability workflows that reduce manual updates across channels.",
          "Property-management screens around daily booking and operations work.",
          "Database-backed admin flows using PHP and phpMyAdmin-era tooling.",
        ],
      },
      {
        title: "Impact",
        body: [
          "The work helped automate multi-channel reservations and reduce manual operations for property teams.",
          "The strongest part of the project was making operational state easier to trust: availability, reservations, and channel updates could move through a single product flow.",
        ],
      },
      {
        title: "Stack",
        body: [
          "PHP, phpMyAdmin, booking workflows, OTA channel logic, inventory synchronization, property management operations, and responsive web interfaces.",
        ],
      },
    ],
  },
  {
    slug: "introspect",
    title: "Introspect",
    tone: "intelligence",
    image: "/projects/introspect.webp",
    imageAlt: "Introspect code intelligence and tenant context interface",
    headline: "Tenant-scoped MCP context platform for startup code intelligence",
    description:
      "Built an MCP server that authenticates AI clients per startup, unifies SQL/NoSQL/repository context, and exposes strict startupId-scoped analytics, relationship, and codebase tools.",
    summary:
      "Introspect is a multi-tenant MCP server that lets AI clients safely study a startup's database and codebase without breaking tenant boundaries.",
    role: "Backend / MCP platform engineer",
    period: "Independent project",
    type: "AI code intelligence platform",
    metrics: [
      { value: "26+", label: "CONTEXT TOOLS" },
      { value: "4", label: "DATA SOURCES" },
      { value: "MCP", label: "AI PROTOCOL" },
    ],
    tags: ["MCP", "NESTJS", "NX", "QDRANT", "REDIS", "OLLAMA"],
    cta: "VIEW PROJECT",
    links: [
      { label: "DISCUSS PROJECT", href: "/contact" },
      {
        label: "VIEW RESUME",
        href: "/sharvesh-resume.pdf",
        external: true,
      },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "Introspect connects AI clients to startup-specific data and source code through the Model Context Protocol. The core idea is strict tenant isolation: every token, database call, codebase index, vector search, and policy decision is scoped by startupId.",
          "The product surface covers database discovery, read operations, grouped analytics, trend comparisons, relationship mapping, semantic code search, file reads, and code graph backed context.",
        ],
      },
      {
        title: "Problem",
        body: [
          "AI tools are useful only when they can see real project context, but startup data and code cannot be exposed loosely. The system needed to give AI clients strong retrieval power while keeping tenant identity, tool permissions, and data boundaries enforced at runtime.",
        ],
      },
      {
        title: "What I built",
        body: [
          "I built the product as a NestJS/Nx monorepo with separate apps for the MCP server, indexer, embeddable widget API, and test harnesses.",
        ],
        bullets: [
          "OAuth and JSON-RPC MCP transport with tenant-aware tool listing and calls.",
          "Provider support for MySQL, MongoDB, and PostgreSQL behind shared contracts.",
          "Git/upload ingestion with chunking, embeddings, Qdrant storage, and code graph indexing.",
          "Redis and MinIO-backed tenant state loading, manifests, status tracking, and policy checks.",
          "Embeddable website support agent that answers from tenant-indexed startup knowledge.",
        ],
      },
      {
        title: "Impact",
        body: [
          "The project became a production-minded architecture study for tenant-safe AI tooling: not just retrieval, but retrieval with identity, policy, status, and source ownership built in.",
          "It also gave me a deeper operating model for code intelligence systems: the server should serve quickly, the indexer should handle slow analysis, and shared contracts should keep both sides honest.",
        ],
      },
      {
        title: "Stack",
        body: [
          "NestJS, Nx, TypeScript, MCP, Redis, MinIO, Qdrant, Ollama, CodeGraphContext, MySQL, PostgreSQL, MongoDB, OAuth, JSON-RPC, and vector retrieval.",
        ],
      },
    ],
  },
  {
    slug: "crypt-server",
    title: "Crypt-Server",
    tone: "systems",
    image: "/projects/crypt-server.webp",
    imageAlt: "Crypt-Server Linux networking and HTTP server visual",
    headline: "C++ Linux HTTP/1.1 server with reusable database infrastructure",
    description:
      "Implemented epoll LT/ET modes, Reactor/Proactor flows, pthread workers, keep-alive timers, mmap/writev static responses, rotating logs, and RAII-managed MySQL pooling.",
    summary:
      "Crypt-Server is a C++ HTTP server built around Linux networking primitives, designed to exercise event loops, thread pools, static file serving, timers, logging, routing, and reusable MySQL infrastructure.",
    role: "Systems programming project",
    period: "Independent project",
    type: "C++ HTTP server",
    metrics: [
      { value: "HTTP/1.1", label: "SERVER CORE" },
      { value: "EPOLL", label: "EVENT LOOP" },
      { value: "MYSQL", label: "POOLING" },
    ],
    tags: ["C++", "EPOLL", "PTHREADS", "MYSQL", "DOCKER"],
    cta: "VIEW PROJECT",
    links: [
      {
        label: "VIEW CODE",
        href: "https://github.com/ss6239620/crypt-server",
        external: true,
      },
      { label: "CONTACT ME", href: "/contact" },
    ],
    sections: [
      {
        title: "Overview",
        body: [
          "Crypt-Server is a lightweight demo web server that accepts TCP connections, parses HTTP requests, serves static files, dispatches work to a thread pool, manages idle timeouts, and reuses MySQL connections through a pool.",
          "It is intentionally close to the metal: Linux epoll, pthread workers, HTTP parsing, mmap/writev responses, timers, logs, and database connection lifecycle are all part of the implementation.",
        ],
      },
      {
        title: "Problem",
        body: [
          "I wanted a systems project that made backend performance fundamentals visible. Instead of only using a framework, this project works through the lower-level pieces that frameworks usually hide: sockets, event notification, request parsing, concurrency, and resource cleanup.",
        ],
      },
      {
        title: "What I built",
        body: [
          "The server runs as a Linux-specific C++ application with a Docker Compose setup for the server and MySQL.",
        ],
        bullets: [
          "epoll-based networking with level-triggered and edge-triggered modes.",
          "Reactor and Proactor style request handling options.",
          "Fixed-size pthread thread pool for request work.",
          "HTTP/1.1 GET/POST parsing, route registration, and static file serving.",
          "mmap/writev response optimization, sorted timers, rotating logs, and RAII MySQL pooling.",
        ],
      },
      {
        title: "Impact",
        body: [
          "The project strengthened my understanding of how web servers actually move work through sockets, event loops, threads, timers, and database resources.",
          "It also became a base for reusable backend infrastructure ideas, including a Multi-ORM layer with adapter-based database support, fluent queries, connection pooling, and automatic migrations.",
        ],
      },
      {
        title: "Stack",
        body: [
          "C++, Linux epoll, POSIX threads, HTTP/1.1 parsing, mmap, writev, MySQL client libraries, Docker Compose, Make, shell scripts, and Python smoke tests.",
        ],
      },
    ],
  },
];

export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}

export function getNextProject(slug: string) {
  const currentIndex = projects.findIndex((project) => project.slug === slug);
  const nextIndex = currentIndex === -1 ? 0 : (currentIndex + 1) % projects.length;

  return projects[nextIndex];
}
