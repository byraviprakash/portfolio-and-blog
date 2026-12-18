/**
 * SITE MODE SWITCH
 * false = "Portfolio + Technical Notes" (safe to share on a CV / LinkedIn while job hunting):
 *         Services page, availability, and "hire me" sections are hidden.
 * true  = freelance mode: Services page, availability, and project call-to-actions are shown.
 */
export const freelanceMode = false;

/**
 * CONTACT DETAILS SWITCH
 * true  = shown on the website (Contact page, footer and Google structured data)
 * false = hidden everywhere on the website
 */
export const showEmail = true;
export const showPhone = false;

/**
 * PROFILE PHOTO SWITCH
 * true  = photo shown on the Home page and used when the site is shared (LinkedIn, WhatsApp)
 * false = photo hidden; the Home page text uses the full width and the logo is used for sharing
 */
export const showPhoto = true;

export const siteConfig = {
  name: 'Ravi Prakash',
  role: 'Software & Cloud Solutions Engineer',
  headline: 'ASP.NET Core · Microservices · Docker · Kubernetes · Google Cloud',
  brand: 'Ravi Prakash',
  seoTitle: 'Ravi Prakash | Software & Cloud Solutions Engineer · Code to Cloud',
  jobTitle: 'Senior Software Engineer',
  image: showPhoto ? '/images/ravi-prakash-portrait-navy-balanced.png' : '/images/ravi-prakash.jpg',
  knowsAbout: [
    'ASP.NET Core',
    '.NET',
    'C#',
    'Web API',
    'Microservices',
    'Docker',
    'Kubernetes',
    'Google Kubernetes Engine (GKE)',
    'Google Cloud Platform',
    'AWS',
    'CI/CD',
    'GitHub Actions',
    'GitLab CI',
    'DevOps',
    'Automation',
    'Code to Cloud',
    'Software Development',
    'Cloud Solutions',
    'Cloud Infrastructure',
    'Entity Framework Core',
    'SQL Server',
    'PostgreSQL',
    'MongoDB',
    'Redis',
    'Cloud Pub/Sub',
    'Event-driven architecture',
    'Python',
    'Angular',
  ],
  description:
    'Ravi Prakash, Software & Cloud Solutions Engineer (7+ years): ASP.NET Core, Angular, Python, microservices, Docker, Kubernetes, GCP, and AWS.',
  url: 'https://raviprakash.dev',
  email: 'raviprakash.mailbox@gmail.com',
  phone: '+91-8860711226',
  location: 'New Delhi, India',
  remote: freelanceMode
    ? 'New Delhi, India · Open to full-time roles and remote work'
    : 'New Delhi, India · Open to full-time roles (India & Remote)',
  timezone: 'IST (UTC+5:30)',
  social: {
    github: 'https://github.com/byraviprakash',
    linkedin: 'https://www.linkedin.com/in/ravi-prakash-4893a529',
    devopsNotes: 'https://github.com/byraviprakash/devops-notes',
  },
};

export const homeHero = {
  kicker: siteConfig.remote,
  title: 'Software & Cloud Solutions Engineer',
  subtitle: 'Engineering Scalable Systems from Code to Cloud.',
  lead:
    'I build and ship modern backend APIs, web applications, and cloud deployments using ASP.NET Core, Angular, Python, Docker, Kubernetes, and Google Cloud—currently at Pure Software (Happiest Minds) working on a 7-microservice platform for client S&P Global Mobility processing 3M+ records.',
  philosophy:
    'Start simple, build for the users a product has today, and keep a clean path to scale as it grows.',
};

export const coreStack = [
  'ASP.NET Core',
  'C#',
  '.NET 8 / 10',
  'Python',
  'Angular',
  'Microservices',
  'Google Cloud (GKE, Pub/Sub, Cloud SQL)',
  'AWS',
  'Docker',
  'Kubernetes',
  'GitHub Actions',
  'Redis',
  'MongoDB',
  'SQL Server',
  'OpenTelemetry',
];

