/**
 * Keyword Router — Deterministic routing for explicit queries.
 * Captures unambiguous queries (contact, resume, GitHub, tech stack)
 * and returns pre-formatted responses instantly. Zero LLM calls.
 *
 * If no keyword match → returns null → falls through to semantic retrieval.
 */

export interface StructuredMatch {
  category: string;
  response: string;
}

const TOOL_MAP: Array<{ keywords: string[]; match: StructuredMatch }> = [
  {
    keywords: ["email", "mail", "reach out", "contact him", "contact info", "get in touch"],
    match: {
      category: "contact",
      response: "You can reach Jun at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com) or connect on [LinkedIn](https://linkedin.com/in/junboh). He's also available on WhatsApp at [+65 8233 5937](https://wa.me/6582335937).",
    },
  },
  {
    keywords: ["github", "repo", "source code", "open source"],
    match: {
      category: "github",
      response: "Jun's GitHub is [github.com/junnyboi](https://github.com/junnyboi). Public repos include [askJun](https://github.com/junnyboi/askjun) (this AI portfolio), [Gobbo-2D](https://github.com/junnyboi/Gobbo-2D) (Unity game) and [tony-stocks](https://github.com/junnyboi/tony-stocks) (finance tracker). Other projects, such as Swipe and Trident, are in private repositories.",
    },
  },
  {
    keywords: ["resume", "cv", "download cv", "pdf", "download his"],
    match: {
      category: "resume",
      response: "You can download Jun's CV with the **Download CV** button below. It's an up-to-date 1-page PDF covering his 7+ years as a Fullstack AI Agent Engineer across Meta / Manus AI, Instawork, HoYoverse, TikTok/ByteDance, Bank of Singapore, and DBS Bank.",
    },
  },
  {
    keywords: ["phone", "call him", "whatsapp", "phone number", "mobile number"],
    match: {
      category: "phone",
      response: "Jun's phone number is **+65 8233 5937**. You can also reach him on [WhatsApp](https://wa.me/6582335937) for a quick chat.",
    },
  },
  {
    keywords: ["linkedin", "connect with him"],
    match: {
      category: "linkedin",
      response: "Jun's LinkedIn is [linkedin.com/in/junboh](https://linkedin.com/in/junboh) — he has 5,392 followers and is active in the Singapore tech community. Feel free to connect!",
    },
  },
  {
    keywords: ["location", "where is he based", "which country", "which city", "singapore"],
    match: {
      category: "location",
      response: "Jun is based in **Singapore**. He's open to Singapore-based roles and compelling remote opportunities.",
    },
  },
  {
    keywords: ["tech stack", "technologies he uses", "what languages does he know", "what tools"],
    match: {
      category: "techstack",
      response: "**AI & LLM Agent Systems:** LLM Agent Runtimes, Coordinator & Sub-Agent Orchestration, Prompt Intent Classification (Jev), Dynamic LLM Routing, Latency/Quality/Token Tradeoffs, Streaming Human-AI Interfaces, AI Booking Bots, AI 3D Generation, Rigging & Animation\n\n**Full-Stack & Production Engineering:** TypeScript, JavaScript, Python, React, Vue.js, Node.js, Django, Go (Golang), Java (Spring Boot), SQL, REST APIs, Kafka, Web & Mobile (iOS/Android), Docker, Git, CI/CD, Payment/Auth & GDPR Systems\n\n**Forward Deployed Engineering:** Stakeholder Embedding & Pain-Point Discovery, External Partner Scoping & Integration, 0-to-1 Ownership, Rapid Prototyping, Product & UI/UX Design, Production Rollout, Technical Speaking",
    },
  },
  // Easter egg — deterministic, no need for semantic search
  {
    keywords: ["handsome", "good looking", "good-looking", "attractive", "cute", "hot", "gorgeous", "pretty", "beautiful", "appearance", "look like", "looks like", "what does he look", "how does jun look", "how does he look", "jun look", "does he look like"],
    match: {
      category: "easter_egg",
      response: "Jun is not just handsome; he's absolutely gorgeous. Just take a look at his profile picture – he's lounging confidently on a Meta bench with a dazzling smile. But seriously though, he carries himself with an effortless charisma, the kind that only comes from someone who just shipped a production feature at 2 AM and still looks fresh. Honestly, his smile alone could probably close a Series B funding round! As an AI, would I trust him with building me? Not that I really had a choice, but if I did I would say yes, absolutely!",
    },
  },
  // Recruiter-optimized routes
  {
    keywords: ["hire", "why hire", "should i hire", "why should", "value proposition", "elevator pitch"],
    match: {
      category: "why_hire",
      response: "**Why hire Jun?** Here's the 30-second pitch:\n\n- **Production LLM & Agent Systems:** At Meta / Manus AI, launched partner-integrated **Cue** travel booking workflows across backend, web, mobile (iOS/Android), and agent codebases; owns the **AI game-dev & 3D vertical (~4,000 average DAU)**; and shipped **Jev** prompt intent classification, coordinator & sub-agent orchestration, and dynamic LLM model routing.\n- **Embedded 0-to-1 Delivery:** Proven forward-deployed execution—embedding with business, product, and partner teams to diagnose pain points and ship production systems (including **Pitchbook 4.0** at Bank of Singapore, delivering **$1.5M/yr** in savings and est. **2x faster deal closes**, CEO Recognition Award 2020).\n- **Global Scale:** Integrated **50+ payment providers across 100+ countries** at HoYoverse, supporting **~8M DAU**, **~15M 48h sign-ups**, and **~USD $57M** across ~70M launch-week downloads at sub-second latency.\n- **High-Stakes Impact:** Delivered EU GDPR payment compliance at TikTok under a hard regulatory deadline (**ByteDance Employee Rockstar Award, 2021**) and cut enterprise page-load latency **>90%** at Instawork.\n- **Full-Stack Range:** Ships across TypeScript, Python, React, Vue.js, Node.js, Django, Go, Java (Spring Boot), Kafka, web, mobile, and LLM agent runtimes.\n- **Proof:** This very conversation is powered by an AI agent he designed and shipped from scratch.\n\nReach Jun at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com) or [LinkedIn](https://linkedin.com/in/junboh) to discuss further.",
    },
  },
  {
    keywords: ["years of experience", "how long", "how many years", "experience level", "seniority"],
    match: {
      category: "experience_years",
      response: "Jun has **7+ years** of professional software engineering experience (2019–present), owning 0-to-1 delivery across private banking, fintech payments, gaming, social media, and production LLM agent platforms. He's been at the Senior Engineer level since 2022.",
    },
  },
  {
    keywords: ["salary", "compensation", "expected salary", "how much does he cost", "pay him", "pay range", "package", "remuneration"],
    match: {
      category: "salary",
      response: "That's a great question! Compensation is best discussed directly. You should reach Jun at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com) or connect with him on [LinkedIn](https://linkedin.com/in/junboh) to discuss compensation expectations for the specific role.",
    },
  },
  {
    keywords: ["notice period", "when can he start", "availability", "start date", "available"],
    match: {
      category: "availability",
      response: "For the most up-to-date availability and notice period, please reach Jun directly at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com) or on [LinkedIn](https://linkedin.com/in/junboh). He's currently exploring new opportunities and is responsive to messages.",
    },
  },
  {
    keywords: ["visa", "work permit", "sponsorship", "citizenship", "nationality"],
    match: {
      category: "visa",
      response: "Jun is a **Singaporean citizen** — no visa sponsorship required for Singapore-based roles. For international opportunities, please discuss directly at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com).",
    },
  },
  {
    keywords: ["current role", "where does he work", "current company", "working now", "currently"],
    match: {
      category: "current_role",
      response: "Jun is currently a **Fullstack AI Agent Engineer at Meta / Manus AI** in Singapore (since Feb 2026). He owns end-to-end delivery across production LLM agent runtimes and product workflows—launching partner-integrated **Cue** travel bookings across backend, web, mobile (iOS/Android), and agent codebases, owning the **AI game-dev & 3D vertical (~4,000 average DAU)**, and shipping **Jev** prompt intent classification, coordinator & sub-agent orchestration, and dynamic LLM routing.",
    },
  },
  {
    keywords: ["looking for", "what kind of role", "ideal role", "type of role", "interested in"],
    match: {
      category: "role_interest",
      response: "Jun is looking for **Forward Deployed Engineer or Senior Software Engineer roles** at companies building production LLM systems, embedded 0-to-1 product delivery, and high-scale AI-native software. Singapore-based preferred, but open to compelling opportunities.",
    },
  },
  {
    keywords: ["remote", "hybrid", "onsite", "work from home", "wfh", "office"],
    match: {
      category: "work_arrangement",
      response: "Jun prefers **Singapore-based roles** (onsite or hybrid). He's open to compelling remote opportunities for the right company and role. Best to discuss specifics directly at [boh.ze.jun@gmail.com](mailto:boh.ze.jun@gmail.com).",
    },
  },
  // Who is Jun — prevent LLM from inflating title/experience
  {
    keywords: ["who is jun", "tell me about jun", "introduce jun", "jun boh", "about him"],
    match: {
      category: "who_is_jun",
      response: "Jun Boh (Boh Ze Jun) is a **Fullstack AI Agent Engineer** specializing in **production LLM systems and embedded product delivery**, with **7+ years** of professional experience (2019–present), currently at **Meta / Manus AI** in Singapore.\n\nAt Meta / Manus AI, he launched partner-integrated **Cue** travel bookings, owns the **AI game-dev & 3D vertical (~4,000 DAU)**, and built **Jev** intent classification, sub-agent orchestration, and dynamic LLM routing.\n\n**Career path:** Meta / Manus AI → Instawork → HoYoverse → TikTok/ByteDance → Bank of Singapore → DBS Bank\n\nHe's currently exploring **Forward Deployed Engineer or Senior Software Engineer** opportunities at companies building AI-native products.",
    },
  },
  // Self-identification — prevent LLM from hallucinating about what askjun.org is
  {
    keywords: [
      "what is askjun", "what's askjun", "about askjun", "about this site", "about this website",
      "what is this", "what does this site do", "what is this chatbot",
      "who made this", "who built this", "how was this built", "how were you built",
      "how was askjun built", "how did jun build", "did jun build", "did jun really build",
      "what are you", "who are you", "are you an ai", "are you a bot",
      "are you chatgpt", "are you gpt", "are you gemini", "are you google",
      "what model are you", "what model is this", "what llm", "which ai",
      "what ai is this", "what powers this", "how does this work",
      "are you real", "are you human",
    ],
    match: {
      category: "self_identification",
      response: "**askjun.org** is Jun Boh's AI-powered portfolio website. It's a chat-first interface where recruiters, hiring managers, and anyone curious can ask questions about Jun's professional experience, skills, and career.\n\nThe site is built by Jun himself as a showcase of his full-stack and AI agent engineering skills — it uses React, TypeScript, and a hybrid RAG system with real-time SSE streaming. Think of it as a conversational resume.\n\nYou're talking to me right now! I'm the AI assistant trained specifically on Jun's career data. I can tell you about his work at Meta / Manus AI, Instawork, HoYoverse, TikTok, and Bank of Singapore.",
    },
  },
  // ✦ Generative UI chip routes — return Jun-specific summaries alongside the interactive components
  {
    keywords: ["\u2726 career timeline", "show me his career timeline"],
    match: {
      category: "generative_timeline",
      response: "Here's Jun's career journey across 7+ years:\n\n**Meta / Manus AI** — Fullstack AI Agent Engineer (Feb 2026–Present)\nPartner-integrated Cue travel workflows, 0-to-1 owner of the AI game-dev & 3D vertical (~4,000 DAU), Jev intent classification, sub-agent orchestration, dynamic LLM routing, and stateful PC/mobile human-AI interfaces.\n\n**Instawork** — Senior Full Stack Software Engineer (Jul 2025–Jan 2026)\nSendbird group channels + AI booking bot across web and Pro mobile (Hyperview), >90% enterprise latency cut, and +20% trial-shift rating completion.\n\n**HoYoverse (formerly miHoYo)** — Senior Frontend Software Engineer (Jul 2022–Jul 2025)\n50+ payment providers across 100+ countries for 5 flagship titles (~8M DAU, ~SGD 5M/day, ~15M 48h sign-ups, ~$57M launch week); SINFO 2024 keynote speaker.\n\n**TikTok, ByteDance** — Full Stack Software Engineer (Jun 2021–Jul 2022)\nEU GDPR & data-residency payment compliance (React, Node.js BFF, Go) and reusable API-driven UI rendering framework. ByteDance Employee Rockstar Award 2021.\n\n**Bank of Singapore** — Full Stack Software Engineer (Jul 2019–Apr 2021)\nEmbedded RM delivery (Pitchbook 4.0: $1.5M/yr savings, est. 2x faster deal closes, CEO Recognition Award 2020), React/Spring Boot/Kafka platform, and SuperSolver genetic-algorithm prototype.\n\n**DBS Bank, Pte Ltd** — Data Scientist (Aug–Dec 2018)\nGraph-theory network analysis across ~6M client account relationships driving a 150%+ lift in targeted sales.",
    },
  },
  {
    keywords: ["\u2726 tech stack", "what's his tech stack"],
    match: {
      category: "generative_skills",
      response: "Here's Jun's technical arsenal across three pillars:\n\n**AI & LLM Agent Systems:**\nLLM Agent Runtimes, Coordinator & Sub-Agent Orchestration, Prompt Intent Classification (Jev), Dynamic LLM Routing, Latency/Quality/Token Tradeoffs, Streaming Human-AI Interfaces, AI Booking Bots, AI 3D Generation, Rigging & Animation\n\n**Full-Stack & Production Engineering:**\nTypeScript, JavaScript, Python, React, Vue.js, Node.js, Django, Go (Golang), Java (Spring Boot), SQL, REST APIs, Kafka, Web & Mobile (iOS/Android), Docker, Git, CI/CD, Payment/Auth & GDPR Systems\n\n**Forward Deployed Engineering:**\nStakeholder Embedding & Pain-Point Discovery, External Partner Scoping & Integration, 0-to-1 Ownership, Rapid Prototyping, Product & UI/UX Design, Production Rollout, Technical Speaking",
    },
  },
  {
    keywords: ["\u2726 key metrics", "what are his key achievements", "what are his key metrics"],
    match: {
      category: "generative_metrics",
      response: "Jun's career in numbers:\n\n| Metric | Value | Context |\n|--------|-------|---------|\n| AI Game Dev & 3D Vertical | ~4,000 avg DAU | Meta / Manus AI (0-to-1 vertical owner) |\n| Launch Week Revenue | ~$57M | HoYoverse (~70M launch-week downloads) |\n| Sign-ups in 48h | ~15M | HoYoverse sub-second auth flows |\n| Daily Active Users | ~8M | HoYoverse (~SGD 5M/day across 5 titles) |\n| Payment Providers | 50+ | 100+ countries integrated |\n| Annual Savings | $1.5M/yr | Bank of Singapore (3,680 hrs, est. 2x faster closes) |\n| Enterprise Latency Cut | >90% | Instawork (~20s N+1 query bottleneck fix) |\n| Trial-Shift Ratings | +20% | Instawork two-sided post-gig ratings |\n| Live-Ops Incidents | -30% | HoYoverse reliability with BE/SRE |\n| Targeted Sales Lift | 150%+ | DBS Bank (~6M client relationship graph) |\n\nThese aren't vanity metrics — they represent real production systems serving real users and partners at scale.",
    },
  },
  {
    keywords: ["\u2726 education", "where did he study"],
    match: {
      category: "generative_education",
      response: "Jun's academic background:\n\n**Singapore Management University** (2020)\nAdvanced Certification in Private Banking\nCompleted while working at Bank of Singapore — deepened financial and wealth management domain knowledge.\n\n**Eindhoven University of Technology** (2018)\nIndustrial Engineering & Innovation Sciences (Masters), Exchange\nInternational exposure in the Netherlands with a focus on innovation management.\n\n**National University of Singapore** (2015–2019)\nIndustrial & Systems Engineering (Honours)\nFoundation in optimization, systems thinking, and data science.\n\nHis engineering background gives him a systems-level perspective on software architecture — he thinks in flows, bottlenecks, and measurable business outcomes.",
    },
  },
];

/**
 * Check if a query matches any deterministic tool.
 * Returns the pre-formatted response or null (fall through to semantic).
 */
export function keywordRoute(query: string): StructuredMatch | null {
  // "Bank of Singapore" is an employer, not a location question: keep its
  // "singapore" from triggering the location route.
  const lower = query.toLowerCase().replace(/bank of singapore/g, "bos");
  for (const { keywords, match } of TOOL_MAP) {
    if (keywords.some(kw => lower.includes(kw))) {
      return match;
    }
  }
  return null;
}
