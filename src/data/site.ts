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
    { title: 'GCP (Hack2Skill)', issuer: 'Google Cloud Platform / Hack2Skill' },
    { title: 'Deep Learning', issuer: 'Specialization' },
  ] as Certification[],
  skills: [
    { category: 'AI / ML', skills: ['LLMs', 'RAG', 'Multi-Agent Systems', 'LangGraph', 'Embeddings', 'Computer Vision', 'MediaPipe'] },
    { category: 'Backend', skills: ['Node.js', 'Express', 'FastAPI', 'REST APIs', 'WebSockets (Socket.io)', 'SSE', 'WebRTC', 'Celery', 'BullMQ', 'JWT', 'RBAC'] },
    { category: 'Languages', skills: ['JavaScript', 'TypeScript', 'Python', 'SQL'] },
    { category: 'Frontend', skills: ['React', 'Vite', 'SVG', 'Vitest'] },
    { category: 'Data & Storage', skills: ['PostgreSQL', 'PostGIS', 'MongoDB', 'Redis'] },
    { category: 'Systems & Concepts', skills: ['Distributed Systems', 'Idempotency', 'Async Pipelines', 'Low-Latency Systems', 'Chaos Testing', 'Load Testing (k6)'] },
    { category: 'Cloud & Tools', skills: ['Google Cloud Platform', 'Git', 'Playwright'] },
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
    organization: 'Infosys Springboard',
    location: 'Remote',
    focus: 'Conversational Voice AI & On-Device Computer Vision',
    description:
      'Built a sub-second conversational voice system and moved vision inference into the browser with WASM to remove cold starts and cloud GPU dependencies.',
    bullets: [
      'Built a sub-second conversational voice system under 700ms latency using WebRTC and Ultravox, with an async pre-caching pipeline that removed 6s of LLM cold-start delay',
      'Moved computer vision into the browser with MediaPipe WASM, running 473-landmark gaze and head-pose inference in 15 to 25ms, removing cloud GPU inference and cutting telemetry payload by 80%',
      'Improved LLM evaluation throughput by 65% by batching multi-turn interview threads with Celery, with idempotent scoring and <15ms API query times',
    ],
    technologies: ['WebRTC', 'Ultravox', 'MediaPipe WASM', 'Celery', 'LLMs', 'Python'],
  },
  {
    period: 'Open Source',
    role: 'Open Source Contributor',
    organization: 'Tenali, Adaptive Math Learning Platform',
    location: 'Remote',
    focus: 'DAG Learning Paths & Centralized Validation Engine',
    description:
      'Built DAG learning paths across 90+ modules, added non-invasive quiz telemetry across micro-apps, and wrote a math parsing and validation engine tested with Vitest.',
    bullets: [
      'Built DAG learning paths with topological sorting across 90+ interactive modules, plus a React roadmap UI with SVG progress tracking and adaptive mastery detection',
      'Added non-invasive telemetry to track quiz performance across 90+ micro-apps without modifying legacy APIs',
      'Built a centralized math parser and validation engine for fractions, mixed numbers, scientific notation, and coordinates with Vitest coverage, fixing validation false positives',
    ],
    technologies: ['React 19', 'Node.js', 'Express', 'Vitest', 'SVG', 'Vite'],
  },
  {
    period: 'Jan. 2026 to Mar. 2026',
    role: 'Full Stack Developer Intern',
    organization: 'VLED Lab, Vi-Slides AI Classroom Platform',
    location: 'Remote',
    focus: 'TypeScript Backend & Generative AI Classroom Integration',
    description:
      'Built a TypeScript Express backend using the repository pattern and dependency injection, added real-time classroom sync with Socket.io, and integrated Google Generative AI for student Q&A.',
    bullets: [
      'Built a TypeScript Express backend using the repository pattern and dependency injection, designed REST APIs, and managed MongoDB transactions',
      'Added real-time classroom sync with Socket.io, plus JWT authentication and role-based access control',
      'Integrated Google Generative AI for student Q&A with teacher escalation',
    ],
    technologies: ['TypeScript', 'Express', 'Socket.io', 'Google Generative AI', 'MongoDB', 'JWT', 'RBAC'],
  },
];

