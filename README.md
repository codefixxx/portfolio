# Portfolio

Personal portfolio built with Next.js App Router, TypeScript, GSAP, and WebGL shaders.

## Overview

Dark layout set in Space Grotesk and Space Mono. The background renders a WebGL flow field that reacts to mouse movement without external image assets, and GSAP handles scroll and page transitions with reduced-motion fallbacks.

## Featured projects

### 1. [Multiagent Research Assistant](https://github.com/codefixxx/Multiagent_Research_Assistant)

- Stack: LangGraph, FastAPI, Redis 8, Playwright, SSE
- Live demo: [Render Dashboard](https://multiagent-research-assistant-wmli.onrender.com/dashboard)
- Distributed research workflow running 5 specialized agents in parallel with Redis checkpointers and citation verification.

### 2. [PotholeMap](https://github.com/codefixxx/Pothole_map)

- Stack: PostgreSQL, PostGIS, Redis, BullMQ, Node.js, k6
- Live demo: [Vercel Deployment](https://pothole-map-one.vercel.app/)
- Civic-tech platform connecting citizens and municipal authorities using PostGIS spatial routing, 512-dim embedding deduplication, and BullMQ queues.

## Tech stack

- [Next.js](https://nextjs.org/) App Router and Turbopack
- TypeScript
- Custom CSS with fluid typography and CSS variables
- GSAP, ScrollTrigger, and SplitText
- WebGL and OGL shaders

## Getting started

Requires Node.js 18.17+ and a package manager such as npm, yarn, pnpm, or bun.

```bash
git clone https://github.com/codefixxx/portfolio.git
cd portfolio
npm install
```

Run the development server at [http://localhost:3000](http://localhost:3000):

```bash
npm run dev
```

Build and start for production:

```bash
npm run build
npm run start
```

## License

MIT
