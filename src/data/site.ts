export type CaseBodySection = {
  heading: string;
  text: string;
};

export type Experience = {
  period: string;
  role: string;
  organization: string;
  location: string;
  focus: string;
  description: string;
  bullets: string[];
  technologies: string[];
};

export type Project = {
  slug: string;
  title: string;
  client: string;
  year: number;
  roles: string[];
  summary: string;
  liveUrl?: string;
  codeUrl?: string;
  video?: {
    webm: string;
    mp4: string;
    poster: string;
  };
  cover: {
    seed: number;
    colors: [string, string, string];
    alt: string;
  };
  metrics: { label: string; value: string }[];
  bullets: string[];
  body: CaseBodySection[];
  placeholder?: boolean;
};

export type Education = {
  institution: string;
  degree: string;
  period: string;
  gpa: string;
  coursework: string[];
};

export type Certification = {
  title: string;
  issuer: string;
};

export type SkillCategory = {
  category: string;
  skills: string[];
};

export const site = {
  name: 'Ayush',
  surname: 'Mishra',
  fullName: 'Ayush Mishra',
  role: 'AI Engineer',
  location: 'Remote / India',
  coordinates: '28.6139° N, 77.2090° E',
  url: 'https://ayushmishra.dev',
  description:
    'AI Engineer building production LLM apps, multi-agent workflows, and full-stack software.',
  email: 'ayushkmishra332@gmail.com',
  phone: '+91-9821508733',
  phoneCall: '+919821508733',
  status: 'Open for AI Engineer & Full Stack roles',
  bio: [
    'I build LLM systems, multi-agent pipelines, and the backend services that keep them from falling over in production. Most of my work sits between model orchestration and systems engineering: low-latency voice, browser-side computer vision, and distributed queues.',
    'I care about the unglamorous parts that make AI features usable: cutting cold starts, checking citations against source text, moving inference onto the client when a cloud GPU is not worth the latency, and testing recovery when workers crash.',
  ],
  capabilities: [
    {
      title: 'Generative AI & LLM Systems',
      desc: 'LLM apps, RAG pipelines, prompt design, and streaming chat interfaces.',
    },
    {
      title: 'Multi-Agent Orchestration',
      desc: 'Coordinated agent graphs with state persistence, tool calling, and automated checks.',
    },
    {
      title: 'Computer Vision & Applied ML',
      desc: 'Browser-side vision pipelines, real-time landmark tracking, and low-latency inference.',
    },
    {
      title: 'Full-Stack & Backend Engineering',
      desc: 'REST APIs, background job queues, WebSockets, and Postgres or MongoDB schemas.',
    },
  ],
  education: {
    institution: 'Central University of Karnataka',
    degree: 'B.Tech in Mathematics and Computing',
    period: '2023 to 2027',
    gpa: 'CGPA: 7.9',
    coursework: ['Linear Algebra', 'Mathematics for Machine Learning', 'Optimization Theory'],
  } as Education,
  certifications: [
    {
      title: 'Google Cloud Gen AI Academy – Hack2Skill',
      issuer: 'Credential ID: 2025H2S10GENAI-C300079 · Jan. 2026',
    },
    {
      title: 'Deep Learning – NPTEL',
      issuer: 'Credential ID: NPTEL25CS106S459400681 · Oct. 2025',
    },
  ] as Certification[],
  skills: [
    { category: 'Languages', skills: ['Python', 'TypeScript', 'JavaScript', 'SQL'] },
    { category: 'Backend', skills: ['FastAPI', 'Django', 'Node.js', 'Express', 'REST APIs', 'WebSockets (Socket.io)', 'SSE', 'WebRTC', 'Celery', 'BullMQ', 'JWT', 'RBAC'] },
    { category: 'AI / ML', skills: ['LLMs', 'RAG', 'Embeddings (CLIP)', 'Multi-Agent Systems', 'LangGraph', 'Computer Vision', 'MediaPipe'] },
    { category: 'Data & Storage', skills: ['PostgreSQL', 'PostGIS', 'pgvector', 'MongoDB', 'Redis'] },
    { category: 'System Design', skills: ['Async Job Queues', 'Idempotency & Retries', 'Caching', 'Rate Limiting', 'RBAC', 'Real-Time Streaming', 'Load Testing'] },
    { category: 'Cloud & Tools', skills: ['Google Cloud Platform (GCP)', 'Docker', 'GitHub Actions', 'Git', 'Playwright', 'k6', 'Vitest'] },
    { category: 'Familiar with', skills: ['AWS', 'Azure'] },
  ] as SkillCategory[],
  socials: [
    { label: 'GitHub', href: 'https://github.com/codefixxx' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ayush-mishra-2072961a3/' },
    { label: 'Email', href: 'mailto:ayushkmishra332@gmail.com' },
    { label: 'Phone', href: 'tel:+919821508733' },
  ],
  channels: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/codefixxx',
      href: 'https://github.com/codefixxx',
      badge: 'OPEN SOURCE & CODE',
      action: 'Inspect Repositories',
      description: 'Source code for the multi-agent assistant, civic-tech backend, and WebRTC experiments.',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/ayush-mishra',
      href: 'https://www.linkedin.com/in/ayush-mishra-2072961a3/',
      badge: 'CAREER & NETWORK',
      action: 'View Professional Profile',
      description: 'Work history and career updates.',
    },
    {
      id: 'email',
      label: 'Email',
      handle: 'ayushkmishra332@gmail.com',
      href: 'mailto:ayushkmishra332@gmail.com',
      badge: 'DIRECT INBOX',
      action: 'Send Message',
      description: 'Best way to reach me about roles or engineering work.',
    },
    {
      id: 'phone',
      label: 'Telephone & Direct Line',
      handle: '+91-9821508733',
      href: 'tel:+919821508733',
      badge: 'DIRECT CONTACT',
      action: 'Initiate Direct Call',
      description: 'Direct line for interviews or quick calls.',
    },
  ],
  glPalette: ['#090a0d', '#10b981', '#06b6d4'] as [string, string, string],
};