export const navigation = [
  { label: 'Experience', href: '/experience/' },
  { label: 'Recognition', href: '/recognition/' },
  { label: 'Articles', href: '/blog/' },
  { label: 'About', href: '/about/' },
  { label: 'Services', href: '/services/', freelanceOnly: true },
].filter((item) => freelanceMode || !item.freelanceOnly);

export const highlights = [
  {
    value: '7+ Years',
    label: 'Backend & Cloud Delivery',
    detail: 'Production .NET engineering across enterprise & product teams',
  },
  {
    value: '3M+ Records',
    label: 'High-Throughput Data',
    detail: 'Processed across 7 ASP.NET Core microservices on Google Cloud',
  },
  {
    value: 'Code to Cloud',
    label: 'Dev + DevOps Ownership',
    detail: 'Docker multi-stage builds, GitHub Actions, Artifact Registry & GKE',
  },
  {
    value: 'Zero Downtime',
    label: 'Resilient Production Systems',
    detail: 'Fault-tolerant integrations for enterprise data & aviation clients',
  },
];

export interface CaseStudy {
  id: string;
  title: string;
  category: 'Cloud & Messaging' | 'Backend & Resilience' | 'DevOps & Platform' | '.NET & Architecture';
  organization: string;
  period: string;
  metric: string;
  summary: string;
  challenge: string;
  architecture: string;
  impact: string;
  stack: string[];
  patterns: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'pub-sub-batch-counter',
    title: 'Batch Completion Counter Service',
    category: 'Cloud & Messaging',
    organization: 'Pure Software · Client: S&P Global Mobility',
    period: '2025 – Present',
    metric: '3M+ records · Zero duplicate triggers',
    summary:
      'Built an ASP.NET Core batch-completion counter service for Cloud Pub/Sub pipelines so downstream jobs trigger accurately even when messages are redelivered.',
    challenge:
      'Cloud Pub/Sub guarantees at-least-once delivery, meaning transient retries or duplicate messages can inflate naive increment counters and prematurely fire downstream callbacks on multi-million record batches.',
    architecture:
      'Each batch registers its expected total and callback URL. Every processed record ID is atomically recorded in a Redis Set (SADD), ensuring duplicate deliveries do not alter cardinality. Once SCARD reaches the expected count, the service invokes the callback REST endpoint.',
    impact:
      'Eliminated premature workflow triggers, simplified distributed batch coordination, and kept high-throughput automotive ingestion deterministic.',
    stack: ['ASP.NET Core', 'Cloud Pub/Sub', 'Redis Sets', 'Google Kubernetes Engine'],
    patterns: ['Idempotent Consumer', 'Redis Set Deduplication', 'Webhook Callback'],
  },
  {
    id: 'indigo-resilient-checkin',
    title: 'Check-In & Seat Assignment Service',
    category: 'Backend & Resilience',
    organization: 'IndiGo Airlines (via StatusNeo)',
    period: '2024 – 2025',
    metric: 'Zero downtime during DotRez faults',
    summary:
      'Built the Check-In and Seat Assignment backend module from scratch in ASP.NET Core, keeping passenger workflows online during external DotRez API failures.',
    challenge:
      'Passenger check-in and seat assignment depend on upstream airline reservation APIs (DotRez) where transient timeouts or disruptions directly impact airport and digital check-in continuity.',
    architecture:
      'Structured clean service boundaries with explicit timeout budgets, Polly retry and circuit-breaker policies, and defensive fallback handling alongside SIR/SCR slot coordination workflows.',
    impact:
      'Sustained zero-downtime service availability during external DotRez API failures and helped prevent operational penalties tied to aircraft capacity updates.',
    stack: ['ASP.NET Core', 'C#', 'Polly Resilience', 'REST APIs'],
    patterns: ['Circuit Breaker', 'Fault Isolation', 'SIR/SCR Slot Coordination'],
  },
  {
    id: 'gke-microservice-extraction',
    title: 'Independent Microservice Extraction & GKE CI/CD',
    category: 'DevOps & Platform',
    organization: 'Pure Software · Client: S&P Global Mobility',
    period: '2025 – Present',
    metric: 'Independent deploy & scale across 3 envs',
    summary:
      'Extracted shared core domain logic into a dedicated ASP.NET Core microservice with automated Docker builds, Artifact Registry publishing, and GKE deployment.',
    challenge:
      'Core logic embedded inside a multi-team shared service created deployment bottlenecks, coupled release schedules, and prevented targeted horizontal scaling.',
    architecture:
      'Decoupled the domain boundary into a standalone ASP.NET Core Web API with dedicated MongoDB/Cloud SQL access, multi-stage Dockerfiles, and GitHub Actions pipelines targeting dev, stage, and prod GKE clusters.',
    impact:
      'Removed cross-team release contention, enabled independent resource scaling in Kubernetes, and tightened observability across environments.',
    stack: ['Docker', 'GitHub Actions', 'Artifact Registry', 'GKE', 'MongoDB', 'Cloud SQL'],
    patterns: ['Strangler Extraction', 'Multi-Stage Containers', 'Environment Promotion'],
  },
  {
    id: 'peoplestrong-payroll-sync',
    title: 'Payroll & Leave Encashment Sync',
    category: '.NET & Architecture',
    organization: 'PeopleStrong',
    period: '2022 – 2023',
    metric: 'Automated scheduled payroll sync',
    summary:
      'Built Clean Architecture ASP.NET Core Web APIs for enterprise leave encashment and clawback rules alongside Quartz.NET scheduled synchronization.',
    challenge:
      'Enterprise HR and payroll workflows require strict auditability, zero drift between leave balances and payroll cycles, and reliable automated sync without manual ops.',
    architecture:
      'Implemented strict domain/application/infrastructure separation using Clean Architecture, Entity Framework Core, SQL Server, and fault-resilient Quartz.NET scheduled jobs.',
    impact:
      'Automated recurring cross-module HR data synchronization and delivered maintainable, testable APIs for complex leave settlement rules.',
    stack: ['ASP.NET Core', 'Clean Architecture', 'Entity Framework Core', 'Quartz.NET', 'SQL Server'],
    patterns: ['Clean Architecture', 'Scheduled Background Jobs', 'Domain Validation'],
  },
];

