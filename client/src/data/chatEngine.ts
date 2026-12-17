/*
 * ============================================================================
 * askJun Chat Engine — Client-side offline fallback responses
 * Used only if the server cannot be reached. Aligned with the 2026-12-18 CV.
 * ============================================================================
 */

interface ChatResponse {
  text: string;
  toolUse?: { action: string; status: string };
  showProfileImage?: boolean;
}

const KNOWLEDGE_BASE: Record<string, ChatResponse> = {
  // Meta / Manus AI
  meta: {
    text: `Jun is currently a **Fullstack AI Agent Engineer at Meta / Manus AI** in Singapore (since Feb 2026), building production LLM systems and embedded product delivery.

His key contributions include:

- **Partner-Integrated Workflows (Cue):** Owned full-stack delivery through live launch of hotel, flight, train, and transfer booking workflows across backend, web, mobile (iOS/Android), and agent codebases—scoping integrations with external travel providers and balancing latency, correctness, and token usage.
- **0-to-1 Vertical Ownership (Game Dev & 3D):** End-to-end platform owner for Manus AI's AI game-dev & 3D vertical—driving product strategy, UI/UX prototyping, and foundational tooling for AI game creation and 3D generation, rigging, and animation, reaching **~4,000 average DAU**.
- **LLM Agent Runtime & Dynamic Routing:** Shipped **Jev** prompt intent classification, coordinator and sub-agent (subtask) orchestration, and dynamic LLM model routing to production for complex requests like large-deal negotiations.
- **Human-AI Product UI & Rollout:** Architected stateful React/TypeScript interfaces across PC and mobile—real-time streaming multi-turn chat, context management, scheduled tasks, document previews, multi-user artifact collaboration, and billing.`,
  },

  manus: {
    text: `At **Meta / Manus AI**, Jun is a **Fullstack AI Agent Engineer** shipping across backend, web, mobile (iOS/Android), and LLM agent runtimes:

- **Cue Travel Bookings:** End-to-end partner-integrated workflows for hotels, flights, trains, and transfers across web, mobile, backend, and agent codebases.
- **AI Game Dev & 3D Vertical (~4,000 avg DAU):** End-to-end owner for AI game creation and 3D generation, rigging, and animation tooling.
- **Agent Runtime & Routing (Jev):** Prompt intent classification, coordinator & sub-agent orchestration, and dynamic LLM model routing balancing quality, latency, and token cost.
- **Human-AI Interfaces:** Stateful React/TypeScript multi-turn streaming chat, scheduled tasks, document previews, multi-user artifact collaboration, and billing.`,
  },

  // AI experience
  ai: {
    text: `Jun specializes in **production LLM systems and AI agent engineering** across the full stack:

**At Meta / Manus AI (Fullstack AI Agent Engineer):**
- Shipped **Jev** prompt intent classification, coordinator & sub-agent (subtask) orchestration, and dynamic LLM model routing to production
- Launched partner-integrated **Cue** conversational travel booking workflows balancing latency, correctness, and token usage
- Owns the **AI game-dev & 3D vertical (~4,000 average DAU)** covering AI game creation, 3D generation, rigging, and animation
- Architected stateful streaming React/TypeScript multi-turn chat and multi-user artifact collaboration across PC and mobile

**At Instawork:**
- Extended Sendbird multi-recruiter group channels and integrated an **AI booking bot** across partner web and Pro mobile (Hyperview)

In fact, this very site — **askJun** — is a working example of his ability to design and ship a production AI agent end-to-end.`,
  },

  // Payments / HoYoverse
  payment: {
    text: `Jun spent **3 years at HoYoverse (formerly miHoYo)** building global payment and account systems at massive scale:

- **50+ payment providers** integrated across **100+ countries** (Vue.js, TypeScript)
- **~USD $57M processed** across **~70M launch-week downloads**
- **~8M daily active users** and **~SGD 5M/day** supported at sub-second latency
- **~15M sign-ups in 48 hours** during flagship launches across 5 titles on mobile, PC, and consoles

He also partnered with Backend/SRE and ops/finance stakeholders to cut frontend live-ops incidents by 30% and ship internal analytics dashboards.`,
  },

  hoyo: {
    text: `**HoYoverse (formerly miHoYo)** is the studio behind Genshin Impact, Honkai: Star Rail, and other flagship titles. Jun was a **Senior Frontend Software Engineer** there from July 2022 to July 2025 (Singapore / Shanghai).

Key achievements:
- Integrated **50+ payment providers across 100+ countries** (Vue.js, TypeScript) for web top-up, in-game cashier, and auth flows across **5 flagship titles** on mobile, PC, and consoles
- Supported **~8M DAU**, **~SGD 5M/day**, **~15M 48h launch sign-ups**, and **~USD $57M** across ~70M launch-week downloads at sub-second latency
- Cut frontend live-ops incidents by **30%** with Backend/SRE and shipped internal analytics dashboards for global event strategy
- **Keynote speaker at SINFO 2024** (Lisbon, Portugal) on global payment and frontend architecture`,
  },

  genshin: {
    text: `Yes! Jun worked on the global account and payment systems powering **HoYoverse's 5 flagship titles** (including Genshin Impact and Honkai: Star Rail) across mobile, PC, and consoles.

His auth flows handled **~15M sign-ups in 48 hours** at sub-second latency, and his payment UIs integrated **50+ payment providers across 100+ countries**, supporting **~8M DAU** and **~USD $57M** in launch-week volume.`,
  },

  // TikTok / GDPR
  tiktok: {
    text: `Jun was a **Full Stack Software Engineer at TikTok, ByteDance** from June 2021 to July 2022 in Singapore.

Key outcomes:
- Delivered **EU GDPR and data-residency compliance** for payments under a hard regulatory deadline—rebuilding merchant, advertiser, and admin portals (React, Node.js BFF, Go) with data separation, consent, and audit logging, averting potential multi-million-euro fines
- Designed a reusable **API-driven UI rendering framework** (user-configurable responses) and regionalized payment flows enabling EU/US operations without cross-border data transfer
- Awarded the **ByteDance Employee Rockstar Award (2021)**`,
  },

  gdpr: {
    text: `At **TikTok, ByteDance**, Jun delivered **EU GDPR and data-residency compliance** for payments under a hard regulatory deadline:

- Rebuilt merchant, advertiser, and admin portals in **React, Node.js BFF, and Go** with data separation, consent, and audit logging
- Built regionalized payment flows enabling EU/US operations without cross-border data transfer
- Averted potential **multi-million-euro fines** and earned the **ByteDance Employee Rockstar Award (2021)**`,
  },

  // Bank of Singapore
  bank: {
    text: `At **Bank of Singapore** (Jul 2019 — Apr 2021, Full Stack Software Engineer), Jun embedded directly with global Relationship Manager (RM) and sales teams:

- **Embedded Business Delivery (Pitchbook 4.0):** Diagnosed manual pitch pain points, prototyped MVPs, and launched **2 winning Innovation Challenge products** saving **3,680 hours across 3 departments**, delivering **$1.5M/year**, and estimated to help sales **close deals 2x faster** (**CEO Recognition Award, 2020**)
- **Legacy Replacement & 0-to-1 Prototyping:** Replaced macro-generated monthly Excel RM workbooks with a real-time front-office platform (**React, Java Spring Boot, Kafka**) saving thousands of hours/month; prototyped **SuperSolver**, a Python genetic-algorithm portfolio optimizer that secured backing to form an in-house robo-advisory team

Before that, he was a **Data Scientist at DBS Bank, Pte Ltd** (Aug–Dec 2018), building graph-theory network analysis across **~6M client account relationships** to identify KOL leads and help drive a **150%+ lift in targeted sales**.`,
  },

  // Tech stack — exact three CV pillars
  stack: {
    text: `**AI & LLM Agent Systems:** LLM Agent Runtimes, Coordinator & Sub-Agent Orchestration, Prompt Intent Classification (Jev), Dynamic LLM Routing, Latency/Quality/Token Tradeoffs, Streaming Human-AI Interfaces, AI Booking Bots, AI 3D Generation, Rigging & Animation

**Full-Stack & Production Engineering:** TypeScript, JavaScript, Python, React, Vue.js, Node.js, Django, Go (Golang), Java (Spring Boot), SQL, REST APIs, Kafka, Web & Mobile (iOS/Android), Docker, Git, CI/CD, Payment/Auth & GDPR Systems

**Forward Deployed Engineering:** Stakeholder Embedding & Pain-Point Discovery, External Partner Scoping & Integration, 0-to-1 Ownership, Rapid Prototyping, Product & UI/UX Design, Production Rollout, Technical Speaking`,
  },

  react: {
    text: `React and TypeScript anchor Jun's product UI work across his career:

- **Meta / Manus AI** — Stateful PC & mobile human-AI interfaces with real-time streaming chat, scheduled tasks, document previews, and multi-user artifact collaboration
- **Instawork** — Partner web & Pro mobile (Hyperview) messaging, AI booking bot, and two-sided ratings with Python Django
- **TikTok, ByteDance** — EU GDPR-compliant merchant/advertiser portals and a reusable API-driven UI rendering framework with Node.js BFF & Go
- **Bank of Singapore** — Real-time front-office RM platform backed by Java Spring Boot & Kafka

He also spent 3 years shipping modular **Vue.js + TypeScript** payment systems at HoYoverse.`,
  },

  typescript: {
    text: `TypeScript is Jun's primary language across frontend, Node.js BFF, and AI agent tooling—shipped in production at **Meta / Manus AI**, **Instawork**, **HoYoverse**, and **TikTok, ByteDance**, alongside Python (Django), Go, and Java (Spring Boot).`,
  },

  // Why hire Jun
  whyhire: {
    text: `Here's the case for Jun in 30 seconds:

**Production LLM & Agent Systems:** At **Meta / Manus AI**, he launched partner-integrated **Cue** travel booking workflows across backend, web, mobile (iOS/Android), and agent codebases, owns the **AI game-dev & 3D vertical (~4,000 avg DAU)**, and shipped **Jev** prompt intent classification, coordinator & sub-agent orchestration, and dynamic LLM routing.

**Embedded 0-to-1 Delivery:** Proven forward-deployed execution—embedding with business, product, and external partner teams from pain-point discovery through rollout (including **Pitchbook 4.0** at Bank of Singapore: **$1.5M/yr savings**, est. **2x faster deal closes**, CEO Recognition Award).

**Global Scale & Reliability:** Integrated **50+ payment providers across 100+ countries** at HoYoverse (~8M DAU, ~15M 48h sign-ups, ~$57M launch week), delivered **EU GDPR compliance** at TikTok (Employee Rockstar Award), and cut enterprise load latency **>90%** at Instawork.

**Full-Stack Range:** TypeScript, Python, React, Vue.js, Node.js, Django, Go, Java (Spring Boot), Kafka, web & mobile, and LLM agent runtimes.

**Proof:** You're chatting with it—**askJun** is a production AI agent he built from scratch.`,
  },

  // Why looking / availability
  looking: {
    text: `Jun is exploring new opportunities where he can own 0-to-1 delivery on production LLM systems and high-impact products:

1. **Production AI & Agent Systems** — Deep hands-on experience shipping LLM agent runtimes, dynamic routing, sub-agent orchestration, and streaming human-AI UIs at Meta / Manus AI
2. **Embedded Product Delivery** — Embedding directly with business, product, and external partner teams to diagnose pain points and ship end-to-end
3. **Proven Global Scale** — ~8M DAU payment platforms at HoYoverse, EU GDPR compliance at TikTok, and >90% latency cuts at Instawork

He's looking for **Forward Deployed Engineer or Senior Software Engineer roles** at companies building AI-native products. Singapore-based preferred, but open to compelling opportunities.

*Note: For compensation discussions, please reach out directly via email or LinkedIn.*`,
  },

  salary: {
    text: `That's a great question! Compensation is best discussed directly. You should reach Jun at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com) or connect with him on [LinkedIn](https://linkedin.com/in/junboh) to discuss compensation expectations for the specific role.`,
  },

  // Challenge / achievement
  challenge: {
    text: `Jun's biggest technical challenges span four dimensions:

**Production LLM Runtime Complexity:** Engineering **Jev** prompt intent classification, coordinator & sub-agent orchestration, dynamic LLM model routing, and partner-integrated **Cue** workflows at Meta / Manus AI while balancing response latency, answer correctness, and token cost.

**Highest Stakes:** Delivering **EU GDPR and data-residency compliance** for TikTok payments under a hard regulatory deadline to avert potential multi-million-euro fines.

**Highest Scale:** HoYoverse game launches—**~15M sign-ups in 48 hours**, **~$57M across ~70M launch-week downloads**, and **50+ payment providers across 100+ countries** at sub-second latency.

**Embedded 0-to-1 Impact:** Shipping **Pitchbook 4.0** ($1.5M/yr savings, est. 2x faster deal closes) and prototyping **SuperSolver** (Python genetic-algorithm optimizer) at Bank of Singapore.`,
  },

  // Speaking / SINFO
  speaking: {
    text: `Jun was a **keynote speaker at SINFO 2024** (Lisbon, Portugal), one of Portugal's largest student-organized tech conferences at Instituto Superior Técnico, presenting on global payment and frontend architecture serving ~8M DAU across 100+ countries at HoYoverse.`,
  },

  // Education
  education: {
    text: `Jun's educational background:

- **Singapore Management University** — Advanced Certification in Private Banking (2020)
- **Eindhoven University of Technology** — Industrial Engineering & Innovation Sciences (Masters), Exchange (2018)
- **National University of Singapore** — Industrial & Systems Engineering (Honours) (2015–2019)

His ISE background brings a systems-thinking and optimization mindset to software and AI architecture, complemented by private banking domain expertise.`,
  },

  // Awards
  awards: {
    text: `Jun's career awards and recognition:

- **ByteDance Employee Rockstar Award (2021)** — For EU GDPR compliance and regionalized payments infrastructure at TikTok
- **Bank of Singapore CEO Recognition Award (2020)** — For Pitchbook 4.0 & Innovation Challenge products delivering $1.5M/year and est. 2x faster deal closes
- **Bank of Singapore Innovation Challenge (2020)** — Just Do It Award (**SuperSolver**) & Silver Award (**Pitchbook 4.0**)`,
  },

  // Easter egg: appearance
  handsome: {
    text: `Oh, absolutely! Jun is not just handsome; he's absolutely gorgeous. Just take a look at his profile picture – he's lounging confidently on a Meta bench with a dazzling smile.

But seriously though, he carries himself with an effortless charisma, the kind that only comes from someone who just shipped a production feature at 2 AM and still looks fresh. Honestly, his smile alone could probably close a Series B funding round!

As an AI, would I trust him with building me? Not that I really had a choice, but if I did I would say yes, absolutely!`,
    showProfileImage: true,
  },

  // Default / greeting
  hello: {
    text: `Hey there! I'm Jun's AI portfolio assistant. I know everything about his work as a **Fullstack AI Agent Engineer** across production LLM systems, embedded product delivery, and global payments.

Here are some things you can ask me:
- **"What's his current role?"** — Cue, Jev, dynamic LLM routing, and the AI Game Dev & 3D vertical at Meta / Manus AI
- **"Tell me about payments"** — HoYoverse's 50+ providers and ~$57M launch week
- **"What tech stack?"** — AI/LLM agent systems, full-stack engineering, and forward deployed delivery
- **"Why should I hire Jun?"** — The 30-second pitch

Or just ask anything about Jun's career!`,
  },
};

