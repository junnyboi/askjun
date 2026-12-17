# askJun — AI-Native Portfolio

> **Chat with an AI agent trained on Jun Boh's career.** Ask it anything — it doesn't bite.

**Live:** [askjun.org](https://askjun.org) | **Source:** [github.com/junnyboi/askjun](https://github.com/junnyboi/askjun)

---

## What is askJun?

askJun is a chat-first AI portfolio for **Jun Boh (Boh Ze Jun)**, **Fullstack AI Agent Engineer** (*Production LLM Systems & Embedded Product Delivery*), based in Singapore. Recruiters and hiring managers converse with an AI agent grounded in 7+ years of production delivery across **Meta / Manus AI**, **Instawork**, **HoYoverse**, **TikTok / ByteDance**, **Bank of Singapore**, and **DBS Bank**.

Alongside the conversational interface, `/portfolio` provides a scannable dossier covering experience, three-pillar technical skills (**AI & LLM Agent Systems**, **Full-Stack & Production Engineering**, **Forward Deployed Engineering**), featured projects, game development, side projects, education, awards, and speaking.

---

## Architecture

A single Node.js process (Express 4 + tRPC 11) serves both the React 19 SPA and the backend API.

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, TypeScript, Tailwind CSS 4, Framer Motion, Wouter, Streamdown |
| Backend | Express 4 (`/api/chat/stream` SSE), tRPC 11 (`chat`, `track`, `admin`), Drizzle ORM |
| LLM Chain | `gpt-6-luna` → `gpt-6.1-sol` → `gemini-3.8-flash` (`server/chatModels.ts`, per-family parameters + timeout failover) |
| Knowledge & RAG | Hybrid keyword router + `server/knowledge/*.md` (21 files copied into `dist/knowledge/` at build time) |
| Database | MySQL / TiDB |
| Testing | Vitest (33 server unit tests) + Playwright Python E2E suite (`tests/e2e/`, 78 tests across Chromium, WebKit & Firefox) |
| Build | Vite 7 + esbuild |

---

## Features

- **Split Dossier Home (`/`):** Permanent desktop dossier (portrait with click-to-enlarge Meta bench lightbox, 4 clickable headline metrics, 6-employer timeline, cache-bypassing 1-page CV PDF download, contact links) paired with a 720px streaming chat pane.
- **Real-Time SSE Chat & Guardrails:** Token-by-token streaming with Stop, in-place Regenerate, Copy, Share, New chat confirmation, contextual follow-up chips, 4 interactive Generative UI cards (`✦ Career timeline`, `✦ Tech stack`, `✦ Key metrics`, `✦ Education`), safe Markdown rendering (no raw HTML), prompt-injection/off-topic/hallucination guards, and per-visitor + site-wide rate limiting (`server/chatRateLimit.ts`).
- **Portfolio Page (`/portfolio`):** Deterministic scroll-spy Contents rail, collapsible sections with deferred smooth jumps, expandable role bullets (`Show all`), three-pillar skills grid, and verified public links.
- **Admin Dashboard (`/admin`):** Locked by default until `ADMIN_PASSWORD` is configured via environment secret; displays visitor analytics, top questions, event breakdown, and date-range filters.
- **Nothing-Inspired Design System:** Crisp monochrome palette with `#E60000` (light) / `#FF4D4D` (dark) signature red accent, Space Grotesk / Inter / Space Mono typography, persistent font-scale toggle (`Aa`), light/dark mode, and custom 404 page.
- **SEO & Social Sharing:** JSON-LD `Person` schema, per-route `<title>`, custom `/sitemap.xml` (public routes only), `robots.txt`, and `/og-card.jpg` (`1200×675` JPEG).

---

## Quick Start

```bash
git clone https://github.com/junnyboi/askjun.git
cd askjun && pnpm install

# Configure DATABASE_URL, LLM_API_URL, LLM_API_KEY, and ADMIN_PASSWORD
pnpm check      # TypeScript type-check
pnpm test       # Run Vitest unit tests
pnpm build      # Build client + server and copy server/knowledge/*.md to dist/knowledge
pnpm start      # Start production server
```

### Running the E2E Suite

```bash
pnpm build
python3 tests/e2e/run.py --managed . --port 3200 --browsers chromium --groups ui,api,static
```

---

## Documentation

| Document | Description |
|----------|-------------|
| [docs/E2E_TEST_REPORT.md](./docs/E2E_TEST_REPORT.md) | Full E2E test report (before/after matrix, 20 fixes, open decisions) |
| [docs/REDESIGN_PROPOSALS.md](./docs/REDESIGN_PROPOSALS.md) | Direction B (Split Dossier) redesign audit and specification |
| [docs/DEPLOYMENT_GUIDE.md](./docs/DEPLOYMENT_GUIDE.md) | Self-hosting and deployment guide |
| [docs/ARCHITECTURE_AND_SELF_HOSTING.md](./docs/ARCHITECTURE_AND_SELF_HOSTING.md) | Architecture reference |
| [docs/INTERVIEW_SCRIPT.md](./docs/INTERVIEW_SCRIPT.md) | System design interview walkthrough |

---

## Project Structure

```text
client/
  public/
    assets/JunBoh-CV-2026.pdf      → Updated 1-page A4 CV PDF
    avatar/jun-{96,320,640,960}.webp → Face-cropped thumbnails + full-bench lightbox
    og-card.jpg                    → 1200×675 Open Graph social share card
    sitemap.xml, robots.txt        → Public search engine metadata
  src/
    pages/{Home,Portfolio,Admin,NotFound}.tsx
    components/{DossierPane,EmployerTimeline,JunAvatar,DownloadCVLink}.tsx
    components/chat/               → Streaming message view, safe ChatMarkdown, top bar
    components/generative/         → Interactive Career, Tech Stack, Metrics & Education cards
    components/portfolio/          → Collapsible sections, project & experience cards
    hooks/{useChatEngine,usePageTitle}.ts
    data/{portfolio,projects,followUps,chatEngine}.ts
    lib/{downloadCV,analytics,clipboard}.ts

server/
  chatStream.ts                    → SSE streaming endpoint + output guardrails
  chatMessages.ts                  → Strict turn validation shared across endpoints
  chatRateLimit.ts                 → Per-visitor + site-wide model-call limiter
  routers.ts                       → tRPC procedures (chat, track, admin)
  knowledge/                       → 21 Markdown knowledge files + hybrid router + tests
  _core/                           → Express bootstrap, clientIp resolution, env, Vite

tests/e2e/                         → Playwright E2E harness, specs (78 tests), CLI runner
```

---

## License

MIT

---

**Built by Jun Boh · 2026**
