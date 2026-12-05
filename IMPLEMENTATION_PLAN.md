# MASTER IMPLEMENTATION PLAN — AI-First Multi-Tenant Website & E-Commerce Ecosystem

## 1. Selected Brand & Mascot Defaults (Pending User Confirmation)
- **Default Brand:** `Toirio` (`toirio.com` — verified standard registration available)
  - Other verified `.com` options: `dokalu.com`, `shojabu.com`, `pikuvo.com`, `goroio.com`
- **Default AI Mascot:** `Zimi` (জিমি — sleek cute 3D Pure Black Robot elevated at bottom-center nav)
  - Other options: `Kiri`, `Miri`, `Feri`, `Piku`

## 2. Architecture & Stack
- **Web & Multi-Tenant App:** Next.js (App Router, TypeScript), Tailwind CSS, Framer Motion, Lucide Icons, Web Audio API custom notification synthesizer + real audio chimes.
- **Multi-Tenant Routing:** Dual-mode Next.js Middleware (`*.domain.com` / `*.localhost:3000` wildcard host resolution + zero-cost path fallback `/s/[slug]` for `*.vercel.app` + custom tenant domains).
- **Database, Auth & Realtime:** Local-first SQLite/Prisma + Supabase-ready adapter (supports zero-blocker instant local execution AND 1-click Supabase cloud sync), bcrypt password hashing, strict email+phone bound auth, password reset tokens, automated transactional email engine (SMTP/Resend + interactive preview outbox).
- **AI Engine:** Hybrid Multi-Provider Free Router (Google Gemini Flash + Groq Llama-3.3-70B / Whisper voice + OpenRouter `:free` fallback + Web Speech API live Bangla/English voice recognition & synthesis) with full ecosystem tool-calling and Google Docs/Sheets URL RAG ingestion.
- **Mobile APK:** Direct downloadable Android APK package + installable PWA manifest & service worker.

## 3. Core Modules
1. **Public SaaS Landing Page:** Pure Black (`#000000`) & Glassy White (`rgba(255,255,255,0.85)`) with minimal `#1877F2` accent, Bangla/English 3-dot/header switcher, prominent above-the-fold `Download APK` & `Launch Studio` CTAs, instant onboarding, pricing tiers (`Free 30-day trial`, `৳499`, `৳999`, `৳2,000`).
2. **Auth, Emails & Custom Sound Engine:** Email + Phone + Password signup, strict email login, Forgot/Reset password, automated lifecycle emails, push + custom chime sound permissions & triggers.
3. **Multi-Category Site Builder & 8-Theme Engine:** Categories (`E-Commerce`, `Agency`, `Dentist/Clinic`, `Portfolio`, `Restaurant`, `Services`), 8 distinct architectural themes (`Glass UI`, `Minimalist`, `WordPress Editorial`, `Luxury Noir`, `Modern Bento`, `Neo-Brutalist`, `Organic Craft`, `Flash Conversion`) independently selectable for **Home Page**, **Product/Service Page**, and **Thank You Page** (with 1-click post-purchase upsells).
4. **Unlimited AI Landing Pages & Auto-Cleanup:** Manual + AI photo-to-landing-page generator, inactivity detector, warning notification/email, and 1-click `Keep Page` retention flow.
5. **Deep Analytics & Server-Side Marketing:** Live visitors, load time (ms), avg stay duration, per-session stay time, page-by-page breakdown, cart/checkout funnel, Meta Pixel + CAPI, Google GA4 + GTM Server-Side, TikTok Pixel + Events API with event deduplication.
6. **BD E-Commerce Suite & Omnipotent AI + Unified Inbox:** Smart frictionless fake-order risk engine (courier fraud ratio check + fingerprint/velocity + conditional verification), incomplete order auto-capture, Pathao/Steadfast/RedX + bKash/Nagad/SSLCommerz/COD, Omnichannel Messenger/WhatsApp Inbox with custom rules & Google Docs/Sheets RAG training, and voice/text AI agent executing every platform action.
