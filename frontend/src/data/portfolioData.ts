export type PageRoute = 'home' | 'projects' | 'experience';

export type ProjectCategory = 'apis' | 'architecture' | 'integrations';
export type CertCategory = 'cloud' | 'systems' | 'databases';

export interface ProjectItem {
  id: string;
  title: string;
  featuredLabel: string;
  categoryLabel: string;
  categories: ProjectCategory[];
  metricSummary: string;
  modalMetric: string;
  problem: string;
  architecture: string;
  modalProblem: string;
  modalSolution: string;
  modalTradeoffs: string;
  techStack: string[];
  githubUrl: string;
  liveDemoUrl?: string;
  featuredOnHome: boolean;
}

export interface ExperienceRole {
  id: string;
  period: string;
  role: string;
  company: string;
  shortCompany: string;
  bullets: string[];
  mobileSummary: string;
  certificateLabel: string;
  certificateMobileLabel: string;
  certificate: CredentialModalData;
}

export interface CertificationItem {
  id: string;
  category: CertCategory;
  categoryLabel: string;
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  description: string;
}

export interface CredentialModalData {
  title: string;
  issuer: string;
  date: string;
  credentialId: string;
  description: string;
}

export interface RecommendationItem {
  id: string;
  name: string;
  role: string;
  date: string;
  quote: string;
}

export interface SkillGroup {
  id: string;
  icon: string;
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Eslam Mohamed',
  roleSuffix: '/ Backend Engineer',
  email: 'eslam.mohamed@backend.dev',
  githubUrl: 'https://github.com/eslam-mohamed',
  linkedinUrl: 'https://linkedin.com/in/eslam-mohamed',
  availabilityDesktop: 'Available for Senior Backend & Staff Roles',
  availabilityMobile: 'Open to Senior Backend Roles',
  heroTitle: 'Backend systems engineered for reliability and scale.',
  heroSubtitle:
    'a Backend Software Engineer specializing in distributed services, high-throughput APIs, and fault-tolerant data pipelines in Go, TypeScript, and PostgreSQL.',
  coreFocus:
    'Idempotent payment workflows, event-driven Kafka architectures, PostgreSQL query tuning, and zero-downtime Kubernetes deployments.',
};

export const HERO_METRICS = [
  { value: '50k+ req/s', label: 'Peak API throughput', mobileLabel: 'Peak throughput' },
  { value: '99.98%', label: 'Multi-region uptime', mobileLabel: 'Prod uptime' },
  { value: '< 18ms', label: 'Gateway p99 latency', mobileLabel: 'Gateway p99' },
  { value: '6+ yrs', label: 'Production backend', mobileLabel: 'Experience' },
];