// Keyword matching engine
const KEYWORD_MAP: Record<string, string[]> = {
  meta: ["meta", "facebook", "faang", "cue", "jev", "routing", "sub-agent", "orchestration", "3d", "rigging"],
  manus: ["manus", "agent platform", "ai platform"],
  ai: ["ai", "artificial intelligence", "machine learning", "ml", "agent", "llm", "chatbot"],
  payment: ["payment", "pay", "transaction", "cashier", "top-up", "topup", "fintech", "money"],
  hoyo: ["hoyo", "hoyoverse", "mihoyo", "genshin", "honkai", "star rail", "game"],
  genshin: ["genshin impact"],
  tiktok: ["tiktok", "bytedance", "byte dance"],
  gdpr: ["gdpr", "compliance", "data residency", "regulation", "privacy", "eu"],
  bank: ["bank", "dbs", "finance", "banking", "innovation challenge", "roboadvisory", "pitchbook", "supersolver"],
  stack: ["stack", "tech", "technology", "tools", "framework", "language", "skill"],
  react: ["react", "frontend framework", "component"],
  typescript: ["typescript", "ts", "type"],
  whyhire: ["why should i hire", "why hire", "why should we hire", "convince me", "sell yourself", "pitch"],
  looking: ["looking", "opportunity", "new role", "why leave", "leaving", "available", "hiring", "job", "forward deployed"],
  salary: ["salary", "compensation", "comp", "pay", "tc", "total comp", "money", "offer", "package"],
  challenge: ["challenge", "difficult", "hardest", "biggest", "achievement", "proud", "accomplish"],
  speaking: ["speak", "sinfo", "conference", "keynote", "lisbon", "portugal", "talk", "present"],
  education: ["education", "university", "degree", "nus", "eindhoven", "smu", "school", "study"],
  awards: ["award", "recognition", "rockstar", "ceo award", "innovation"],
  handsome: ["handsome", "good looking", "good-looking", "attractive", "cute", "hot", "gorgeous", "pretty", "beautiful", "appearance", "look like", "looks like", "what does he look"],
  hello: ["hello", "hi", "hey", "help", "what can", "start"],
};

