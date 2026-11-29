export interface ProjectItem {
  id: string
  index: string
  title: string
  category: string
  year: string
  summary: string
  architectureNote: string
  stack: string[]
  image: string | null
  liveUrl: string | null
  repoUrl: string | null
  isPlaceholder: boolean
}

export interface StackCategory {
  id: string
  title: string
  subtitle: string
  items: {
    name: string
    iconKey:
      | "nextjs"
      | "react"
      | "typescript"
      | "tailwind"
      | "nodejs"
      | "express"
      | "graphql"
      | "rest"
      | "postgresql"
      | "mongodb"
      | "prisma"
      | "redis"
      | "docker"
      | "aws"
      | "git"
      | "vercel"
  }[]
}

export const PORTFOLIO_PROFILE = {
  monogram: "DAS",
  name: "Dil Afsana Swarna",
  role: "Fullstack Developer",
  availability: "Available for Fullstack Roles & Select Commissions",
  headline: "Engineering resilient systems with architectural restraint.",
  subheadline:
    "I design and build end-to-end web applications—from type-safe APIs and relational data models to tactile, high-precision user interfaces.",
  about: {
    heading: "Bridging backend rigor with editorial craft.",
    paragraphs: [
      "As a Fullstack Developer, I approach software as a cohesive system. Every database schema, API boundary, and interface state is structured for clarity, speed, and long-term maintainability.",
      "From Next.js and React on the client to Node.js, PostgreSQL, and containerized cloud deployments on the server, I focus on shipping production software that feels effortless to use.",
    ],
    highlights: [
      { label: "Focus", value: "End-to-End Type Safety" },
      { label: "Architecture", value: "Modular & Scalable" },
      { label: "Craft", value: "Performance-First UI" },
    ],
  },
  portrait: {
    src: null as string | null, // Replace with "/images/portrait.jpg" when ready
    alt: "Dil Afsana Swarna",
    caption: "Portrait Placeholder — Drop your photo in public/images/",
  },
  contact: {
    email: "hello@dilafsana.dev", // Placeholder email — update when ready
    location: "Dhaka, Bangladesh · Remote Worldwide",
    githubUrl: "https://github.com/",
    linkedinUrl: "https://linkedin.com/",
  },
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "frontend",
    title: "Frontend Architecture",
    subtitle: "Component systems, SSR/RSC, and motion choreography",
    items: [
      { name: "Next.js", iconKey: "nextjs" },
      { name: "React", iconKey: "react" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Tailwind CSS", iconKey: "tailwind" },
    ],
  },
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Distributed services, auth flows, and type-safe contracts",
    items: [
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express", iconKey: "express" },
      { name: "GraphQL", iconKey: "graphql" },
      { name: "REST APIs", iconKey: "rest" },
    ],
  },
  {
    id: "database",
    title: "Data & Persistence",
    subtitle: "Relational modeling, caching layers, and query tuning",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "Prisma ORM", iconKey: "prisma" },
      { name: "Redis", iconKey: "redis" },
    ],
  },
  {
    id: "devops",
    title: "Cloud & Delivery",
    subtitle: "Containerization, CI/CD pipelines, and edge deployment",
    items: [
      { name: "Docker", iconKey: "docker" },
      { name: "AWS", iconKey: "aws" },
      { name: "Git", iconKey: "git" },
      { name: "Vercel", iconKey: "vercel" },
    ],
  },
]

export const PLACEHOLDER_PROJECTS: ProjectItem[] = [
  {
    id: "project-01",
    index: "01",
    title: "Commerce & Inventory Engine",
    category: "Fullstack Platform · Placeholder",
    year: "2026",
    summary:
      "Placeholder case study for a multi-tenant commerce platform with real-time stock synchronization, role-based admin controls, and checkout orchestration.",
    architectureNote: "Next.js App Router · PostgreSQL · Prisma · Stripe Webhooks",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
    image: null,
    liveUrl: null,
    repoUrl: null,
    isPlaceholder: true,
  },
  {
    id: "project-02",
    index: "02",
    title: "Real-Time Operations Workspace",
    category: "SaaS Application · Placeholder",
    year: "2026",
    summary:
      "Placeholder case study for a collaborative team workspace featuring optimistic UI updates, background job queues, and granular audit logging.",
    architectureNote: "React · Node.js · Redis Pub/Sub · WebSockets",
    stack: ["React", "Node.js", "Redis", "Tailwind CSS"],
    image: null,
    liveUrl: null,
    repoUrl: null,
    isPlaceholder: true,
  },
  {
    id: "project-03",
    index: "03",
    title: "FinTech Analytics & Ledger API",
    category: "Backend & Dashboard · Placeholder",
    year: "2025",
    summary:
      "Placeholder case study for an idempotent financial ledger service paired with an executive reporting dashboard and CSV/PDF export pipeline.",
    architectureNote: "TypeScript · Express · PostgreSQL · AWS S3",
    stack: ["TypeScript", "Express", "PostgreSQL", "AWS"],
    image: null,
    liveUrl: null,
    repoUrl: null,
    isPlaceholder: true,
  },
  {
    id: "project-04",
    index: "04",
    title: "Editorial Publishing CMS",
    category: "Fullstack Web App · Placeholder",
    year: "2025",
    summary:
      "Placeholder case study for a headless publishing studio with draft versioning, media optimization, and edge-cached public reading routes.",
    architectureNote: "Next.js · GraphQL · MongoDB · Vercel Edge",
    stack: ["Next.js", "GraphQL", "MongoDB", "Vercel"],
    image: null,
    liveUrl: null,
    repoUrl: null,
    isPlaceholder: true,
  },
]