export const experiences: Experience[] = [
  {
    period: 'Jun. 2026 to Aug. 2026',
    role: 'AI Engineer Intern',
    organization: 'Infosys Springboard (Internal AI Assessment Platform)',
    location: 'Remote',
    focus: 'Conversational Voice AI & On-Device Computer Vision',
    description:
      'Built a real-time voice interview system with Ultravox and Django tool webhooks, moved face and gaze tracking into the browser with MediaPipe FaceLandmarker (WASM), and replaced per-turn LLM calls with idempotent Celery batch evaluation.',
    bullets: [
      'Built a real-time voice interview system (~713ms WebRTC call setup) with Ultravox and Django tool webhooks; a Celery pipeline pre-generates seed topics so calls start with no LLM wait',
      'Moved face and gaze tracking into the browser with MediaPipe FaceLandmarker (WASM), 473 landmarks sampled every 500ms, removing cloud GPU inference; telemetry streams as JSON snapshots every 2.5s',
      'Replaced per-turn LLM calls with thread-level Celery batch evaluation, made safe with idempotent DB locks (select_for_update); Postgres at 30ms p50 / 45ms p95; 57/57 tests plus Playwright E2E',
    ],
    technologies: ['WebRTC', 'Ultravox', 'Django', 'MediaPipe WASM', 'Celery', 'PostgreSQL', 'Playwright'],
  },
  {
    period: 'Jan. 2026 to Mar. 2026',
    role: 'Full Stack Developer Intern',
    organization: 'VLED Lab – Vi-Slides (AI-Powered Classroom Platform)',
    location: 'Remote',
    focus: 'TypeScript Backend & Generative AI Classroom Integration',
    description:
      'Built a TypeScript Express backend using the repository pattern and dependency injection, added real-time classroom sync with Socket.io, and integrated Google Generative AI for student Q&A.',
    bullets: [
      'Built a TypeScript Express backend (repository pattern, dependency injection) with REST APIs and MongoDB transactions',
      'Implemented real-time classroom sync with Socket.io, plus JWT authentication and RBAC',
      'Integrated Google Generative AI for student Q&A, escalating to the teacher when the AI can’t answer',
    ],
    technologies: ['TypeScript', 'Express', 'Socket.io', 'Google Generative AI', 'MongoDB', 'JWT', 'RBAC'],
  },
  {
    period: 'Jul. 2026 to Oct. 2026',
    role: 'Open Source Contributor',
    organization: 'Tenali – Adaptive Math Learning Platform',
    location: 'Remote',
    focus: 'DAG Learning Paths & Centralized Validation Engine',
    description:
      'Designed DAG-based learning paths with Kahn’s topological sort across 69 modules and 104 prerequisite edges, added fetch-interceptor telemetry, and built a shared math parser and validator tested with Vitest.',
    bullets: [
      'Designed DAG-based learning paths with Kahn’s topological sort across 69 modules and 104 prerequisite edges; built the React roadmap UI with SVG progress tracking and streak-based mastery detection',
      'Added fetch-interceptor telemetry to track quiz performance across legacy micro-apps without changing backend APIs',
      'Built a shared math parser and validator (fractions, mixed numbers, scientific notation, coordinates) with 11/11 Vitest tests, removing false-positive answer checks',
    ],
    technologies: ['React', 'TypeScript', 'Node.js', 'Express', 'Vitest', 'SVG'],
  },
];