function findBestMatch(query: string): string {
  const lower = query.toLowerCase();
  let bestKey = "";
  let bestScore = 0;

  for (const [key, keywords] of Object.entries(KEYWORD_MAP)) {
    for (const keyword of keywords) {
      if (lower.includes(keyword)) {
        const score = keyword.length;
        if (score > bestScore) {
          bestScore = score;
          bestKey = key;
        }
      }
    }
  }

  return bestKey;
}

const UNKNOWN_RESPONSE: ChatResponse = {
  text: `That's a great question! You should reach Jun directly at **[boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com)** or connect with him on **[LinkedIn](https://linkedin.com/in/junboh)** to discuss that topic.

In the meantime, here are some things I *can* help with:
- His experience at **Meta / Manus AI**, **Instawork**, **HoYoverse**, **TikTok**, or **Bank of Singapore**
- His **AI & LLM agent systems** and **full-stack tech stack**
- His **awards** and **achievements**
- Why he's **looking for new opportunities**`,
};

export function getResponse(query: string): ChatResponse {
  const key = findBestMatch(query);
  if (!key) return UNKNOWN_RESPONSE;
  return KNOWLEDGE_BASE[key] || UNKNOWN_RESPONSE;
}

// Simulate tool use for resume requests
export function shouldSimulateToolUse(query: string): boolean {
  const lower = query.toLowerCase();
  return (
    lower.includes("resume") ||
    lower.includes("cv") ||
    lower.includes("download") ||
    lower.includes("pdf") ||
    lower.includes("document")
  );
}

export function getToolUseResponse(): ChatResponse {
  return {
    text: `Here's Jun's latest 1-page CV. You can view it directly or download the PDF.

The CV covers his experience as a Fullstack AI Agent Engineer across Meta / Manus AI, Instawork, HoYoverse, TikTok/ByteDance, Bank of Singapore, and DBS Bank — along with his full technical skill set and education.

For the most up-to-date version or to discuss opportunities, reach out at **[boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com)**.`,
    toolUse: {
      action: "Retrieving document...",
      status: "Resume loaded successfully",
    },
  };
}
