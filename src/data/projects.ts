export interface Project {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  clientType: string;
  year: string;
  role: string;
  timeline: string;
  featured: boolean;
  previewComponentType: "tokens" | "motion-canvas" | "command-palette" | "analytics";
  tags: string[];
  stack: string[];
  outcomeSummary: string;
  metrics: string[];
  caseStudy: {
    contextAndProblem: string;
    designAndArchitecture: string[];
    uiHighlights: { title: string; description: string }[];
    outcome: string;
  };
  liveUrl?: string;
  repoUrl?: string;
}

export const SITE_CONFIG = {
  name: "Edwards Jakosalem",
  role: "Back End Developer",
  location: "Davao City, Philippines",
  timezone: "PHT (UTC+8)",
  availability: "Available for Back End & Systems roles",
  email: "edward.jakosalem@hcdc.edu.ph",
  socials: [
    { label: "GitHub", href: "https://github.com" },
    { label: "X / Twitter", href: "https://x.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
  ],
};

export const PROJECTS: Project[] = [
  {
    slug: "pulse-payment-gateway",
    title: "Pulse Payment & Webhook Engine",
    subtitle:
      "Idempotent payment orchestration API and reliable webhook delivery pipeline with exponential backoff and real-time ledger reconciliation.",
    category: "Distributed APIs & FinTech",
    clientType: "FinTech Infrastructure · Internal Platform",
    year: "2026",
    role: "Lead Back End Developer",
    timeline: "10 Weeks · Q1 2026",
    featured: true,
    previewComponentType: "tokens",
    tags: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker", "OpenTelemetry"],
    outcomeSummary: "38ms P99 API latency · 99.98% webhook delivery · Zero duplicate charges",
    metrics: ["38ms P99 Latency", "99.98% Webhook Delivery", "100% Idempotent"],
    caseStudy: {
      contextAndProblem:
        "Network retries and third-party webhook timeouts were causing duplicate ledger entries and manual reconciliation delays across merchant accounts.",
      designAndArchitecture: [
        "Enforced strict ACID ledger transactions in PostgreSQL with row-level locking and deterministic idempotency keys.",
        "Implemented a transactional outbox pattern backed by Redis worker queues to decouple payment ingestion from downstream webhook dispatch.",
        "Designed exponential backoff retry schedules with dead-letter queues and HMAC-SHA256 payload signature verification.",
      ],
      uiHighlights: [
        {
          title: "High-Throughput Worker Pools",
          description:
            "Processes 4,500+ webhook events per minute across concurrent Redis consumer workers with automatic retry jitter.",
        },
        {
          title: "End-to-End Distributed Tracing",
          description:
            "Propagates structured OpenTelemetry trace IDs across every API gateway, database transaction, and worker hop.",
        },
        {
          title: "Double-Spend Ledger Protection",
          description:
            "Automated ledger audit checkpoints and idempotency keys prevent duplicate merchant charges under network retries.",
        },
      ],
      outcome:
        "Eliminated duplicate merchant charges completely while cutting P99 API response latency to 38ms and maintaining 99.98% automated webhook delivery.",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    slug: "atlas-campus-erp",
    title: "Atlas Academic Records & Scheduling Core",
    subtitle:
      "High-concurrency enrollment and grading backend built to eliminate peak-registration bottlenecks with granular RBAC and zero-downtime migrations.",
    category: "Database Architecture & Auth",
    clientType: "Higher Education · Core Systems",
    year: "2025",
    role: "Back End Developer",
    timeline: "14 Weeks · 2025",
    featured: true,
    previewComponentType: "command-palette",
    tags: ["TypeScript", "Fastify", "PostgreSQL", "Prisma", "JWT"],
    stack: ["TypeScript", "Fastify", "PostgreSQL", "Prisma", "PgBouncer", "JWT / RBAC"],
    outcomeSummary: "6.4x faster queries · 12,000+ concurrent students · 99.99% peak uptime",
    metrics: ["6.4x Query Speedup", "12k+ Concurrent Users", "99.99% Peak Uptime"],
    caseStudy: {
      contextAndProblem:
        "Legacy N+1 queries and unindexed schedule lookups caused database connection exhaustion during semester enrollment rushes.",
      designAndArchitecture: [
        "Redesigned relational schemas with composite indexes and eliminated N+1 query bottlenecks across prerequisite validation endpoints.",
        "Introduced PgBouncer transaction pooling to handle sudden bursts of concurrent student enrollment requests.",
        "Built fine-grained Role-Based Access Control (RBAC) middleware with rotating refresh tokens and immutable audit logs.",
      ],
      uiHighlights: [
        {
          title: "6.4x Faster Enrollment Queries",
          description:
            "Reduced average enrollment transaction latency from 920ms down to 140ms under peak semester traffic.",
        },
        {
          title: "Zero-Downtime Schema Migrations",
          description:
            "Expand-and-contract migration workflow validated through automated integration test suites against production snapshots.",
        },
        {
          title: "Granular RBAC Permission Scopes",
          description:
            "Isolates registrar, faculty, and student API routes with short-lived JWTs and full audit trails.",
        },
      ],
      outcome:
        "Sustained 12,000+ concurrent users during peak registration windows with zero database lockups and a 6.4x improvement in query throughput.",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    slug: "sentinel-realtime-telemetry",
    title: "Sentinel Log & Telemetry Ingestor",
    subtitle:
      "Lightweight event ingestion service and time-series aggregation API for monitoring microservice health, rate limits, and anomaly spikes.",
    category: "Event Streaming & Infrastructure",
    clientType: "Developer Tooling · Observability",
    year: "2025",
    role: "Systems & Back End Engineer",
    timeline: "8 Weeks · 2025",
    featured: true,
    previewComponentType: "analytics",
    tags: ["Node.js", "TypeScript", "Redis Streams", "PostgreSQL", "Linux"],
    stack: ["Node.js", "TypeScript", "Redis Streams", "PostgreSQL", "Docker", "Linux"],
    outcomeSummary: "18k req/s ingestion throughput · -44% storage footprint · <1.5s alert latency",
    metrics: ["18k req/s Throughput", "-44% Storage Cost", "< 1.5s Alert Latency"],
    caseStudy: {
      contextAndProblem:
        "Raw JSON application logs overwhelmed relational tables and delayed incident detection during sudden traffic spikes.",
      designAndArchitecture: [
        "Built a buffered Redis Streams ingestion pipeline that batches, deduplicates, and compresses incoming telemetry payloads.",
        "Implemented automated daily table partitioning and retention pruning in PostgreSQL for fast time-range queries.",
        "Added sliding-window token-bucket rate limiters per API key in Redis to protect downstream services.",
      ],
      uiHighlights: [
        {
          title: "Cursor-Paginated Telemetry API",
          description:
            "Exposes fast, deterministic REST endpoints documented with full OpenAPI specifications for log querying.",
        },
        {
          title: "Sub-1.5s Anomaly Detection",
          description:
            "Evaluates rolling error-rate windows in memory and dispatches instant webhook alerts on threshold breaches.",
        },
        {
          title: "44% Storage Footprint Reduction",
          description:
            "Time-bucketed metric rollups and automated partition pruning keep long-term PostgreSQL storage lean.",
        },
      ],
      outcome:
        "Scaled telemetry ingestion to 18,000 requests per second while cutting storage overhead by 44% and surfacing production incidents in under 1.5 seconds.",
    },
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];