export interface RecognitionItem {
  id: string;
  title: string;
  issuer: string;
  period: string;
  category: 'Impact Recognition' | 'Engineering Excellence' | 'Cloud & DevOps' | 'Academic & Foundation';
  context: string;
  details: string;
  highlights: string[];
}

/**
 * RECOGNITION, REWARDS & CREDENTIALS
 * Customize titles, certificate IDs, or award names here; the Home preview and /recognition/ page read from this array.
 */
export const recognitions: RecognitionItem[] = [
  {
    id: 'sp-global-delivery',
    title: 'High-Impact Platform Delivery & Ownership',
    issuer: 'Pure Software (Happiest Minds) · Client: S&P Global Mobility',
    period: '2025 – Present',
    category: 'Impact Recognition',
    context: 'Distributed 7-Microservice Platform (3M+ Records)',
    details:
      'Recognized for rapid end-to-end ownership across backend architecture and GKE production operations—designing the Redis-idempotent Cloud Pub/Sub batch counter and extracting an independent microservice with zero disruption.',
    highlights: [
      'Engineered fault-tolerant Pub/Sub completion orchestration across 3M+ records',
      'Owned CI/CD release automation with GitHub Actions, Artifact Registry & GKE',
      'Collaborated directly with USA client engineering stakeholders across time zones',
    ],
  },
  {
    id: 'indigo-zero-downtime',
    title: 'Mission-Critical Zero-Downtime Delivery',
    issuer: 'IndiGo Airlines Engagement · StatusNeo',
    period: '2024 – 2025',
    category: 'Engineering Excellence',
    context: 'Check-In, Seat Assignment & Slot Coordination',
    details:
      'Commended for building the Check-In & Seat Assignment module from the ground up with defensive resilience patterns that kept passenger workflows online through upstream DotRez API disruptions.',
    highlights: [
      'Maintained 100% module availability during external DotRez outages',
      'Supported SIR/SCR slot coordination to help prevent aircraft capacity-change penalties',
    ],
  },
  {
    id: 'peoplestrong-architecture',
    title: 'Enterprise Architecture & Automation Delivery',
    issuer: 'PeopleStrong',
    period: '2022 – 2023',
    category: 'Engineering Excellence',
    context: 'HR & Payroll Platform (Clean Architecture)',
    details:
      'Delivered complex leave encashment and clawback rules on Clean Architecture APIs alongside automated Quartz.NET background synchronization.',
    highlights: [
      'Eliminated manual data reconciliation through scheduled Quartz.NET jobs',
      'Standardized testable domain boundaries across payroll API endpoints',
    ],
  },
  {
    id: 'cloud-native-practice',
    title: 'Production Cloud-Native & Kubernetes Practice',
    issuer: 'Google Cloud · AWS · CNCF Stack',
    period: 'Active Practice',
    category: 'Cloud & DevOps',
    context: 'GKE, Cloud SQL, Pub/Sub, Docker & OpenTelemetry',
    details:
      'Hands-on production engineering across Google Cloud Platform and AWS—covering container optimization, CI/CD pipelines, distributed tracing, and database query tuning.',
    highlights: [
      'Google Cloud: GKE, Cloud Pub/Sub, Cloud SQL, Cloud Storage, Cloud Functions, Artifact Registry',
      'AWS working knowledge: EC2, S3, RDS, Lambda',
      'Observability & automation: OpenTelemetry, GitHub Actions, GitLab CI, Linux',
    ],
  },
  {
    id: 'open-knowledge-writing',
    title: 'Technical Writing & Open DevOps Notes',
    issuer: 'raviprakash.dev · GitHub (devops-notes)',
    period: 'Ongoing',
    category: 'Cloud & DevOps',
    context: 'Architecture Guides & Production Playbooks',
    details:
      'Publishing practical, field-tested walkthroughs on distributed transactions (Saga pattern in ASP.NET Core), Kubernetes learning paths, Docker fundamentals, and backend language comparisons.',
    highlights: [
      'Public engineering repository at github.com/byraviprakash/devops-notes',
      'Deep-dive guides written from production lessons learned',
    ],
  },
  {
    id: 'mca-academic-distinction',
    title: 'Master of Computer Applications (MCA) — 75%',
    issuer: 'Punjab Technical University, Jalandhar',
    period: 'Academic Credential',
    category: 'Academic & Foundation',
    context: 'Postgraduate Degree in Computer Science & Systems',
    details:
      'Graduated with First Division (75%) in Master of Computer Applications, preceded by a Bachelor of Computer Applications (BCA, 69%) from Makhanlal Chaturvedi National University.',
    highlights: [
      'MCA (75%) — Algorithms, Distributed Systems & Software Engineering',
      'BCA (69%) — Core Programming & Database Foundations',
    ],
  },
];

