/*
 * ============================================================================
 * askJun Portfolio Data
 * All professional content aligned with the latest CV (2026-12-18)
 * ============================================================================
 */

export interface Experience {
  company: string;
  role: string;
  location: string;
  period: string;
  bullets: string[];
  logo?: string;
  color: string;
  /** Question asked when this employer is clicked in the dossier timeline */
  askPrompt: string;
}

export interface Skill {
  name: string;
  category: "ai" | "fullstack" | "fde";
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export const PROFILE = {
  name: "Jun Boh",
  fullName: "Boh Ze Jun",
  nickname: "Jun",
  title: "Fullstack AI Agent Engineer",
  tagline: "Production LLM Systems & Embedded Product Delivery",
  summary:
    "Fullstack AI Agent Engineer with 7+ years owning 0-to-1 delivery—embedding with business, product & partner teams to diagnose pain points, prototype UI/UX, and ship production systems across backend, web, mobile (iOS/Android), and LLM agent runtimes. At Meta / Manus AI, launched partner-integrated Cue travel bookings, own the AI game-dev & 3D vertical (~4,000 DAU), and built Jev intent classification, sub-agent orchestration & dynamic LLM routing. Outcomes: $1.5M/yr savings & est. 2x faster deal closes (Bank of Singapore, CEO Recognition award), EU GDPR compliance (TikTok, Employee Rockstar award), >90% latency cut (Instawork), & 50+ payment integrations at ~8M DAU (HoYoverse).",
  location: "Singapore",
  email: "boh.ze.jun@gmail.com",
  linkedin: "https://linkedin.com/in/junboh",
  github: "https://github.com/junnyboi",
};

export const EXPERIENCES: Experience[] = [
  {
    company: "Meta / Manus AI",
    askPrompt: "Tell me about his work at Meta / Manus AI",
    role: "Fullstack AI Agent Engineer",
    location: "Singapore",
    period: "Feb 2026 — Present",
    color: "#1877F2",
    bullets: [
      "Partner-Integrated Workflows (Cue): Owned full-stack delivery through live launch of hotel, flight, train, and transfer booking workflows across backend, web, mobile (iOS/Android), and agent codebases—partnering with external travel providers to scope integrations, prototype conversational booking UX, and balance agent response speed against answer correctness and token usage.",
      "0-to-1 Vertical Ownership (Game Dev & 3D): End-to-end platform owner for Manus AI's game-dev vertical—driving product strategy, UI/UX prototyping, and foundational tooling for AI game creation and 3D generation, rigging, and animation, simplifying the asset-to-game pipeline to reach ~4,000 average DAU with strong user adoption.",
      "LLM Agent Runtime & Dynamic Routing: Engineered core agent runtime architecture—shipping prompt intent classification (Jev), coordinator and sub-agent (subtask) orchestration, and dynamic LLM model routing to production; classifies complex user requests (e.g., large-deal negotiations) and routes personal agents to stronger models, earning early global user feedback on task outcomes and cost savings.",
      "Human-AI Product UI & Rollout: Architected stateful React/TypeScript interfaces across PC and mobile—shipping real-time streaming multi-turn chat, context/state management, scheduled tasks, document previews, multi-user artifact collaboration, and billing.",
    ],
  },
  {
    company: "Instawork",
    askPrompt: "What did he build at Instawork?",
    role: "Senior Full Stack Software Engineer",
    location: "Singapore",
    period: "Jul 2025 — Jan 2026",
    color: "#6366F1",
    bullets: [
      "Automated multi-recruiter partner communication and shift-booking workflows by extending Sendbird group channels and integrating an AI booking bot across partner web and Pro mobile (Hyperview) in React, TypeScript, and Python (Django).",
      "Unblocked large enterprise partners experiencing ~20s page loads by resolving a legacy N+1 query bottleneck (cutting load latency >90%), and shipped end-to-end two-sided post-gig ratings that boosted trial-shift rating completion by 20%.",
    ],
  },
  {
    company: "HoYoverse",
    askPrompt: "What did he build at HoYoverse?",
    role: "Senior Frontend Software Engineer",
    location: "Singapore / Shanghai",
    period: "Jul 2022 — Jul 2025",
    color: "#00C8FF",
    bullets: [
      "Integrated 50+ payment providers across 100+ countries (Vue.js, TypeScript) for web top-up, in-game cashier, and auth flows across 5 flagship titles on mobile, PC, and consoles—supporting ~8M DAU, ~SGD 5M/day, ~15M 48h launch sign-ups, and ~USD $57M across ~70M launch-week downloads at sub-second latency.",
      "Partnered with Backend/SRE and ops/finance stakeholders to cut frontend live-ops incidents by 30% and ship internal analytics dashboards powering global event strategy and automated reporting.",
      "Keynote speaker at SINFO 2024 (Lisbon, Portugal) on global payment and frontend architecture serving ~8M DAU across 100+ countries.",
    ],
  },
  {
    company: "TikTok, ByteDance",
    askPrompt: "What did he build at TikTok?",
    role: "Full Stack Software Engineer",
    location: "Singapore",
    period: "Jun 2021 — Jul 2022",
    color: "#000000",
    bullets: [
      "Delivered EU GDPR and data-residency compliance for payments under a hard regulatory deadline—rebuilding merchant, advertiser, and admin portals (React, Node.js BFF, Go) with data separation, consent, and audit logging, averting potential multi-million-euro fines.",
      "Partnered closely with product and backend teams to design a reusable API-driven UI rendering framework (user-configurable responses) and regionalized payment flows enabling EU/US operations without cross-border data transfer (ByteDance Employee Rockstar Award, 2021).",
    ],
  },
  {
    company: "Bank of Singapore",
    askPrompt: "What did he do at Bank of Singapore?",
    role: "Full Stack Software Engineer",
    location: "Singapore",
    period: "Jul 2019 — Apr 2021",
    color: "#C41E3A",
    bullets: [
      "Embedded Business Delivery (Pitchbook 4.0): Embedded directly with global Relationship Manager (RM) and sales teams to diagnose manual pitch pain points—scoping, prototyping MVPs, and launching 2 winning Innovation Challenge products saving 3,680 hours across 3 departments, delivering $1.5M/year, and estimated to help sales close deals 2x faster (CEO Recognition Award, 2020).",
      "Legacy Replacement & 0-to-1 Prototyping: Replaced manually macro-generated monthly Excel RM workbooks with a real-time front-office platform (React, Java Spring Boot, Kafka) saving thousands of hours/month; prototyped a Python genetic-algorithm portfolio optimizer (SuperSolver) that secured backing to form an in-house robo-advisory team.",
    ],
  },
  {
    company: "DBS Bank",
    askPrompt: "What did he do at DBS Bank?",
    role: "Data Scientist",
    location: "Singapore",
    period: "Aug 2018 — Dec 2018",
    color: "#E31837",
    bullets: [
      "Built graph-theory network analysis and data-mining dashboards across ~6M client account relationships to segment customers, present insights, and identify KOL leads—helping drive a 150%+ lift in targeted sales.",
    ],
  },
];

export const SKILLS: Skill[] = [
  // AI & LLM Agent Systems
  { name: "LLM Agent Runtimes", category: "ai" },
  { name: "Coordinator & Sub-Agent Orchestration", category: "ai" },
  { name: "Prompt Intent Classification (Jev)", category: "ai" },
  { name: "Dynamic LLM Routing", category: "ai" },
  { name: "Latency/Quality/Token Tradeoffs", category: "ai" },
  { name: "Streaming Human-AI Interfaces", category: "ai" },
  { name: "AI Booking Bots", category: "ai" },
  { name: "AI 3D Generation, Rigging & Animation", category: "ai" },
  // Full-Stack & Production Engineering
  { name: "TypeScript", category: "fullstack" },
  { name: "JavaScript", category: "fullstack" },
  { name: "Python", category: "fullstack" },
  { name: "React", category: "fullstack" },
  { name: "Vue.js", category: "fullstack" },
  { name: "Node.js", category: "fullstack" },
  { name: "Django", category: "fullstack" },
  { name: "Go (Golang)", category: "fullstack" },
  { name: "Java (Spring Boot)", category: "fullstack" },
  { name: "SQL", category: "fullstack" },
  { name: "REST APIs", category: "fullstack" },
  { name: "Kafka", category: "fullstack" },
  { name: "Web & Mobile (iOS/Android)", category: "fullstack" },
  { name: "Docker", category: "fullstack" },
  { name: "Git", category: "fullstack" },
  { name: "CI/CD", category: "fullstack" },
  { name: "Payment/Auth & GDPR Systems", category: "fullstack" },
  // Forward Deployed Engineering
  { name: "Stakeholder Embedding & Pain-Point Discovery", category: "fde" },
  { name: "External Partner Scoping & Integration", category: "fde" },
  { name: "0-to-1 Ownership", category: "fde" },
  { name: "Rapid Prototyping", category: "fde" },
  { name: "Product & UI/UX Design", category: "fde" },
  { name: "Production Rollout", category: "fde" },
  { name: "Technical Speaking", category: "fde" },
];

export const EDUCATION: Education[] = [
  {
    school: "Singapore Management University",
    degree: "Advanced Certification in Private Banking",
    year: "2020",
  },
  {
    school: "Eindhoven University of Technology",
    degree: "Industrial Engineering & Innovation Sciences (Masters), Exchange",
    year: "2018",
  },
  {
    school: "National University of Singapore",
    degree: "Industrial & Systems Engineering (Honours)",
    year: "2015 — 2019",
  },
];

export interface Award {
  title: string;
  org: string;
  year: string;
  description: string;
}

export const AWARDS: Award[] = [
  {
    title: "ByteDance Employee Rockstar Award",
    org: "ByteDance / TikTok",
    year: "2021",
    description: "Dedicated Pioneer Team Award — presented to the Global Payment FE SG Team for exemplary contributions to EU GDPR compliance and regionalized payments infrastructure.",
  },
  {
    title: "CEO Recognition Award — Innovation Category",
    org: "Bank of Singapore",
    year: "2020",
    description: "Recognized for outstanding contribution launching Pitchbook 4.0 and winning Innovation Challenge products saving 3,680 hours across 3 departments, delivering $1.5M/year, and estimated to help sales close deals 2x faster.",
  },
  {
    title: "Innovation Challenge — Just Do It Award",
    org: "Bank of Singapore",
    year: "2020",
    description: "Awarded for \"SuperSolver\" — a Python genetic-algorithm portfolio optimizer prototype that secured backing to form an in-house robo-advisory team.",
  },
  {
    title: "Innovation Challenge — Silver Award",
    org: "Bank of Singapore",
    year: "2020",
    description: "Awarded for \"Pitchbook 4.0\" — an embedded RM pitch platform saving 3,680 hours across 3 departments and delivering $1.5M/year in savings.",
  },
];

export interface Talk {
  title: string;
  venue: string;
  year: string;
  description: string;
}

export const TALKS: Talk[] = [
  {
    title: "Keynote Speaker — SINFO 2024",
    venue: "Instituto Superior Técnico · Lisbon, Portugal",
    year: "2024",
    description: "Delivered a keynote at SINFO, one of Portugal's largest student-organized tech conferences, on global payment and frontend architecture serving ~8M DAU across 100+ countries at HoYoverse.",
  },
];

export interface Highlight {
  metric: string;
  label: string;
  context: string;
  /** Question asked when this metric is clicked */
  prompt: string;
}

export const HIGHLIGHTS: Highlight[] = [
  { metric: "~$57M", label: "Processed on launch week", context: "HoYoverse", prompt: "Tell me about the ~$57M launch week at HoYoverse" },
  { metric: "15M+", label: "Sign-ups in 48 hours", context: "HoYoverse", prompt: "How did he handle 15M sign-ups in 48 hours?" },
  { metric: "8M", label: "Daily active users", context: "HoYoverse", prompt: "What did he build for 8M daily active users?" },
  { metric: "$1.5M", label: "Annual savings delivered", context: "Bank of Singapore", prompt: "How did he deliver $1.5M in annual savings?" },
  { metric: "~4,000", label: "Game Dev & 3D avg DAU", context: "Meta / Manus AI", prompt: "Tell me about the AI game-dev and 3D vertical at Meta / Manus AI" },
  { metric: ">90%", label: "Enterprise latency cut", context: "Instawork", prompt: "How did he cut load latency by over 90% at Instawork?" },
];

/** The four metrics shown as proof on the home page and the portfolio header */
export const HEADLINE_HIGHLIGHTS = HIGHLIGHTS.slice(0, 4);

// Prompt cards on the home page — labelled starting questions
export const PROMPT_CARDS = [
  { label: "Role", question: "What's his current role?" },
  { label: "Impact", question: "Why should I hire Jun?" },
  { label: "AI", question: "What's his experience with AI?" },
  { label: "Payments", question: "What payment systems did he build?" },
];

// Generative UI chips — trigger interactive components
export const GENERATIVE_CHIPS = [
  "✦ Career timeline",
  "✦ Tech stack",
  "✦ Key metrics",
  "✦ Education",
];
