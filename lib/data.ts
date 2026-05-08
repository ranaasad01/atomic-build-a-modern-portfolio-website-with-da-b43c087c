export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  level: number; // 1-5
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export const personalInfo = {
  name: "Alex Morgan",
  title: "Full-Stack Developer",
  tagline: "I craft beautiful, performant web experiences that users love.",
  bio: "I'm a passionate full-stack developer with 5+ years of experience building scalable web applications. I specialize in React, Next.js, and Node.js, with a strong eye for design and user experience. When I'm not coding, you'll find me contributing to open source or exploring the latest in web technology.",
  location: "San Francisco, CA",
  availability: "Open to opportunities",
  email: "alex@alexmorgan.dev",
  github: "https://github.com/alexmorgan",
  linkedin: "https://linkedin.com/in/alexmorgan",
  twitter: "https://twitter.com/alexmorgan",
  yearsExperience: 5,
  projectsCompleted: 40,
  happyClients: 25,
};

export const skillCategories: SkillCategory[] = [
  {
    category: "Frontend",
    skills: [
      { name: "React", level: 5 },
      { name: "Next.js", level: 5 },
      { name: "TypeScript", level: 5 },
      { name: "Tailwind CSS", level: 5 },
      { name: "Framer Motion", level: 4 },
      { name: "Vue.js", level: 3 },
      { name: "GraphQL", level: 4 },
      { name: "Sass/SCSS", level: 4 },
    ],
  },
  {
    category: "Backend",
    skills: [
      { name: "Node.js", level: 5 },
      { name: "Express", level: 5 },
      { name: "PostgreSQL", level: 4 },
      { name: "MongoDB", level: 4 },
      { name: "Prisma", level: 4 },
      { name: "Redis", level: 3 },
      { name: "REST APIs", level: 5 },
      { name: "tRPC", level: 4 },
    ],
  },
  {
    category: "Tools & DevOps",
    skills: [
      { name: "Git & GitHub", level: 5 },
      { name: "Docker", level: 4 },
      { name: "Vercel", level: 5 },
      { name: "AWS", level: 3 },
      { name: "CI/CD", level: 4 },
      { name: "Figma", level: 4 },
      { name: "Jest", level: 4 },
      { name: "Playwright", level: 3 },
    ],
  },
];