export const projects: Project[] = [
  {
    slug: 'multiagent-research-assistant',
    title: 'Multiagent Research Assistant',
    client: 'Distributed Multi-Agent Architecture',
    year: 2026,
    roles: ['LangGraph', 'FastAPI', 'Redis 8', 'Playwright', 'SSE'],
    summary:
      'Distributed multi-agent research assistant running 5 specialized agents via parallel fan-out/fan-in, Redis checkpointers, and an automated Citation Validator & RAG Scorer.',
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
      { label: 'Latency Reduction', value: '70%, under 30s' },
      { label: 'Cache Hits', value: '0.5ms via Redis' },
      { label: 'Verification', value: '202 Automated Tests' },
    ],
    bullets: [
      'Built a distributed multi-agent system with 5 specialized agents running via parallel fan-out/fan-in, cutting research latency by 70% to under 30s',
      'Prevented state loss on crashes with Redis checkpointers and an idempotency cache with 0.5ms cache hits, with recovery verified through chaos testing',
      'Built a 3-tier scraping fallback pipeline using HTTPX, Jina Reader, and Playwright Stealth with URL deduplication',
      'Built a Citation Validator & RAG Scorer that checks claims against source snippets to catch unsupported citations',
      'Secured user-supplied API keys with AES-256-GCM encryption and in-memory zeroization, streaming over <250ms SSE backed by 202 automated tests',
    ],
    body: [
      {
        heading: 'Distributed Multi-Agent Orchestration',
        text: 'Built a distributed multi-agent system with LangGraph and FastAPI that runs 5 specialized agents in parallel via fan-out/fan-in. Splitting the work across agents cut research latency by 70%, finishing multi-source runs in under 30 seconds.',
      },
      {
        heading: 'State Preservation & Chaos-Tested Recovery',
        text: 'Added an idempotency cache and Redis checkpointers so node crashes or interrupted processes do not lose progress. Cache hits return in 0.5ms, and automated chaos tests verify full state recovery after failures.',
      },
      {
        heading: '3-Tier Scraping Fallback Pipeline',
        text: 'Built a web extraction pipeline that tries three layers in order: fast HTTPX requests first, Jina Reader next, and Playwright Stealth for bot-protected pages, deduplicating canonical URLs along the way.',
      },
      {
        heading: 'Citation Verification & Key Security',
        text: 'Built a Citation Validator and RAG Scorer that checks generated claims against retrieved source snippets and flags unsupported citations. User-supplied API keys are encrypted with AES-256-GCM and zeroized in memory, while tokens stream over Server-Sent Events in under 250ms, backed by 202 automated tests.',
      },
    ],
  },
  {
    slug: 'pothole-map',
    title: 'PotholeMap',
    client: 'Full-Stack Civic-Tech Platform',
    year: 2026,
    roles: ['PostgreSQL', 'PostGIS', 'Redis', 'BullMQ', 'Node.js', 'k6'],
    summary:
      'Full-stack civic-tech platform linking citizens and municipal authorities with PostGIS spatial routing, 512-dim embedding duplicate detection, and Redis + BullMQ workers.',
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
      { label: 'Spatial Routing', value: '512-dim Embeddings + PostGIS' },
      { label: 'Rate-Limit Policies', value: '7 API Enforcement Rules' },
      { label: 'Load Test Proof', value: '0 to 150 VUs in k6' },
    ],
    bullets: [
      'Built a full-stack civic-tech platform linking citizens and municipal authorities, with a 4-role RBAC system, a 5-stage ticket lifecycle, governed transitions, and audit logging',
      'Implemented PostGIS municipal routing and hybrid duplicate detection using 512-dim embeddings plus spatial proximity',
      'Offloaded image optimization, embeddings, and notifications to Redis + BullMQ, and enforced 7 API rate-limit policies',
      'Validated performance with k6 load tests from 0 to 150 VUs and a 30-VU, 90-second soak test',
    ],
    body: [
      {
        heading: 'Civic Governance & 4-Role RBAC',
        text: 'Built a civic-tech platform connecting citizens and municipal authorities. Designed a 4-role access control system governing a 5-stage ticket lifecycle with validated state transitions and audit logging.',
      },
      {
        heading: 'PostGIS Routing & Hybrid Vector Deduplication',
        text: 'Routes incoming reports to municipal departments using PostGIS spatial queries and groups duplicate submissions using 512-dimensional embeddings alongside geographic proximity.',
      },
      {
        heading: 'Asynchronous Workers & Queue Optimization',
        text: 'Moved image compression, embedding generation, and push notifications into Redis and BullMQ background queues, and enforced 7 API rate-limiting policies to protect service availability.',
      },
      {
        heading: 'Load Testing & Soak Test Validation',
        text: 'Tested backend throughput with k6 load suites, ramping from 0 to 150 Virtual Users and running a 90-second soak test at 30 Virtual Users with no memory leaks.',
      },
    ],
  },
];