export const projects: Project[] = [
  {
    slug: 'multiagent-research-assistant',
    title: 'Multiagent Research Assistant',
    client: 'Distributed Multi-Agent Architecture',
    year: 2026,
    roles: ['LangGraph', 'FastAPI', 'Redis', 'Playwright', 'SSE', 'Docker'],
    summary:
      'Multi-agent research system (planner, researcher, reviewer, writer) using LangGraph’s Send API for parallel fan-out/fan-in, Redis checkpointing, SSRF-protected 3-tier scraping, and a citation validator.',
    liveUrl: 'https://multiagent-research-assistant-wmli.onrender.com/dashboard',
    codeUrl: 'https://github.com/codefixxx/Multiagent_Research_Assistant',
    video: {
      webm: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/mult_agent.webm',
      mp4: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/mult_agent.mp4',
      poster: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/mult_agent-poster.webp',
    },
    cover: {
      seed: 3.42,
      colors: ['#090a0d', '#10b981', '#06b6d4'],
      alt: 'Multiagent Research Assistant parallel orchestration graph and streaming pipeline topology',
    },
    metrics: [
      { label: 'Parallel E2E', value: '20.9s vs 29.6s (29% faster)' },
      { label: 'Cache Hits', value: '0.5ms via Redis' },
      { label: 'Verification', value: '212 Automated Tests' },
    ],
    bullets: [
      'Built a multi-agent research system (planner, researcher, reviewer, writer) using LangGraph’s Send API for parallel fan-out/fan-in; 4-sub-question runs complete in 20.9s via parallel execution vs 29.6s sequential (29% faster E2E)',
      'Added Redis checkpointing and an idempotency cache (0.5ms hits); verified with worker-crash chaos tests',
      'Built a 3-tier scraping fallback (HTTPX/Trafilatura → Jina Reader → Playwright) with SSRF protection, plus a citation validator that checks claims against sources and flags dead links',
      'Encrypted user API keys with AES-256-GCM (per-run AAD binding); SSE streaming under 250ms; 212 automated tests; containerized with Docker and deployed on Render',
    ],
    body: [
      {
        heading: 'Distributed Multi-Agent Orchestration',
        text: 'Built a multi-agent research system (planner, researcher, reviewer, writer) using LangGraph’s Send API and FastAPI for parallel fan-out/fan-in. Four-sub-question runs complete in 20.9s via parallel execution compared to 29.6s sequential (29% faster end-to-end).',
      },
      {
        heading: 'State Preservation & Chaos-Tested Recovery',
        text: 'Added an idempotency cache and Redis checkpointing so worker crashes or interrupted runs do not lose progress. Cache hits return in 0.5ms, and worker-crash chaos tests verify full state recovery.',
      },
      {
        heading: '3-Tier Scraping Fallback Pipeline',
        text: 'Built a web extraction pipeline that tries three layers in order: HTTPX/Trafilatura first, Jina Reader next, and Playwright for bot-protected pages, with SSRF protection and URL deduplication.',
      },
      {
        heading: 'Citation Verification, Key Security & Deployment',
        text: 'Built a citation validator that checks generated claims against retrieved sources and flags dead links. User-supplied API keys are encrypted with AES-256-GCM (per-run AAD binding), tokens stream over SSE in under 250ms, and the service is backed by 212 automated tests, containerized with Docker, and deployed on Render.',
      },
    ],
  },
  {
    slug: 'pothole-map',
    title: 'PotholeMap',
    client: 'Full-Stack Civic-Tech Platform',
    year: 2026,
    roles: ['PostgreSQL', 'PostGIS', 'pgvector', 'Redis', 'BullMQ', 'Node.js', 'k6'],
    summary:
      'Civic-tech platform linking citizens and municipal officers with PostGIS (ST_Contains) routing, 512-dim CLIP (pgvector HNSW) duplicate detection, Redis + BullMQ queues, and k6 load validation.',
    liveUrl: 'https://pothole-map-one.vercel.app/',
    codeUrl: 'https://github.com/codefixxx/Pothole_map',
    video: {
      webm: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/potholemap-launch.webm',
      mp4: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/potholemap-launch.mp4',
      poster: 'https://cdn.jsdelivr.net/gh/codefixxx/portfolio@media-1080p/public/videos/potholemap-launch-poster.webp',
    },
    cover: {
      seed: 8.19,
      colors: ['#090a0d', '#06b6d4', '#10b981'],
      alt: 'PotholeMap spatial routing and vector duplicate clustering topology',
    },
    metrics: [
      { label: 'Spatial + Vector', value: '512-dim CLIP + PostGIS' },
      { label: 'Load Burst', value: '841 req/s, 0 errors' },
      { label: 'Soak & Latency', value: '19ms p95 (90s), 116ms @ 150 VUs' },
    ],
    bullets: [
      'Built a civic-tech platform linking citizens and municipal officers, with 4-role RBAC, a 5-stage issue lifecycle and audit logging',
      'Routed reports to the right municipality with PostGIS (ST_Contains) and detected duplicates by combining 512-dim CLIP embeddings (pgvector HNSW) with spatial proximity queries',
      'Moved image processing, embeddings and notifications to Redis + BullMQ queues with dead-letter retries; 7 rate-limit policies',
      'Load tested with k6 (local production build): 0 system errors at 841 req/s burst, 116ms p95 at 150 VUs, and 19ms p95 over a 90s soak (5,340 requests)',
      'Deployed frontend/API on Vercel and BullMQ worker on Render with Upstash Redis; packaged full stack in Docker Compose with GitHub Actions CI',
    ],
    body: [
      {
        heading: 'Civic Governance & 4-Role RBAC',
        text: 'Built a civic-tech platform linking citizens and municipal officers. Designed a 4-role access control system governing a 5-stage issue lifecycle with validated state transitions and audit logging.',
      },
      {
        heading: 'PostGIS Routing & Hybrid Vector Deduplication',
        text: 'Routes incoming reports to the right municipality using PostGIS (ST_Contains) spatial queries and detects duplicate submissions by combining 512-dimensional CLIP embeddings (pgvector HNSW) with spatial proximity.',
      },
      {
        heading: 'Asynchronous Workers & Rate Limiting',
        text: 'Moved image processing, embeddings, and notifications into Redis and BullMQ queues with dead-letter retries, and enforced 7 API rate-limit policies to protect service availability.',
      },
      {
        heading: 'Load Testing & Production Deployment',
        text: 'Load tested with k6 on a local production build: 0 system errors at 841 req/s burst, 116ms p95 at 150 Virtual Users, and 19ms p95 over a 90s soak (5,340 requests). Deployed frontend/API on Vercel and the BullMQ worker on Render with Upstash Redis, packaged in Docker Compose with GitHub Actions CI.',
      },
    ],
  },
];
