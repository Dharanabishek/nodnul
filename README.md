# Nodnul Website

Marketing website, product pages, services overview, contact/waitlist API, and MDX blog for **Nodnul** built with Next.js (App Router), TypeScript, and Tailwind CSS.

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file from `.env.example`:

```bash
cp .env.example .env.local
```

3. Start the development server:

```bash
npm run dev
```

4. Run lint and production build checks before committing:

```bash
npm run lint
npm run build
```

## Environment Variables

Configure these in `.env.local` for local development and in Vercel Project Settings for deployments:

| Variable | Required | Description |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes (for email delivery) | API key from [Resend](https://resend.com) used by `src/lib/email.ts` to send contact and waitlist notifications. |
| `CONTACT_TO_EMAIL` | Yes (for email delivery) | Destination inbox that receives `/api/contact` submissions. |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender address in Resend (defaults to `onboarding@resend.dev` if unset). |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical production URL (e.g. `https://nodnul.tech`), used for `metadataBase`, `sitemap.xml`, and `robots.txt`. |
| `NEXT_PUBLIC_SUPABASE_URL` | Yes (for auth & DB) | Project URL from your dedicated Nodnul Supabase project. |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Yes (for auth & DB) | Public anon key from your dedicated Nodnul Supabase project. |
| `SUPABASE_SERVICE_ROLE_KEY` | Yes (server-only) | Service role key used only on the server (`src/lib/supabase/server.ts`) for `/api/contact` writes. **Never** expose this in client components or `NEXT_PUBLIC_*` variables. |

> **Note:** `/api/contact` uses an in-memory rate limiter in `src/lib/rate-limit.ts`. In serverless or multi-instance deployments (such as Vercel), rate limits are per-instance; swap in Redis/Upstash if you need shared global limits.

## Supabase Setup

Nodnul uses a **dedicated Supabase project** (separate from CRAMS) for authentication, user profiles, service requests, waitlist signups, and contact messages.

1. **Create a dedicated project**: Create a new project for Nodnul in the Supabase dashboard.
2. **Run the initial migration**: Apply `supabase/migrations/0001_init.sql` either by pasting its contents into the Supabase **SQL Editor** and running it, or via the Supabase CLI (`supabase db push`). This creates `profiles`, `service_requests`, `waitlist_signups`, and `contact_messages` with Row Level Security enabled on all tables.
3. **Set environment variables**: Add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, and `SUPABASE_SERVICE_ROLE_KEY` (server-only) to `.env.local` and your Vercel project settings.
4. **Configure Site URL and Redirect URLs**: In Supabase **Authentication → URL Configuration**:
   - Set **Site URL** to your production domain (e.g. `https://<your-domain>`), or `http://localhost:3000` during local-only testing.
   - Add both `http://localhost:3000/auth/callback` (local dev) and `https://<your-domain>/auth/callback` (production) to **Redirect URLs**.
5. **Configure custom SMTP**: In Supabase **Authentication → SMTP Settings** (or **Project Settings → Auth**), configure a custom SMTP provider (such as Resend SMTP) so email verification and password-reset emails are delivered reliably without hitting Supabase's built-in rate limits.

## Adding a Blog Post (MDX)

Blog posts live in `content/blog/` at the repository root and are statically generated at build time (`src/lib/blog.ts`, `src/app/blog/[slug]/page.tsx`).

1. Create a new `.mdx` file in `content/blog/`, e.g. `content/blog/my-new-post.mdx`. The filename becomes the URL slug (`/blog/my-new-post`).
2. Add the required frontmatter at the top of the file:

```mdx
---
title: "Your post title"
date: "2026-04-01"
description: "A concise one-sentence summary shown on the blog index and in metadata."
---

Write your post content in Markdown/MDX below.
```

3. Use `{/* comment */}` for MDX comments (HTML `<!-- -->` comments are not valid in MDX).
4. Run `npm run build` to verify the new post is picked up by `generateStaticParams` and `sitemap.ts`.

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket and import it into Vercel.
2. Framework preset: **Next.js** (build command `npm run build`, install command `npm install`).
3. Add `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (once domain is verified in Resend), and `NEXT_PUBLIC_SITE_URL` in **Project Settings → Environment Variables**.
4. Deploy. Static pages (including `/blog/*`, `/sitemap.xml`, and `/robots.txt`) are pre-rendered, and `/api/contact` runs as a dynamic route handler.

## Pre-Launch `TODO` Checklist

Search for `TODO` across the repo (`grep -rn "TODO" src/ content/ public/`) before going live. Key placeholders to replace:

- **Brand & visual tokens**:
  - `public/logo.svg` — replace placeholder logo SVG with final brand mark.
  - `public/founders/founder-1.svg` & `founder-2.svg` — replace placeholder portraits (or swap paths in `src/content/about.ts`).
  - `src/app/globals.css` — replace placeholder brand (`#4C2365`) and neutral palette tokens.
- **Contact & scheduling details**:
  - `src/content/site.ts` — replace `hello@nodnul.example` footer contact email.
  - `src/content/home.ts` — replace placeholder booking link and contact email.
  - `src/content/contact.ts` — replace placeholder email, phone number, and Cal.com/Calendly booking URL.
  - `.env.example` / deployment env — confirm `NEXT_PUBLIC_SITE_URL` and `CONTACT_FROM_EMAIL`.
- **Copy & product details**:
  - `src/content/products.ts` — fill in final Reache `"What to expect"` details.
  - `src/content/services.ts` — review placeholder service descriptions, deliverables, and process copy.
  - `src/content/about.ts` — replace founder names, roles, bios, alt text, and the Nodnul origin story.
  - `src/content/blog.ts` & `content/blog/*.mdx` — review blog copy and expand post outlines.
- **Legal pages**:
  - `src/content/legal.ts` (`src/app/privacy/page.tsx`, `src/app/terms/page.tsx`) — replace `"Draft, needs review"` placeholder text with counsel-reviewed Privacy Policy and Terms of Service.