export const ENGINEERING_PRINCIPLES = [
  {
    icon: 'verified_user',
    title: 'Correctness Under Load',
    description: 'Idempotency keys, outbox patterns, and deterministic state machines.',
  },
  {
    icon: 'monitoring',
    title: 'Observability-First',
    description: 'Structured logs, SLO burn-rate alerts, and distributed tracing by default.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    icon: 'terminal',
    title: 'Languages & Runtimes',
    skills: ['Go', 'TypeScript', 'Node.js', 'Python', 'SQL'],
  },
  {
    id: 'data',
    icon: 'database',
    title: 'Data & Messaging',
    skills: ['PostgreSQL', 'Redis', 'Apache Kafka', 'ClickHouse', 'RabbitMQ'],
  },
  {
    id: 'cloud',
    icon: 'cloud_queue',
    title: 'Cloud & Infrastructure',
    skills: ['Kubernetes', 'Docker', 'AWS', 'Terraform', 'OpenTelemetry'],
  },
  {
    id: 'architecture',
    icon: 'hub',
    title: 'Architecture & APIs',
    skills: ['gRPC', 'REST', 'Event Sourcing', 'CI/CD', 'k6 Load Testing'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ledger-engine',
    title: 'Distributed Idempotent Payment Ledger',
    featuredLabel: 'FINTECH INFRASTRUCTURE',
    categoryLabel: 'SYSTEM ARCHITECTURE',
    categories: ['architecture', 'apis'],
    metricSummary: 'p99: 38ms · 12k tx/s',
    modalMetric: 'p99: 38ms · 12k tx/s · 0% drift',
    problem:
      'Duplicate webhook retries and regional failovers caused double-entry drift during peak settlement windows.',
    architecture:
      'Designed a Go transactional outbox worker backed by Kafka partitioning, serializable PostgreSQL advisory locks, and atomic Redis idempotency keys.',
    modalProblem:
      'Payment processor webhook retries and multi-AZ failovers introduced duplicate ledger entries under high concurrency.',
    modalSolution:
      'Implemented a transactional outbox pattern in PostgreSQL paired with Kafka key-based partitioning and Redis Lua idempotency locks.',
    modalTradeoffs:
      'Chose serializable advisory locks per account shard over global 2PC to preserve horizontal write throughput.',
    techStack: ['Go', 'Kafka', 'PostgreSQL', 'Redis'],
    githubUrl: 'https://github.com/eslam-mohamed/ledger-engine',
    liveDemoUrl: 'https://demo.eslammohamed.dev/ledger',
    featuredOnHome: true,
  },
  {
    id: 'quota-gate',
    title: 'Multi-Tenant Rate Limiter & API Gateway',
    featuredLabel: 'EDGE & GATEWAY',
    categoryLabel: 'APIS & BACKEND',
    categories: ['apis', 'architecture'],
    metricSummary: 'p99: 4.2ms · 50k req/s',
    modalMetric: 'p99: 4.2ms · 50k req/s · 99.99% SLA',
    problem:
      'Burst traffic from noisy enterprise tenants saturated shared downstream microservices.',
    architecture:
      'Implemented a sliding-window token bucket in Redis Lua scripts behind an Envoy external-auth gRPC filter with per-tier quota overrides.',
    modalProblem:
      'Sudden tenant traffic spikes exhausted connection pools across shared backend services.',
    modalSolution:
      'Built an Envoy ext_authz gRPC filter backed by atomic Redis Cluster Lua sliding-window counters with dynamic tier configs.',
    modalTradeoffs:
      'Accepted eventual local fallback during Redis partition events to prevent false-positive request drops.',
    techStack: ['Go', 'gRPC', 'Redis Cluster', 'Envoy'],
    githubUrl: 'https://github.com/eslam-mohamed/quota-gate',
    featuredOnHome: true,
  },
  {
    id: 'telemetry-ingest',
    title: 'Real-Time Telemetry & Log Ingestion Engine',
    featuredLabel: 'INTEGRATIONS',
    categoryLabel: 'INTEGRATIONS',
    categories: ['architecture', 'integrations'],
    metricSummary: '1.8B events/day',
    modalMetric: '1.8B events/day · -62% storage cost',
    problem:
      'Legacy Elasticsearch clusters struggled with cardinality spikes and delayed incident alerting by 9+ minutes.',
    architecture:
      'Built a batching OpenTelemetry collector pipeline writing compressed Parquet blocks into ClickHouse, cutting storage cost by 62%.',
    modalProblem:
      'High-cardinality trace labels caused Elasticsearch JVM heap exhaustion and 9-minute alerting lag.',
    modalSolution:
      'Migrated ingestion to Kafka + Go OpenTelemetry batch workers flushing columnar blocks into ClickHouse.',
    modalTradeoffs:
      'Replaced full-text Lucene indexing with bloom-filter skip indexes optimized for structured trace queries.',
    techStack: ['ClickHouse', 'Kafka', 'OpenTelemetry', 'Kubernetes'],
    githubUrl: 'https://github.com/eslam-mohamed/telemetry-ingest',
    liveDemoUrl: 'https://demo.eslammohamed.dev/telemetry',
    featuredOnHome: false,
  },
  {
    id: 'pg-expand',
    title: 'Zero-Downtime Schema Migration Orchestrator',
    featuredLabel: 'DATABASE TOOLING',
    categoryLabel: 'DATABASE TOOLING',
    categories: ['apis', 'integrations'],
    metricSummary: '0s lock downtime',
    modalMetric: '0s lock downtime · 400M+ rows',
    problem:
      'Altering 400M-row PostgreSQL tables acquired ACCESS EXCLUSIVE locks that stalled production writes.',
    architecture:
      'Automated expand-contract migrations in Python with lock-timeout retries, throttled chunk backfills, and CI pre-flight checks.',
    modalProblem:
      'Schema alterations blocked concurrent OLTP transactions on high-volume PostgreSQL tables.',
    modalSolution:
      'Built an expand-contract CLI in Python that enforces lock_timeout=2s, dual-write triggers, and replication-lag-aware backfills.',
    modalTradeoffs:
      'Requires two-phase deploy discipline in CI/CD in exchange for guaranteed zero-downtime rollouts.',
    techStack: ['Python', 'PostgreSQL', 'Terraform'],
    githubUrl: 'https://github.com/eslam-mohamed/pg-expand',
    featuredOnHome: false,
  },
];

export const EXPERIENCE_ROLES: ExperienceRole[] = [
  {
    id: 'payflow',
    period: 'JAN 2023 – PRESENT',
    role: 'Senior Backend Engineer',
    company: 'PayFlow Financial Systems · Core Ledger & Settlement',
    shortCompany: 'PayFlow Financial Systems',
    bullets: [
      'Architected an idempotent Go + Kafka settlement pipeline processing 12,000+ tx/s with 99.98% uptime.',
      'Reduced p99 payment ingestion latency from 420ms to 38ms through PostgreSQL advisory locks and Redis pipelining.',
      'Received the Q3 2025 Engineering Excellence Award for zero-incident regional failover rollout.',
    ],
    mobileSummary:
      'Architected an idempotent Go + Kafka settlement pipeline (12k tx/s, 38ms p99) and earned the Q3 2025 Engineering Excellence Award.',
    certificateLabel: 'View Recognition Certificate',
    certificateMobileLabel: 'View Recognition',
    certificate: {
      title: 'Q3 2025 Engineering Excellence Recognition',
      issuer: 'PayFlow Financial Systems',
      date: 'Oct 2025',
      credentialId: 'PF-AWARD-2025-Q3',
      description:
        'Awarded for leading the zero-downtime multi-region payment ledger migration and eliminating duplicate webhook drift.',
    },
  },
  {
    id: 'cloudscale',
    period: 'MAR 2020 – DEC 2022',
    role: 'Backend Software Engineer',
    company: 'CloudScale Telemetry · Observability & API Platform',
    shortCompany: 'CloudScale Telemetry',
    bullets: [
      'Built multi-tenant Envoy + gRPC rate limiting protecting 30+ downstream microservices at 50k req/s.',
      'Migrated 1.8B daily log events from Elasticsearch to ClickHouse + Parquet, cutting annual storage spend by 62%.',
      'Earned 2022 Platform Reliability Spotlight for cutting incident alert lag from 9 minutes to 14 seconds.',
    ],
    mobileSummary:
      'Built Envoy + gRPC rate limiting at 50k req/s and migrated 1.8B daily events to ClickHouse (-62% cost).',
    certificateLabel: 'View Experience Certificate',
    certificateMobileLabel: 'View Experience Certificate',
    certificate: {
      title: '2022 Platform Reliability Spotlight Certificate',
      issuer: 'CloudScale Telemetry',
      date: 'Dec 2022',
      credentialId: 'CS-EXP-2022-884',
      description:
        'Experience & recognition letter verifying 2.5+ years of backend architecture leadership on the observability ingestion platform.',
    },
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'aws-sap',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    date: 'May 2025',
    credentialId: 'AWS-SAP-904821',
    description:
      'Validates advanced technical expertise in designing distributed applications and multi-region fault-tolerant systems on AWS.',
  },
  {
    id: 'cka',
    category: 'cloud',
    categoryLabel: 'CLOUD & DEVOPS',
    title: 'Certified Kubernetes Administrator (CKA)',
    issuer: 'Cloud Native Computing Foundation',
    date: 'Nov 2024',
    credentialId: 'LF-CKA-441209',
    description:
      'Demonstrates hands-on proficiency in Kubernetes cluster architecture, networking, scheduling, and production troubleshooting.',
  },
  {
    id: 'ccdak',
    category: 'systems',
    categoryLabel: 'DISTRIBUTED SYSTEMS',
    title: 'Confluent Certified Developer for Apache Kafka',
    issuer: 'Confluent',
    date: 'Aug 2024',
    credentialId: 'CCDAK-77319',
    description:
      'Certifies deep understanding of Kafka partitioning, exactly-once semantics, schema registry, and stream processing.',
  },
  {
    id: 'edb-pg',
    category: 'databases',
    categoryLabel: 'DATABASES',
    title: 'PostgreSQL Internals & High-Availability',
    issuer: 'EDB / EnterpriseDB Academy',
    date: 'Feb 2024',
    credentialId: 'EDB-PG16-3091',
    description:
      'Covers MVCC vacuuming, WAL streaming replication, query planner optimization, and zero-downtime indexing.',
  },
];

export const INITIAL_RECOMMENDATIONS: RecommendationItem[] = [
  {
    id: 'rec-tarek',
    name: 'Tarek Mansour',
    role: 'Staff Infrastructure Engineer · Direct Tech Lead',
    date: 'Oct 2025',
    quote:
      'Eslam redesigned our settlement ledger worker pool, cutting p99 ingestion latency from 420ms to 38ms under peak load. He is the engineer I trust most when a production incident requires calm root-cause analysis.',
  },
  {
    id: 'rec-nadia',
    name: 'Nadia Hassan',
    role: 'Engineering Manager · Core Platform Team',
    date: 'Jul 2025',
    quote:
      'Working with Eslam elevated our entire backend bar. His RFCs clearly lay out failure modes and rollback paths before a single line of code is written, saving the team weeks of rework.',
  },
  {
    id: 'rec-david',
    name: 'David Chen',
    role: 'Senior Frontend Engineer · Cross-Team Partner',
    date: 'Feb 2025',
    quote:
      'Eslam writes APIs that frontend teams genuinely enjoy integrating with. Contracts are versioned, error payloads are consistent, and OpenAPI specs stay in sync with production behavior.',
  },
  {
    id: 'rec-omar',
    name: 'Omar El-Sayed',
    role: 'Principal SRE · Cloud Reliability',
    date: 'Nov 2024',
    quote:
      'His zero-downtime PostgreSQL migration tooling eliminated our maintenance-window outages. Eslam thinks about operability, metrics, and on-call ergonomics from day one.',
  },
];
