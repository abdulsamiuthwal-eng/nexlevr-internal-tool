<div align="center">

# NEXLEVR Internal Tool

**Intern Task Submissions, Code Reviews, and XP Progress Portal**

Built for the **NEXLEVR AI-Native Full Stack Internship — Advanced Track (Quest 1)**

[![Live Demo](https://img.shields.io/badge/Live-Vercel-000000?style=for-the-badge&logo=vercel)](https://nexlevr-internal-tool-phi.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.5-000000?style=for-the-badge&logo=nextdotjs)](https://nextjs.org)
[![Supabase](https://img.shields.io/badge/Supabase-Postgres%20%26%20Auth-3FCF8E?style=for-the-badge&logo=supabase)](https://supabase.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org)

**[Live Application](https://nexlevr-internal-tool-phi.vercel.app)** · **[GitHub Repository](https://github.com/abdulsamiuthwal-eng/nexlevr-internal-tool)**

</div>

---

## Overview

The **NEXLEVR Internal Tool** tracks interns end-to-end across all **44 official NEXLEVR tracks** and **3 skill levels** (`Beginner`, `Intermediate`, `Advanced`). Interns can submit live deployments and GitHub repositories for each quest, while reviewers can inspect cohort progress, leave actionable feedback, and approve or request revisions in real time.

## Key Features

- **Production Authentication (`/login`):** Sign-In, Create Account (with searchable 44-track & level selector), show/hide password toggle, and Forgot Password email reset powered by Supabase Auth.
- **Intern Workspace (`/intern`):** Dynamic track breadcrumb & level switcher, sticky Rank/XP progress card, glowing active quest timeline rail, inline submission & edit form, 1-click **Copy LinkedIn Post** helper, certificate unlock tracker, and submission history.
- **Reviewer Console (`/reviewer`):** Live KPI summary cards, searchable **Review Queue** with status filter pills (`All`, `Pending`, `Approved`, `Needs Revision`), inline **Approve Quest** / **Request Revision** evaluation form, and **Active Interns** cohort roster with XP bars and portfolio links.
- **Settings Portal (`/settings`):** Shared across both Intern and Reviewer roles with 5 animated tabs — **Profile** (avatar upload to Supabase Storage, bio, GitHub/LinkedIn/Portfolio links), **Track & Role**, **Security** (password update & reset email), **Appearance**, and **Notifications & Privacy**.
- **NEXLEVR Design System:** Dual Light (`#f6f3ee` + `#d7372a`) and Dark (`#090607` + blood-red `#e11d2e` spotlight, architectural grid, and animated crimson silk waves) themes with `Space Grotesk`, floating frosted-glass pill navbar, custom SVG favicon, and ember-lit footer.

## Tech Stack

| Layer | Technology |
|---|---|
| **Framework** | Next.js 16 (App Router, Turbopack, Cache Components) |
| **Language** | TypeScript 5 |
| **Styling & Motion** | Tailwind CSS v4, custom CSS keyframes & transitions, `lucide-react` |
| **Database & Auth** | Supabase (PostgreSQL, Row Level Security, Auth, Storage) |
| **Deployment** | Vercel |

## API & Auth Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| `GET` | `/api/health` | Public | Verifies Supabase database connectivity |
| `GET` | `/api/tasks` | Authenticated | Lists all ordered track quests |
| `GET` / `POST` | `/api/submissions` | Intern / Reviewer | Fetches submissions or creates/resubmits a quest |
| `GET` / `PATCH` | `/api/submissions/[id]` | Owner / Reviewer | Reads or edits an unapproved submission |
| `PATCH` | `/api/submissions/[id]/review` | Reviewer | Approves or requests revisions with feedback |
| `GET` / `PATCH` | `/api/profile` | Authenticated | Reads or updates profile, avatar, links & preferences |
| `PATCH` | `/api/profile/track` | Authenticated | Updates selected internship track & level |
| `GET` | `/auth/callback` | Public | Exchanges Supabase auth code for session |
| `POST` | `/auth/signout` | Authenticated | Signs out and redirects to `/login` |

## Application Routes

| Route | Access | Purpose |
|---|---|---|
| `/` | Authenticated | Role-based redirect (`/intern` or `/reviewer`) |
| `/login` | Public | Sign-In, Create Account (44 tracks), and Forgot Password |
| `/intern` | Intern | Quest timeline, XP tracker, submissions, certificate & resources |
| `/reviewer` | Reviewer | KPI overview, Review Queue, and Active Interns roster |
| `/settings` | Authenticated | Profile, Track & Role, Security, Appearance, and Notifications |

## Database & Storage Setup

SQL migrations are located in `supabase/migrations/`:

1. `001_init.sql` — Creates `profiles`, `tasks` (seeded with Quest 1 & Quest 2), `submissions`, Row Level Security (RLS) policies, and the `handle_new_user()` signup trigger.
2. `002_track_metadata.sql` — Persists the user's selected track and level from signup metadata.
3. `003_profile_settings.sql` — Adds profile/social columns (`avatar_url`, `bio`, `github_url`, `linkedin_url`, `portfolio_url`, notification/privacy flags) and configures the public `avatars` Storage bucket with per-user RLS policies.
4. `004_security_indexes.sql` — Adds query indexes on `submissions(intern_id, status)`, `submissions(updated_at)`, and `profiles(role)`.

## Security

- **Row Level Security (RLS):** Enabled across `profiles`, `tasks`, `submissions`, and `avatars` Storage.
- **Role & Ownership Guards:** Every dashboard and API route enforces `requireAuth()` / `requireRole()` and verifies submission ownership or reviewer role.
- **Hardening:** Security headers (`X-Frame-Options: DENY`, `nosniff`, `Referrer-Policy`, `Permissions-Policy`), open-redirect sanitization on `/auth/callback`, server-side quest unlock enforcement, and strict URL/UUID/JSON body validation.

## Local Development

1. **Clone and install dependencies:**
   ```bash
   git clone https://github.com/abdulsamiuthwal-eng/nexlevr-internal-tool.git
   cd nexlevr-internal-tool
   npm install
   ```

2. **Configure environment variables:**
   Copy `.env.example` to `.env.local` and add your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Production Deployment (Vercel)

1. Push to `master` or deploy directly with `vercel --prod`.
2. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in Vercel Project Settings -> Environment Variables.
3. In **Supabase Dashboard -> Authentication -> URL Configuration**, set:
   - **Site URL:** `https://nexlevr-internal-tool-phi.vercel.app`
   - **Redirect URLs:** `https://nexlevr-internal-tool-phi.vercel.app/**`

## Folder Structure

```text
src/
├── app/
│   ├── (auth)/login/              # Sign-In, Create Account & Password Reset
│   ├── (dashboard)/
│   │   ├── intern/                # Intern workspace, quests & submissions
│   │   ├── reviewer/              # Reviewer console, queue & intern roster
│   │   ├── settings/              # 5-tab account & profile settings portal
│   │   ├── layout.tsx             # Protected dashboard shell
│   │   └── template.tsx           # Smooth route transitions
│   ├── api/                       # Health, tasks, submissions, review & profile APIs
│   ├── auth/                      # OAuth/email callback & signout handlers
│   └── icon.svg                   # Custom NEXLEVR SVG favicon
├── components/
│   ├── auth/                      # LoginForm, AuthBrandPanel & TrackSelector
│   ├── brand/                     # Official NEXLEVR wordmark logo
│   ├── dashboard/                 # Navbar, Footer, QuestCard, XpProgressCard
│   ├── intern/                    # SubmissionForm, TrackHeroHeader, Certificate card
│   ├── reviewer/                  # ReviewQueueSection, ReviewActionForm, InternRoster
│   ├── settings/                  # Profile, Track, Security, Appearance & Notifications
│   ├── theme/                     # ThemeProvider, ThemeToggle & DarkBackdrop
│   └── ui/                        # Reusable Button, Card, Input, Select, Badge, Avatar
├── lib/                           # Supabase clients, auth guards, queries & validators
└── types/                         # TypeScript database interfaces
supabase/
└── migrations/                    # Ordered PostgreSQL & Storage migrations
```

---

<div align="center">

Built by **Abdul Sami Uthwal** for **NEXLEVR** · Quest 1 (AI-Native Full Stack — Advanced Track)

</div>
