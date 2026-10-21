# Production Database Setup & Migration Guide

This document explains how to migrate Adina Solar from local SQLite (`file:./dev.db`) to a managed PostgreSQL database (Neon, Supabase, Vercel Postgres, or AWS RDS).

---

## 1. Why Switch to PostgreSQL for Production?
- Vercel and serverless functions operate in **ephemeral, read-only** execution environments. A local SQLite file (`dev.db`) cannot persist new customer leads, blog updates, or admin changes on Vercel.
- PostgreSQL provides connection pooling, high availability, point-in-time recovery, and concurrent write support.

---

## 2. Recommended Free Hosted Databases

### Option A: Neon.tech (Recommended)
1. Sign up at [neon.tech](https://neon.tech) (Free tier includes 0.5 GB storage and autoscaling compute).
2. Create a project named `adina-solar`.
3. Copy the pooled connection string (with `?sslmode=require`). Example:
   ```env
   DATABASE_URL="postgresql://neondb_owner:npg_password@ep-green-wind.ap-southeast-1.aws.neon.tech/neondb?sslmode=require"
   ```

### Option B: Supabase
1. Create a project at [supabase.com](https://supabase.com).
2. Go to **Project Settings > Database > Connection string > URI**.
3. Use the **Transaction Pooler** string (Port 6543) for serverless environments.

### Option C: Local PostgreSQL via Docker
Run the included `docker-compose.yml`:
```bash
docker compose up -d
```
Connection string:
```env
DATABASE_URL="postgresql://adina:adina_dev_password@localhost:5432/adina_solar"
```

---

## 3. Step-by-Step Migration to PostgreSQL

### Step 1: Switch Prisma datasource to PostgreSQL
Run the automated switcher:
```bash
npm run db:switch:postgres
```
This updates `prisma/schema.prisma` provider to `"postgresql"` and regenerates the Prisma client.

### Step 2: Set your PostgreSQL DATABASE_URL in `.env`
Update `.env` (or set in Vercel project environment variables):
```env
DATABASE_URL="postgresql://<user>:<password>@<host>/<database>?sslmode=require"
```

### Step 3: Push schema to PostgreSQL
Initialize all tables (User, Lead, LeadNote, Service, Project, Post, Testimonial, Faq, Media, SiteSetting, AuditLog):
```bash
npx prisma db push
```

### Step 4: Seed initial data
Populates your default admin user, services, projects, blog articles, testimonials, and FAQs:
```bash
npm run db:seed
```

---

## 4. Deploying to Vercel

1. In your **Vercel Dashboard**, go to **Settings > Environment Variables**.
2. Add:
   - `DATABASE_URL`: Your PostgreSQL connection string.
   - `AUTH_SECRET`: Random 32+ char secret.
   - `NEXT_PUBLIC_SITE_URL`: Your production domain (e.g. `https://adinasolar.com`).
   - `RESEND_API_KEY`: Your Resend email API key.
   - `LEAD_NOTIFY_EMAIL`: Where you want lead alerts delivered.
3. Because `package.json` now includes:
   ```json
   "build": "prisma generate && next build"
   ```
   Vercel will automatically generate the Prisma client before building the static and dynamic pages.

---

## 5. Switching Back to Local SQLite
If you want to return to SQLite for offline local development anytime:
```bash
npm run db:switch:sqlite
```
And ensure `.env` has `DATABASE_URL="file:./dev.db"`.