export const openTo = [
  {
    title: 'Open to Senior Software Engineer roles',
    description:
      'Full-time senior .NET and backend engineering roles in India, or fully remote with international engineering teams.',
  },
  {
    title: 'Remote roles with global teams',
    freelanceOnly: true,
    description:
      'Full-time or long-term contract roles with product teams in Europe and the USA, with working hours that overlap.',
  },
  {
    title: 'Freelance projects',
    description:
      'Well-scoped work on .NET APIs, Google Cloud deployment, Docker and CI/CD for startups and small businesses.',
    freelanceOnly: true,
  },
].filter((item) => freelanceMode || !item.freelanceOnly);

export const availability = {
  status: 'Open to full-time roles & remote projects',
  overlap: [
    { region: 'UK & Europe', detail: 'Strong overlap with your business day (my afternoon and evening, IST).' },
    { region: 'USA — East Coast', detail: 'Your morning meetings fit my evening; the rest of the day runs async.' },
    { region: 'USA — West Coast', detail: 'Async-first, with scheduled calls when they matter.' },
  ],
  responseTime: 'I reply to enquiries within one business day.',
};

export const services = [
  {
    title: 'Cloud-native .NET on Google Cloud',
    description:
      'ASP.NET Core services built to run on GCP from day one—using managed data and messaging services instead of hand-run servers.',
    points: [
      'Cloud SQL, Cloud Storage, Cloud Functions & Pub/Sub',
      'Containerized services on Google Kubernetes Engine',
      'Environment-based configuration for dev, stage & prod',
      'Working knowledge of AWS (EC2, S3, RDS, Lambda)',
    ],
  },
  {
    title: 'Containers, CI/CD & releases',
    description:
      'A repeatable path from commit to running container so production releases are routine, fast, and auditable.',
    points: [
      'Multi-stage Dockerfiles for .NET applications',
      'CI/CD pipelines with GitHub Actions & GitLab CI',
      'Image builds pushed to Artifact Registry',
      'Troubleshooting workloads on GKE',
    ],
  },
  {
    title: 'Microservices & event-driven systems',
    description:
      'Decoupled services that scale independently, handle duplicate events safely, and stay online when upstream APIs degrade.',
    points: [
      'ASP.NET Core Web API & Minimal APIs',
      'Asynchronous messaging with Cloud Pub/Sub & Redis',
      'Resilience with Polly (retries, circuit breakers)',
      'Clean Architecture, SOLID & API versioning',
    ],
  },
  {
    title: 'Performance, observability & reliability',
    description:
      'Keeping high-volume production systems observable, indexed, and stable under 3M+ record data loads.',
    points: [
      'Monitoring & tracing with OpenTelemetry',
      'Throughput tuning for high-volume processing',
      'Database indexing & query tuning (SQL Server, PostgreSQL, MongoDB)',
      'Production support and root-cause remediation',
    ],
  },
];

