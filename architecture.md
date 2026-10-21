# Adina Solar Solutions: Website Architecture

> Version 1.0 · Living document. Update it whenever a major decision changes.
> Primary audience: the developer (you) and AI coding agents (Antigravity). Keep it accurate so agents don't guess.

---

## 1. Project Overview

**Business:** Adina Solar Solutions, a solar installation and services company (residential, commercial, industrial; Indore, Madhya Pradesh, India as base).

**Website goals (in priority order):**
1. **Generate qualified leads** (quote requests, callbacks, WhatsApp clicks, calls).
2. **Rank on Google** for local and service keywords (e.g. "solar installation in Indore", "rooftop solar Madhya Pradesh", "solar subsidy PM Surya Ghar").
3. **Build trust** (projects, testimonials, certifications, FAQs).
4. **Let the owner manage content without a developer** (admin panel).

**Non-goals for v1:** online payments, customer portal, e-commerce cart, multi-language (plan for it, don't build it).

---

## 2. Tech Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | **Next.js 15 (App Router) + TypeScript** | SSR/SSG for SEO, one codebase for frontend + backend, huge ecosystem |
| Styling | **Tailwind CSS + shadcn/ui** | Fast, consistent, accessible components |
| Database | **PostgreSQL** (Neon or Supabase free tier to start) | Relational data fits leads, projects, blogs |
| ORM | **Prisma** | Type-safe queries, easy migrations |
| Auth | **Auth.js (NextAuth v5), Credentials provider** | Session handling, middleware protection for `/admin` |
| Password hashing | **argon2** (or bcrypt, cost ≥ 12) | Never store plain passwords |
| Validation | **Zod** + React Hook Form | One schema for client and server validation |
| Images/media | **Cloudinary** (or Cloudflare R2/S3) | Upload, resize, WebP/AVIF delivery |
| Email | **Resend** (or Nodemailer + SMTP) | Lead notifications and auto-replies |
| Rich text (blog) | **TipTap** editor, stored as HTML/JSON | Good admin editing experience |
| Rate limiting / anti-spam | **Upstash Redis** + Cloudflare Turnstile (or reCAPTCHA v3) | Protect forms and login |
| Analytics | **GA4 + Google Search Console + Microsoft Clarity** | Traffic, search performance, heatmaps |
| Error monitoring | **Sentry** (optional but recommended) | Catch production bugs |
| Testing | **Vitest** (unit), **Playwright** (E2E) | Reliable checks before deploy |
| Package manager | **pnpm** | Fast, disk-efficient |
| Hosting | **Vercel** (app) + Neon/Supabase (DB) + Cloudinary (media) | Easy start; can move to a VPS later |
| Domain/DNS | Cloudflare (DNS, optional CDN/WAF) | Free SSL, DDoS protection |

> **Alternative if you prefer separation:** React (Vite) frontend + Node/Express API. Not recommended here because SEO needs server rendering and a single Next.js app is simpler to build and maintain.

---

## 3. Local Development Setup (New Laptop + Antigravity)

**Prerequisites**
- Node.js 20 LTS or 22 LTS (use `nvm`/`fnm` to manage versions)
- pnpm (`npm i -g pnpm`)
- Git + a GitHub account (private repo)
- PostgreSQL: either **Docker Desktop** (recommended) or a free hosted Neon DB
- VS Code or Antigravity as editor

**Bootstrap**
```bash
pnpm create next-app@latest adina-solar --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"
cd adina-solar
pnpm add prisma @prisma/client zod react-hook-form @hookform/resolvers next-auth@beta argon2 resend
pnpm add -D vitest @playwright/test prettier
pnpm dlx shadcn@latest init
pnpm dlx prisma init
```

**Local database via Docker (`docker-compose.yml`)**
```yaml
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: adina
      POSTGRES_PASSWORD: adina_dev
      POSTGRES_DB: adina_solar
    ports: ["5432:5432"]
    volumes: ["pgdata:/var/lib/postgresql/data"]
volumes:
  pgdata:
```

**Daily commands**
```bash
docker compose up -d        # start DB
pnpm dev                    # run site at http://localhost:3000
pnpm prisma migrate dev     # apply schema changes
pnpm prisma studio          # browse DB visually
pnpm test / pnpm test:e2e   # run tests
```

---

## 4. High-Level Architecture

```mermaid
flowchart TD
    V[Visitor browser] -->|HTTPS| CDN[Vercel Edge / Cloudflare CDN]
    A[Admin browser] -->|HTTPS| CDN
    CDN --> NEXT[Next.js App - App Router]

    subgraph NEXT_APP[Next.js Application]
      PUB[Public pages - SSG/ISR]
      ADM[Admin pages - protected by middleware]
      API[Route Handlers + Server Actions]
    end

    NEXT --> PUB
    NEXT --> ADM
    NEXT --> API

    API --> DB[(PostgreSQL)]
    API --> MEDIA[Cloudinary / R2]
    API --> MAIL[Resend - Email]
    API --> RL[Upstash Redis - rate limit]
    PUB --> DB
    ADM --> DB
```

**Rendering strategy**
- **Static (SSG) + ISR:** home, services, about, blog posts, project pages. Revalidated on admin edits via `revalidatePath`/`revalidateTag`. Gives the best speed and SEO.
- **Dynamic (SSR):** admin pages, lead submission endpoints.
- **Client components:** only where interactivity is needed (calculator, forms, sliders).

---

## 5. Sitemap and Routes

### Public
| Route | Purpose |
|---|---|
| `/` | Home: hero, services, why us, featured projects, calculator teaser, testimonials, CTA |
| `/about` | Company story, team, certifications, values |
| `/services` | Services overview |
| `/services/[slug]` | Residential rooftop, commercial, industrial, solar water heater, solar pumps, AMC/maintenance, etc. |
| `/projects` | Portfolio grid with filters (type, city, capacity) |
| `/projects/[slug]` | Case study: location, kW, savings, photos |
| `/solar-calculator` | Savings/ROI and system-size estimator (captures lead) |
| `/subsidy` | Government subsidy guide (e.g. PM Surya Ghar), process, eligibility |
| `/blog` | Article list with category filter |
| `/blog/[slug]` | Article |
| `/faq` | FAQs (with FAQ schema) |
| `/testimonials` | Customer reviews |
| `/contact` | Contact form, map, phone, WhatsApp, address |
| `/get-quote` | Multi-step quote request form |
| `/privacy-policy`, `/terms` | Legal |
| `/locations/[city]` | *(Phase 2)* Local SEO pages, e.g. Indore, Bhopal, Ujjain, Dewas |
| `/sitemap.xml`, `/robots.txt` | Generated by Next.js metadata routes |

### Admin (all protected)
| Route | Purpose |
|---|---|
| `/admin/login` | Login |
| `/admin` | Dashboard: new leads, stats, recent activity |
| `/admin/leads` | List, filter, status, notes, export CSV |
| `/admin/leads/[id]` | Lead detail and activity timeline |
| `/admin/services` | CRUD services |
| `/admin/projects` | CRUD projects and galleries |
| `/admin/blog` | CRUD posts, drafts, scheduling |
| `/admin/testimonials` | CRUD testimonials |
| `/admin/faqs` | CRUD FAQs |
| `/admin/media` | Media library |
| `/admin/settings` | Site info (phone, email, address, socials), default SEO, announcement banner |
| `/admin/users` | Manage admin users and roles (super admin only) |

---

## 6. Feature List

### 6.1 Public site (must-have, v1)
- Responsive, mobile-first design (most Indian traffic is mobile)
- Lead capture: contact form, quote form, callback request
- Floating **WhatsApp** and **Call** buttons
- Solar savings calculator (inputs: monthly bill, roof area, state/tariff → kW size, estimated cost, subsidy, payback)
- Project portfolio, testimonials, FAQ, blog
- Google Maps embed and business details (NAP consistency)
- Cookie/consent banner (only if non-essential tracking is used)
- Custom 404 and 500 pages

### 6.2 Admin panel (must-have, v1)
- Secure login with sessions, logout, change password
- Lead management (status: New → Contacted → Site Visit → Quoted → Won/Lost)
- Content CRUD for services, projects, blog, testimonials, FAQs
- Image upload with preview, alt-text field (SEO)
- Per-page SEO fields (meta title, description, OG image, canonical, noindex)
- Site-wide settings
- Role-based access: `SUPER_ADMIN`, `EDITOR` (content only), `SALES` (leads only)
- Audit log (who changed what)

### 6.3 Nice-to-have (Phase 2+)
- Location landing pages, multi-language (Hindi), lead email/WhatsApp automation, PDF quotation generator, before/after slider, live chat, newsletter, Google reviews widget, customer portal for AMC tickets.

---

## 7. Folder Structure

```
adina-solar/
├─ prisma/
│  ├─ schema.prisma
│  ├─ migrations/
│  └─ seed.ts                 # creates first super admin + sample content
├─ public/                    # static assets, favicons, logo
├─ src/
│  ├─ app/
│  │  ├─ (public)/            # public route group, shared header/footer layout
│  │  │  ├─ page.tsx
│  │  │  ├─ about/
│  │  │  ├─ services/[slug]/
│  │  │  ├─ projects/[slug]/
│  │  │  ├─ blog/[slug]/
│  │  │  ├─ solar-calculator/
│  │  │  ├─ subsidy/
│  │  │  ├─ faq/
│  │  │  ├─ contact/
│  │  │  └─ get-quote/
│  │  ├─ admin/
│  │  │  ├─ login/
│  │  │  └─ (dashboard)/      # protected layout
│  │  │     ├─ page.tsx
│  │  │     ├─ leads/
│  │  │     ├─ services/
│  │  │     ├─ projects/
│  │  │     ├─ blog/
│  │  │     ├─ testimonials/
│  │  │     ├─ faqs/
│  │  │     ├─ media/
│  │  │     ├─ settings/
│  │  │     └─ users/
│  │  ├─ api/
│  │  │  ├─ auth/[...nextauth]/route.ts
│  │  │  ├─ leads/route.ts
│  │  │  └─ upload/route.ts
│  │  ├─ sitemap.ts
│  │  ├─ robots.ts
│  │  ├─ not-found.tsx
│  │  └─ layout.tsx
│  ├─ components/
│  │  ├─ ui/                  # shadcn components
│  │  ├─ layout/              # Header, Footer, MobileNav, FloatingCTA
│  │  ├─ sections/            # Hero, ServicesGrid, Testimonials, CTA...
│  │  ├─ forms/               # ContactForm, QuoteForm
│  │  ├─ admin/               # tables, editors, sidebar
│  │  └─ seo/                 # JsonLd components
│  ├─ lib/
│  │  ├─ db.ts                # Prisma client singleton
│  │  ├─ auth.ts              # Auth.js config
│  │  ├─ validations/         # Zod schemas
│  │  ├─ seo.ts               # metadata helpers
│  │  ├─ email.ts
│  │  ├─ rate-limit.ts
│  │  ├─ calculator.ts        # solar calculation logic (pure, testable)
│  │  └─ utils.ts
│  ├─ actions/                # server actions (leads, content CRUD)
│  ├─ services/               # data-access layer (queries per entity)
│  ├─ types/
│  └─ middleware.ts           # protects /admin/*
├─ tests/
│  ├─ unit/
│  └─ e2e/
├─ .env.example
├─ .github/workflows/ci.yml
├─ AGENTS.md                  # rules for Antigravity (see section 17)
├─ architecture.md            # this file
└─ docker-compose.yml
```

**Layering rule:** UI → server actions/route handlers → `services/` (DB queries) → Prisma. Components never call Prisma directly.

---

## 8. Data Model (Prisma sketch)

```prisma
enum Role { SUPER_ADMIN EDITOR SALES }
enum LeadStatus { NEW CONTACTED SITE_VISIT QUOTED WON LOST }
enum PostStatus { DRAFT PUBLISHED SCHEDULED }
enum CustomerType { RESIDENTIAL COMMERCIAL INDUSTRIAL AGRICULTURAL }

model User {
  id           String   @id @default(cuid())
  name         String
  email        String   @unique
  passwordHash String
  role         Role     @default(EDITOR)
  isActive     Boolean  @default(true)
  lastLoginAt  DateTime?
  createdAt    DateTime @default(now())
  posts        Post[]
  auditLogs    AuditLog[]
}

model Lead {
  id           String       @id @default(cuid())
  name         String
  phone        String
  email        String?
  city         String?
  customerType CustomerType?
  monthlyBill  Int?
  roofArea     Int?
  message      String?
  source       String?      // contact_form, quote_form, calculator, whatsapp
  utmSource    String?
  utmMedium    String?
  utmCampaign  String?
  status       LeadStatus   @default(NEW)
  assignedToId String?
  notes        LeadNote[]
  createdAt    DateTime     @default(now())
  updatedAt    DateTime     @updatedAt
  @@index([status, createdAt])
}

model LeadNote {
  id        String   @id @default(cuid())
  leadId    String
  lead      Lead     @relation(fields: [leadId], references: [id], onDelete: Cascade)
  authorId  String
  body      String
  createdAt DateTime @default(now())
}

model Service {
  id          String  @id @default(cuid())
  slug        String  @unique
  title       String
  summary     String
  content     String        // rich text HTML
  iconOrImage String?
  order       Int     @default(0)
  isPublished Boolean @default(true)
  seoTitle       String?
  seoDescription String?
  ogImage        String?
  faqs        Faq[]
  updatedAt   DateTime @updatedAt
}

model Project {
  id          String  @id @default(cuid())
  slug        String  @unique
  title       String
  location    String
  type        CustomerType
  capacityKw  Float
  completedOn DateTime?
  summary     String
  content     String
  coverImage  String
  gallery     ProjectImage[]
  isFeatured  Boolean @default(false)
  isPublished Boolean @default(true)
  seoTitle       String?
  seoDescription String?
  updatedAt   DateTime @updatedAt
}

model ProjectImage {
  id        String  @id @default(cuid())
  projectId String
  project   Project @relation(fields: [projectId], references: [id], onDelete: Cascade)
  url       String
  alt       String
  order     Int     @default(0)
}

model Post {
  id          String     @id @default(cuid())
  slug        String     @unique
  title       String
  excerpt     String
  content     String
  coverImage  String?
  category    String?
  tags        String[]
  status      PostStatus @default(DRAFT)
  publishedAt DateTime?
  authorId    String
  author      User       @relation(fields: [authorId], references: [id])
  seoTitle       String?
  seoDescription String?
  ogImage        String?
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

model Testimonial {
  id          String  @id @default(cuid())
  name        String
  location    String?
  rating      Int     @default(5)
  quote       String
  photoUrl    String?
  isPublished Boolean @default(true)
  order       Int     @default(0)
}

model Faq {
  id        String   @id @default(cuid())
  question  String
  answer    String
  serviceId String?
  service   Service? @relation(fields: [serviceId], references: [id])
  order     Int      @default(0)
}

model Media {
  id         String   @id @default(cuid())
  url        String
  publicId   String
  alt        String?
  width      Int?
  height     Int?
  uploadedAt DateTime @default(now())
}

model SiteSetting {
  key   String @id          // e.g. "contact.phone", "social.facebook", "seo.default_title"
  value Json
}

model AuditLog {
  id        String   @id @default(cuid())
  userId    String
  user      User     @relation(fields: [userId], references: [id])
  action    String   // CREATE, UPDATE, DELETE, LOGIN
  entity    String
  entityId  String?
  createdAt DateTime @default(now())
}
```

---

## 9. Authentication and Security

**Authentication**
- Auth.js Credentials provider; passwords hashed with argon2.
- Sessions via secure, `HttpOnly`, `SameSite=Lax` cookies (JWT or DB sessions).
- `middleware.ts` blocks all `/admin/*` (except `/admin/login`) for unauthenticated users.
- **Authorization is checked again on the server** in every server action and route handler (`requireRole(...)`). Never rely only on middleware or hidden UI.
- Login rate limit: 5 attempts / 15 minutes / IP+email; generic error message ("Invalid credentials").
- No public registration. First admin is created by `prisma/seed.ts`; others by Super Admin.
- Optional later: 2FA (TOTP) for admins, password reset via email.

**Application security checklist**
- [ ] Validate every input with Zod on the server
- [ ] Prisma parameterized queries only (no raw SQL with string concat)
- [ ] Sanitize rich-text HTML before saving/rendering (e.g. `sanitize-html` / DOMPurify)
- [ ] Security headers in `next.config.ts`: CSP, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS
- [ ] CSRF: use Server Actions (built-in origin checks) and same-site cookies
- [ ] Turnstile/reCAPTCHA + honeypot field + rate limit on public forms
- [ ] File upload checks: type allow-list (jpg/png/webp/avif/pdf), max size (e.g. 5 MB), server-side verification
- [ ] Secrets only in env vars; `.env` in `.gitignore`
- [ ] Least-privilege DB user in production
- [ ] Automated daily DB backups (Neon/Supabase point-in-time recovery + occasional manual dump)
- [ ] `pnpm audit` / Dependabot enabled

---

## 10. SEO Strategy

### 10.1 Technical SEO
- **Metadata API:** every page exports `generateMetadata()` with unique title (≤ 60 chars), description (≤ 160 chars), canonical URL, Open Graph and Twitter tags.
- **`sitemap.ts`** generates URLs dynamically from DB (services, projects, posts, locations); **`robots.ts`** disallows `/admin` and `/api`.
- **Clean URLs:** lowercase, hyphenated slugs (`/services/rooftop-solar-indore`).
- **Canonical tags** to avoid duplicate content; `noindex` for admin, thank-you, and search/filter pages.
- **301 redirects** managed in `next.config.ts` (or a `Redirect` table later) when slugs change.
- **HTTPS only**, `www` ↔ non-`www` consolidated to one version.
- **Breadcrumbs** on inner pages (UI + schema).
- Submit sitemap in **Google Search Console** and **Bing Webmaster Tools**; verify domain.

### 10.2 Structured data (JSON-LD)
| Page | Schema |
|---|---|
| Site-wide | `Organization`, `WebSite` |
| Home/Contact | `LocalBusiness` (name, address, phone, geo, hours, sameAs) |
| Service pages | `Service` |
| Blog posts | `Article` / `BlogPosting` |
| FAQ sections | `FAQPage` |
| Inner pages | `BreadcrumbList` |
| Testimonials | `Review` / `AggregateRating` (only if genuine and compliant) |

### 10.3 Performance (Core Web Vitals)
Targets: **LCP < 2.5 s, INP < 200 ms, CLS < 0.1**, Lighthouse ≥ 90 on mobile.
- `next/image` for all images (AVIF/WebP, explicit width/height, `priority` for hero only)
- `next/font` (self-hosted fonts, `display: swap`)
- Server Components by default; lazy-load heavy client widgets (maps, calculator charts)
- ISR/static generation for content pages
- Avoid heavy third-party scripts; load analytics with `next/script` `afterInteractive`/`lazyOnload`

### 10.4 On-page and content SEO
- One `<h1>` per page, logical `h2/h3` hierarchy, descriptive alt text for every image
- Internal linking: services ↔ projects ↔ blog ↔ calculator ↔ quote
- Target keyword map (maintain in `/docs/seo-keywords.md`), e.g.:
  - Home: *solar company in Indore*
  - Services: *rooftop solar installation Indore*, *commercial solar plant Madhya Pradesh*
  - Subsidy: *PM Surya Ghar subsidy Madhya Pradesh*
  - Blog: *solar panel cost in India*, *on-grid vs off-grid solar*, *net metering MP*
- Content calendar: 2 to 4 helpful articles per month

### 10.5 Local SEO
- Create and verify **Google Business Profile**; keep NAP (name, address, phone) identical on site, GBP, and directories
- Embed map on Contact; add `LocalBusiness` schema with geo coordinates
- City/area landing pages (Phase 2) with unique content (don't clone text)
- Collect Google reviews; link to the review page

### 10.6 Tracking
- GA4 events: `generate_lead`, `click_whatsapp`, `click_call`, `calculator_used`, `quote_started`, `quote_submitted`
- Search Console for queries, indexing, and Core Web Vitals; Clarity for behavior

---

## 11. Lead Flow

```mermaid
sequenceDiagram
    participant U as Visitor
    participant F as Form (client)
    participant S as Server Action
    participant DB as PostgreSQL
    participant E as Email (Resend)
    participant A as Admin
    U->>F: Fill quote/contact form
    F->>S: Submit (Zod-validated + Turnstile token)
    S->>S: Verify captcha, rate limit, sanitize
    S->>DB: Insert Lead (status NEW, UTM, source)
    S->>E: Notify team + auto-reply to visitor
    S-->>F: Success state / thank-you page
    A->>DB: Review in /admin/leads, update status, add notes
```

---

## 12. Admin Content Workflow
1. Editor logs in → creates/edits content → uploads images (alt text required).
2. Server action validates, saves to DB, writes an audit-log entry.
3. Calls `revalidatePath`/`revalidateTag` so the public page updates immediately.
4. Blog supports **Draft → Published**, with optional scheduled publish (cron job on Vercel or a check at request time).

---

## 13. Environment Variables (`.env.example`)

```bash
# App
NEXT_PUBLIC_SITE_URL=http://localhost:3000
NODE_ENV=development

# Database
DATABASE_URL="postgresql://adina:adina_dev@localhost:5432/adina_solar"

# Auth
AUTH_SECRET=generate_with_openssl_rand_base64_32
AUTH_URL=http://localhost:3000

# Seed admin (used only by prisma/seed.ts)
SEED_ADMIN_EMAIL=
SEED_ADMIN_PASSWORD=

# Email
RESEND_API_KEY=
EMAIL_FROM="Adina Solar <no-reply@yourdomain.com>"
LEAD_NOTIFY_EMAIL=

# Media
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# Anti-spam / rate limiting
NEXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=
UPSTASH_REDIS_REST_URL=
UPSTASH_REDIS_REST_TOKEN=

# Analytics
NEXT_PUBLIC_GA_ID=
NEXT_PUBLIC_CLARITY_ID=
SENTRY_DSN=
```

---

## 14. Testing and Quality
- **Unit (Vitest):** calculator logic, Zod schemas, slug/SEO helpers.
- **E2E (Playwright):** submit quote form, admin login, create/edit/publish a post, access control (EDITOR cannot open `/admin/users`).
- **Linting/formatting:** ESLint + Prettier, `tsc --noEmit` in CI.
- **Pre-commit:** Husky + lint-staged.
- **Lighthouse CI** on key pages for performance and SEO regressions.
- **Accessibility:** semantic HTML, keyboard navigation, color contrast (WCAG AA), `axe` checks.

**CI (`.github/workflows/ci.yml`):** install → lint → typecheck → unit tests → build → (E2E on PRs to `main`).

---

## 15. Deployment and Environments

| Environment | Purpose | Notes |
|---|---|---|
| Local | Development | Docker Postgres, `.env.local` |
| Preview | Every PR/branch | Vercel preview + separate staging DB |
| Production | Live site | Vercel + production DB, custom domain |

**Release steps**
1. Merge to `main` → CI passes → Vercel auto-deploys.
2. Run `prisma migrate deploy` against production (as a build/deploy step).
3. Smoke-test: home, contact form, admin login, sitemap.
4. Verify in Search Console; monitor Sentry and analytics.

**Git workflow:** `main` (production) ← `develop` or short-lived `feature/*` branches via PR. Conventional commits (`feat:`, `fix:`, `chore:`).

**Backup and recovery:** DB point-in-time recovery enabled; monthly manual export; keep media originals in Cloudinary/R2.

---

## 16. Compliance and Legal (India)
- Privacy Policy and Terms pages (data collected, purpose, retention, contact for grievances), aligned with India's **Digital Personal Data Protection Act, 2023**.
- Consent checkbox on forms; don't collect more than needed.
- Cookie notice if using analytics/marketing cookies.
- Display GST number, registered address, and relevant certifications (e.g. MNRE/DISCOM empanelment, ISO) **only if actually held**.
- Subsidy and savings figures must be marked as estimates with a disclaimer and "last updated" date.

---

## 17. Working With Antigravity (AI Agent Guidelines)

Create an `AGENTS.md` in the repo root so agents follow project conventions:

```md
# Agent Rules: Adina Solar
- Read architecture.md before making structural changes.
- Stack: Next.js App Router, TypeScript (strict), Tailwind, shadcn/ui, Prisma, Auth.js, Zod.
- Server Components by default; add "use client" only when required.
- Never call Prisma from components; use src/services/*.
- Validate all inputs with Zod schemas in src/lib/validations.
- Every admin action must call requireRole() server-side.
- Every public page must export generateMetadata() and appropriate JSON-LD.
- Use next/image and next/font. Images need alt text.
- Do not commit secrets. Update .env.example when adding env vars.
- After schema changes: create a migration, update seed, update architecture.md.
- Write or update tests for new logic. Run lint, typecheck, and tests before finishing.
- Make small, reviewable changes; one feature per branch.
```

**Recommended workflow:** give the agent **one phase task at a time** (e.g. "Implement Lead model, quote form, server action, email notification, and admin leads list"), review the diff, run the app, then commit. Always review auth, validation, and upload code by hand.

---

## 18. Build Roadmap

| Phase | Scope | Outcome |
|---|---|---|
| **0. Setup** | Repo, Next.js, Tailwind, shadcn, Prisma, Docker DB, CI, `AGENTS.md` | Project skeleton running locally |
| **1. Design system** | Brand colors, typography, Header/Footer, layout, reusable sections | Consistent UI base |
| **2. Public pages** | Home, About, Services, Contact (static content first) | Presentable site |
| **3. Database + Admin auth** | Prisma schema, seed, Auth.js, proxy, admin layout, SQLite & PostgreSQL switcher | Secure `/admin` + Production DB ready |
| **4. Leads** | Contact/quote forms, anti-spam, emails, admin lead management | Working lead pipeline |
| **5. CMS modules** | Services, projects, testimonials, FAQs, media library, settings in admin | Owner can edit content |
| **6. Blog** | TipTap editor, drafts/publish, categories | Content marketing engine |
| **7. Calculator + Subsidy** | Solar calculator with lead capture, subsidy guide | Conversion booster |
| **8. SEO pass** | Metadata, JSON-LD, sitemap, robots, redirects, performance tuning, alt text | Search-ready |
| **9. QA + Security** | E2E tests, security headers, accessibility, Lighthouse | Launch-ready |
| **10. Launch** | Domain, DNS, production DB, Search Console, GBP, GA4, backups | Live site |
| **11. Post-launch** | Location programmatic SEO pages (Ghaziabad, Noida, Greater Noida, Meerut, Delhi NCR, Hapur), reviews, PDF quotes | Growth |

---

## 19. Open Decisions (fill in before building)
- [ ] Brand assets: logo, colors, fonts
- [ ] Final domain name and email address
- [ ] Exact services offered and service areas
- [ ] Real project photos, certifications, and testimonials
- [ ] Calculator assumptions (tariff per unit, cost per kW, subsidy rules, generation per kW per day for Indore)
- [ ] Phone/WhatsApp numbers and business hours
- [ ] Hosting budget (Vercel free tier vs paid vs Indian VPS)
- [ ] Hindi language support: v1 or later?

---

*Keep this document updated. If code and this file disagree, fix one of them the same day.*