export const projects: Project[] = [
  {
    slug: "nexus-dashboard",
    title: "Nexus Dashboard",
    description:
      "A real-time analytics dashboard for SaaS businesses with live charts, user management, and billing integration.",
    longDescription:
      "Nexus Dashboard is a comprehensive analytics platform built for modern SaaS businesses. It features real-time data visualization with interactive charts, a full user management system with role-based access control, Stripe billing integration, and a customizable widget system. The app handles millions of events per day with sub-second query performance thanks to a carefully optimized PostgreSQL schema and Redis caching layer.",
    image: "https://cdn.dribbble.com/userupload/11357115/file/original-fb91fc0d58f7a44660d0a5234688b8ed.png?resize=2048x1536&vertical=center",
    tags: ["Next.js", "TypeScript", "PostgreSQL", "Redis", "Stripe", "Recharts"],
    liveUrl: "https://nexus-demo.vercel.app",
    githubUrl: "https://github.com/alexmorgan/nexus-dashboard",
    featured: true,
  },
  {
    slug: "orbit-chat",
    title: "Orbit Chat",
    description:
      "A real-time messaging app with end-to-end encryption, file sharing, and threaded conversations.",
    longDescription:
      "Orbit Chat is a modern messaging platform that prioritizes privacy and performance. Built with WebSockets for real-time communication, it features end-to-end encryption using the Signal Protocol, file and media sharing with S3 storage, threaded conversations, emoji reactions, and read receipts. The mobile-first design ensures a seamless experience across all devices.",
    image: "https://is1-ssl.mzstatic.com/image/thumb/Purple211/v4/6d/fe/8a/6dfe8a16-32f7-4f94-4d3e-b0de8715b74a/AppIcon-1x_U007emarketing-0-11-0-85-220-0.png/1200x630wa.jpg",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "AWS S3", "WebCrypto"],
    liveUrl: "https://orbit-chat.app",
    githubUrl: "https://github.com/alexmorgan/orbit-chat",
    featured: true,
  },
  {
    slug: "flora-ecommerce",
    title: "Flora E-Commerce",
    description:
      "A full-featured online plant store with inventory management, cart, and Stripe checkout.",
    longDescription:
      "Flora is a beautifully designed e-commerce platform for a boutique plant shop. It features a product catalog with advanced filtering, a persistent shopping cart, wishlist functionality, Stripe payment processing, order tracking, and an admin dashboard for inventory management. The site achieves a perfect Lighthouse score with optimized images and server-side rendering.",
    image: "https://aed754749a87ecd002fb.cdn6.editmysite.com/uploads/b/aed754749a87ecd002fb77d19c3815bf27982539692967c5279685c8db956fa1/2025-12-05_09-47-00_1764949647.jpg?width=2400&optimize=medium",
    tags: ["Next.js", "Prisma", "PostgreSQL", "Stripe", "Tailwind CSS", "Vercel"],
    liveUrl: "https://flora-store.vercel.app",
    githubUrl: "https://github.com/alexmorgan/flora-ecommerce",
    featured: true,
  },
  {
    slug: "codeflow-ide",
    title: "CodeFlow IDE",
    description:
      "A browser-based code editor with syntax highlighting, live preview, and AI-powered autocomplete.",
    longDescription:
      "CodeFlow is a powerful browser-based IDE that brings desktop-class editing to the web. It features Monaco Editor integration for rich syntax highlighting, a live HTML/CSS/JS preview pane, AI-powered code completion via OpenAI, collaborative editing with CRDTs, and a file system abstraction using the Origin Private File System API. Supports 40+ programming languages.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSH6Xu9O-ak14TFn2mact4E_JImrY-crtSxPA&s",
    tags: ["React", "Monaco Editor", "WebAssembly", "OpenAI", "CRDTs", "TypeScript"],
    liveUrl: "https://codeflow-ide.dev",
    githubUrl: "https://github.com/alexmorgan/codeflow-ide",
    featured: false,
  },
  {
    slug: "pulse-fitness",
    title: "Pulse Fitness",
    description:
      "A workout tracking app with custom plan builder, progress charts, and social challenges.",
    longDescription:
      "Pulse Fitness is a comprehensive workout tracking application that helps users achieve their fitness goals. Features include a drag-and-drop workout plan builder, exercise library with 500+ movements, progress tracking with charts, personal records, social challenges with friends, and Apple Health / Google Fit integration. Built with a React Native frontend and a GraphQL API.",
    image: "https://devnotes.it/assets/blog/dev-espresso/dev-espresso-01-grow-with-ai.en.jpg",
    tags: ["React Native", "GraphQL", "Node.js", "PostgreSQL", "HealthKit", "Expo"],
    githubUrl: "https://github.com/alexmorgan/pulse-fitness",
    featured: false,
  },
  {
    slug: "devnotes-ai",
    title: "DevNotes AI",
    description:
      "An AI-powered note-taking app for developers with code snippets, tagging, and semantic search.",
    longDescription:
      "DevNotes AI is a developer-focused note-taking tool that supercharges your knowledge management. It features a rich Markdown editor with syntax-highlighted code blocks, AI-powered semantic search using vector embeddings, automatic tagging and categorization, GitHub Gist sync, and a public sharing feature. Notes are stored locally with optional cloud sync via Supabase.",
    image: "https://blog.mirrorfolio.com/_next/image?url=https%3A%2F%2Fcdn.hashnode.com%2Fres%2Fhashnode%2Fimage%2Fupload%2Fv1768740557507%2F2aa3b4fe-9223-4969-8906-47bf01e37007.png&w=3840&q=75",
    tags: ["Next.js", "OpenAI", "Supabase", "pgvector", "Tiptap", "TypeScript"],
    liveUrl: "https://devnotes-ai.vercel.app",
    githubUrl: "https://github.com/alexmorgan/devnotes-ai",
    featured: false,
  },
];