export const workProcess = [
  { title: 'Discovery call', description: 'A short video call to understand your product, goals, constraints, and timeline.' },
  { title: 'Clear proposal', description: 'A written scope with milestones and an estimate, agreed before any work starts.' },
  { title: 'Iterative delivery', description: 'Small, reviewable increments with regular demos and a written weekly update.' },
  { title: 'Handover & support', description: 'Documentation, deployment notes, and support after launch.' },
];

export const workingPrinciples = [
  'Clear, written communication in English',
  'Working hours that overlap with yours',
  'Code in your repository from day one',
  'Tested, documented, production-ready code with a working CI/CD pipeline',
  'Comfortable signing an NDA',
];

export const skillGroups = [
  {
    id: 'cloud',
    title: 'Cloud platforms',
    skills: [
      'Google Cloud (GCP)',
      'Google Kubernetes Engine',
      'Cloud Pub/Sub',
      'Cloud SQL',
      'Cloud Storage',
      'Cloud Functions',
      'Artifact Registry',
      'AWS EC2',
      'AWS S3',
      'AWS RDS',
      'AWS Lambda',
    ],
  },
  {
    id: 'devops',
    title: 'DevOps & CI/CD',
    skills: [
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      'GitLab CI',
      'Linux',
      'Shell scripting',
      'Git branching strategies',
      'OpenTelemetry',
    ],
  },
  {
    id: 'backend',
    title: 'Backend, frontend & architecture',
    skills: [
      'C#',
      '.NET 8 / 10',
      'ASP.NET Core Web API',
      'Minimal APIs',
      'Entity Framework Core',
      'LINQ',
      'Microservices',
      'Event-driven architecture',
      'Clean Architecture',
      'SOLID',
      'API versioning',
      'Rate limiting',
      'Polly resiliency',
      'Python',
      'Angular',
      'React',
    ],
  },
  {
    id: 'data',
    title: 'Data, tools & quality',
    skills: [
      'SQL Server',
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'Query optimization',
      'xUnit',
      'Swagger / OpenAPI',
      'Postman',
      'Quartz.NET',
    ],
  },
];

