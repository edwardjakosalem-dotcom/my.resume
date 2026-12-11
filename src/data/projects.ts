export interface Project {
  slug: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  role: string;
  timeline: string;
  stack: string[];
  metrics: { label: string; value: string }[];
  problem: string;
  solution: string;
  highlights: string[];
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
    category: "Distributed APIs & FinTech",
    year: "2026",
    summary:
      "Idempotent payment orchestration API and reliable webhook delivery pipeline with exponential backoff, signature verification, and real-time ledger reconciliation.",
    role: "Lead Back End Developer",
    timeline: "10 Weeks · Q1 2026",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Redis", "Docker"],
    metrics: [
      { label: "P99 API Latency", value: "38ms" },
      { label: "Webhook Delivery", value: "99.98%" },
      { label: "Zero Duplicate Charges", value: "100%" },
    ],
    problem:
      "Network retries and third-party webhook timeouts were causing duplicate ledger entries and manual reconciliation delays across merchant accounts.",
    solution:
      "Implemented database-backed idempotency keys, transactional outbox queues in PostgreSQL, and Redis-backed dead-letter retry workers with HMAC signature validation.",
    highlights: [
      "Enforced strict ACID ledger transactions with row-level locking and deterministic idempotency keys.",
      "Built a multi-worker Redis queue capable of processing 4,500+ webhook events per minute.",
      "Added structured OpenTelemetry tracing and automated dead-letter alerting.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    slug: "atlas-campus-erp",
    title: "Atlas Academic Records & Scheduling Core",
    category: "Database Architecture & Auth",
    year: "2025",
    summary:
      "High-concurrency enrollment and grading backend built to eliminate peak-registration bottlenecks with role-based access control and zero-downtime migrations.",
    role: "Back End Developer",
    timeline: "14 Weeks · 2025",
    stack: ["TypeScript", "Express / Fastify", "PostgreSQL", "Prisma", "JWT"],
    metrics: [
      { label: "Query Speedup", value: "6.4x" },
      { label: "Concurrent Students", value: "12k+" },
      { label: "Uptime During Peak", value: "99.99%" },
    ],
    problem:
      "Legacy N+1 queries and unindexed schedule lookups caused database connection exhaustion during semester enrollment rushes.",
    solution:
      "Redesigned relational schemas with composite indexes, introduced PgBouncer connection pooling, and implemented granular RBAC middleware with rotating refresh tokens.",
    highlights: [
      "Eliminated N+1 query bottlenecks across enrollment and prerequisite validation endpoints.",
      "Implemented fine-grained Role-Based Access Control (RBAC) with full audit logging.",
      "Automated CI/CD test suites covering transactional edge cases and race conditions.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
  {
    slug: "sentinel-realtime-telemetry",
    title: "Sentinel Log & Telemetry Ingestor",
    category: "Event Streaming & Infrastructure",
    year: "2025",
    summary:
      "Lightweight event ingestion service and time-series aggregation API for monitoring microservice health, rate limits, and anomaly spikes.",
    role: "Systems & Back End Engineer",
    timeline: "8 Weeks · 2025",
    stack: ["Node.js", "TypeScript", "Redis Streams", "PostgreSQL", "Linux"],
    metrics: [
      { label: "Ingestion Throughput", value: "18k req/s" },
      { label: "Storage Reduction", value: "-44%" },
      { label: "Alert Latency", value: "< 1.5s" },
    ],
    problem:
      "Raw JSON application logs overwhelmed relational tables and delayed incident detection during traffic spikes.",
    solution:
      "Built a buffered Redis Streams ingestion pipeline that batches, compresses, and rolls up time-bucketed metrics into partitioned PostgreSQL tables.",
    highlights: [
      "Designed sliding-window token-bucket rate limiters per API key in Redis.",
      "Implemented automated daily table partitioning and retention pruning.",
      "Exposed clean REST endpoints with cursor pagination and OpenAPI documentation.",
    ],
    liveUrl: "https://example.com",
    repoUrl: "https://github.com",
  },
];