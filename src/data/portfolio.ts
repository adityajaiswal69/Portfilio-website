// All portfolio content lives here. Edit this file to update the site.
// Project links: fill in `live` and `github` for each project when ready —
// empty strings show a "Link coming soon" label instead of a button.

export const profile = {
  name: "Aditya Jaiswal",
  firstName: "Aditya",
  lastName: "Jaiswal",
  roles: [
    "AI Full-Stack Developer",
    "Software Engineer",
    "LLM Product Builder",
    "SaaS Architect",
  ],
  tagline:
    "I build production SaaS platforms, AI assistants and business automation — end to end.",
  location: "Siliguri, West Bengal, India",
  email: "adityajaiswal5007@gmail.com",
  phone: "+91 6294692232",
  linkedin: "https://www.linkedin.com/in/aditya-jaiswal-web",
  github: "https://github.com/adityajaiswal69",
  website: "https://aditya-jaiz.vercel.app/",
  resume: "", // e.g. "/Aditya-Jaiswal-CV.pdf" after placing the file in /public
  summary:
    "Software engineer with 2+ years of hands-on experience, including internships, building production multi-tenant SaaS platforms, AI assistants, and business websites end to end. Skilled across Next.js and React frontends; FastAPI, NestJS and Laravel backends; PostgreSQL; and LLM features built on Anthropic Claude, Google Gemini and Groq. Shipped WhatsApp Business automation, billing and payment integrations, and Docker-based deployments for real clients.",
};

// Photos live in /public/images — swap files there to change them.
export const photos = {
  avatar: "/images/aditya-avatar.jpg", // Hero circle (square face crop of the portrait)
  portrait: "/images/aditya-portrait.jpg", // About card
  side: "/images/aditya-side.jpg", // Contact section
  mountains: "/images/aditya-mountains.webp", // "Beyond the code" scroll-expand
};

export const stats = [
  { value: 2, suffix: "+", label: "Years building" },
  { value: 300, suffix: "+", label: "Production commits" },
  { value: 3, suffix: "", label: "Companies" },
  { value: 4, suffix: "+", label: "Shipped products" },
];

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "PHP", "SQL", "HTML5", "CSS3"],
  },
  {
    group: "Frontend",
    items: [
      "Next.js",
      "React 19",
      "React Native (Expo)",
      "Vite",
      "Tailwind CSS",
      "Bootstrap",
      "shadcn/ui",
      "Framer Motion",
      "GSAP",
      "TanStack Query",
    ],
  },
  {
    group: "Backend",
    items: [
      "NestJS",
      "FastAPI",
      "Laravel",
      "Node.js",
      "Prisma",
      "TypeORM",
      "SQLAlchemy",
      "Alembic",
      "Celery",
      "Redis",
      "Socket.IO",
      "REST APIs",
    ],
  },
  {
    group: "Databases",
    items: ["PostgreSQL", "Supabase (Auth, RLS, Storage)", "Snowflake", "MySQL"],
  },
  {
    group: "AI / LLM",
    items: [
      "Anthropic Claude SDK",
      "Tool use & model routing",
      "Google Gemini",
      "Groq",
      "MCP servers",
      "AI image generation",
    ],
  },
  {
    group: "Integrations",
    items: [
      "WhatsApp Business Cloud API",
      "Meta Graph API",
      "Razorpay",
      "Shopify",
      "WooCommerce",
      "Tally",
      "WordPress",
    ],
  },
  {
    group: "DevOps & Tools",
    items: ["Docker", "Nginx", "Vercel", "Hostinger", "Git/GitHub", "Postman", "VS Code"],
  },
];

export const marquee = [
  "Next.js",
  "React",
  "TypeScript",
  "FastAPI",
  "NestJS",
  "PostgreSQL",
  "Claude",
  "Gemini",
  "Supabase",
  "Docker",
  "GSAP",
  "WhatsApp API",
];