export interface ExperienceItem {
  role: string;
  company: string;
  client?: string;
  clientNote?: string;
  period: string;
  category: 'Cloud & Enterprise' | 'Product & Backend';
  current?: boolean;
  highlights: string[];
}

export const experience: ExperienceItem[] = [
  {
    role: 'Senior Software Engineer',
    company: 'Pure Software (acquired by Happiest Minds)',
    client: 'S&P Global Mobility',
    clientNote: '7-microservice Google Cloud platform processing 3M+ records',
    period: '24 Jul 2025 – Present',
    category: 'Cloud & Enterprise',
    current: true,
    highlights: [
      'Operate, maintain, and optimize a seven-microservice ASP.NET Core Web API platform on Google Cloud, processing 3M+ records.',
      'Work across MongoDB for high-volume documents, Cloud SQL for transactional data, and Cloud Storage for large payloads.',
      'Own build and release: Docker images, GitHub Actions CI/CD pipelines pushing to Artifact Registry, and troubleshooting GKE workloads across dev, stage, and prod.',
      'Support asynchronous, event-driven workflows using Cloud Pub/Sub and throughput tuning for heavy data loads.',
      'Built an idempotent batch-completion counter service in ASP.NET Core for Cloud Pub/Sub processing using Redis Sets so redelivered messages never inflate counts before triggering completion callbacks.',
      'Extracted core domain logic from a shared multi-team service into a new independent ASP.NET Core microservice for isolated deployment and scaling.',
      'Contribute to database indexing and proactive monitoring to sustain low latency, fault tolerance, and high availability.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'StatusNeo',
    client: 'IndiGo Airlines',
    period: '13 Dec 2024 – 20 Jun 2025',
    category: 'Cloud & Enterprise',
    highlights: [
      'Built the Check-In and Seat Assignment module from scratch in ASP.NET Core with zero downtime during external DotRez API failures.',
      'Contributed to the slot coordination module (SIR/SCR messages), helping prevent penalties from aircraft capacity changes.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'PeopleStrong',
    period: '04 Jul 2022 – 06 Oct 2023',
    category: 'Product & Backend',
    highlights: [
      'Built ASP.NET Core Web APIs with Clean Architecture for an enterprise HR and payroll platform, including the leave encashment and clawback module.',
      'Automated recurring enterprise data synchronization using Quartz.NET scheduled jobs.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'KiwiTech',
    period: '01 Apr 2021 – 11 Jul 2022',
    category: 'Product & Backend',
    highlights: [
      'Developed backend features for a sports content distribution platform and conducted peer code reviews.',
    ],
  },
  {
    role: 'Software Engineer',
    company: 'KiwiTech',
    period: '20 Dec 2018 – 30 Nov 2019',
    category: 'Product & Backend',
    highlights: ['Delivered backend API integrations and application enhancements for client web products.'],
  },
  {
    role: 'Software Engineer',
    company: 'Nippon Data Systems',
    period: '23 Nov 2017 – 19 Sep 2018',
    category: 'Product & Backend',
    highlights: ['Developed and maintained .NET enterprise modules and SQL Server database queries.'],
  },
  {
    role: 'Software Engineer',
    company: 'Amigo Infotech',
    period: '26 May 2014 – 17 Aug 2015',
    category: 'Product & Backend',
    highlights: ['Built early foundational .NET backend services and relational data workflows.'],
  },
];

export const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'Punjab Technical University, Jalandhar',
    score: '75%',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    institution: 'Makhanlal Chaturvedi National University (MCRPV), Bhopal',
    score: '69%',
  },
];