export const experience = [
  {
    role: "Software Engineer",
    company: "SarasNova Insights",
    location: "Kolkata",
    period: "Oct 2025 — Present",
    subtitle: "Vyaapaar IQ (multi-tenant business SaaS) & SarasNova AI CFO",
    points: [
      "Contributed 300+ commits to a production monorepo spanning FastAPI, Next.js 16, an Expo mobile app, Celery/Redis workers, Docker and Nginx.",
      "Implemented WhatsApp Business features for messaging, bulk marketing campaigns with audience targeting, and campaign cost tracking.",
      "Designed a credit-based billing wallet with separate WhatsApp and AI balances, Razorpay payments, an admin pricing editor and credit analytics.",
      "Built admin tooling (Tenant Console, per-tenant entitlements, idempotent wallet ledger) and shipped security fixes plus CRM and AI analytics modules.",
      "Developed AI CFO features for cash forecasts, what-if analysis, reports and reminders.",
    ],
    tags: ["FastAPI", "Next.js 16", "Expo", "Celery", "Redis", "Docker", "Razorpay"],
  },
  {
    role: "Software Developer",
    company: "OMX Digital Pvt. Ltd.",
    location: "Siliguri",
    period: "Feb 2025 — Sep 2025",
    subtitle: "Software Developer (Jun – Sep 2025) · Software Developer Intern (Feb – May 2025)",
    points: [
      "Added advanced chatbot features to the WhatsApp automation platform for business communication.",
      "Delivered a full e-commerce application for a uniform seller, including a custom design tool powered by AI image generation.",
      "Modernized the company CRM in Laravel, improving the UI and feature performance.",
      "Built and deployed commercial websites with WordPress and React, plus SEO-optimized landing pages in Next.js.",
    ],
    tags: ["WhatsApp API", "Laravel", "React", "Next.js", "WordPress", "AI Images"],
  },
  {
    role: "Web Developer Intern",
    company: "CodSoft",
    location: "Remote",
    period: "Sep 2024 — Feb 2025",
    subtitle: "Real-world internship program",
    points: [
      "Created responsive web projects with HTML, CSS and JavaScript as part of a real-world internship program.",
    ],
    tags: ["HTML", "CSS", "JavaScript"],
  },
];

export type Project = {
  title: string;
  kicker: string;
  description: string;
  highlights: string[];
  tech: string[];
  live: string;
  github: string;
  accent: string;
};

export const projects: Project[] = [
  {
    title: "NQAS AI",
    kicker: "Healthcare Quality Assessment Platform",
    description:
      "Helps Ayushman Arogya Mandir health centers prepare for NHSRC NQAS certification with multi-page assessments and an AI co-pilot.",
    highlights: [
      "AI readiness score, AI action plans & eligibility judgment",
      "Mock interviews and an image-based compliance checker",
      "Supabase Auth + row-level security; storage in Supabase or Snowflake",
    ],
    tech: ["Next.js", "Supabase", "Claude", "Gemini", "Groq"],
    live: "",
    github: "",
    accent: "rgba(132, 94, 247, 0.35)",
  },
  {
    title: "WhatsApp CRM & Chatbot",
    kicker: "Multi-tenant Communication Platform",
    description:
      "A multi-tenant CRM with a drag-and-drop chatbot flow builder and a unified inbox across WhatsApp, Facebook, Instagram and email.",
    highlights: [
      "Drag-and-drop chatbot flow builder",
      "Bulk campaigns & Razorpay payment links",
      "Shopify / WooCommerce sync",
    ],
    tech: ["NestJS", "React", "PostgreSQL", "Socket.IO"],
    live: "",
    github: "",
    accent: "rgba(34, 197, 94, 0.3)",
  },
  {
    title: "Vikash Travels",
    kicker: "Tour Booking Website & Admin CMS",
    description:
      "A server-rendered travel site with SEO-friendly package pages, an inquiry system and a full admin CMS.",
    highlights: [
      "SEO-friendly, server-rendered package pages",
      "Auth.js admin panel with inquiry management",
      "Tiptap rich-text editor with Vercel Blob uploads",
    ],
    tech: ["Next.js 15", "Prisma", "PostgreSQL", "Auth.js"],
    live: "",
    github: "",
    accent: "rgba(56, 189, 248, 0.32)",
  },
  {
    title: "Jaimini Group & Vaishnavi Enterprises",
    kicker: "Client Websites",
    description:
      "An animated corporate site and product landing page for Jaimini Group, plus a 19-page statically generated catalog for an aluminum recycling company.",
    highlights: [
      "Scroll-driven GSAP & Framer Motion animations",
      "Product landing page for Jaimini Group",
      "19-page statically generated catalog site",
    ],
    tech: ["Next.js", "Tailwind", "GSAP", "Framer Motion"],
    live: "",
    github: "",
    accent: "rgba(244, 114, 182, 0.32)",
  },
];

export const education = [
  {
    title: "BCA — Bachelor of Computer Applications",
    place: "Inspiria Knowledge Campus",
    period: "2022 — 2025",
    detail: "CGPA: 7.06 / 10",
  },
  {
    title: "Higher Secondary",
    place: "Alipurduar Hindi Madhyamik Vidyalaya",
    period: "2022",
    detail: "78.2%",
  },
];

export const certifications = [
  "Full-Stack Development",
  "HTML & CSS",
  "Introduction to Database Management Systems",
  "Member of the Computing Club — organized inter-college gaming tournaments",
];
