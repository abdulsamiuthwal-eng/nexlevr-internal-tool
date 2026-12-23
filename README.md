# Nexlevr Internal Tool

An internal intern-tracking portal built for **NEXLEVR (AI-Native Full Stack Internship — Advanced Track, Quest 1)**.

- **Live Deployment:** https://nexlevr-internal-tool-phi.vercel.app
- **GitHub Repository:** https://github.com/abdulsamiuthwal-eng/nexlevr-internal-tool
 
## Features 
- **Authentication:** Sign-in for Interns and Reviewers.
- **Intern Dashboard:** View assigned quests, submit project links & notes, and track approval status and XP progress.
- **Reviewer Dashboard:** View all interns, inspect submitted work, leave review feedback, and approve or request revisions.
- **Multi-Track Support:** Supports all **44 official Nexlevr internship tracks** across 6 categories and 3 levels (`Beginner`, `Intermediate`, `Advanced`), selectable during Sign-Up and switchable anytime via `PATCH /api/profile/track`.
- **Database & Deployment:** Backed by Supabase (PostgreSQL + Auth) and deployed on Vercel.
- **Design System:** Nexlevr-inspired Light (`#f6f3ee` + `#d7372a`) & Dark (`#090607` + blood-red `#e11d2e` / coral `#ff7a45`, top-left bulb spotlight, faint grid, and animated silk waveforms) themes with `Space Grotesk`, floating frosted-glass pill navbar, espresso Rank/XP card, timeline quest rail, and dot-grid glowing footer.

## Local Setup
1. Install dependencies: 
   ```bash
   npm install 
   ``` 
2. Create a free project on [Supabase](https://supabase.com) and run the SQL in `supabase/migrations/001_init.sql` inside the Supabase SQL Editor.
3. Copy `.env.example` to `.env.local` and add your `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
4. Start the development server:
   ```bash
   npm run dev
   ```

## API & Auth Endpoints
- `GET /api/health` — Database connectivity check
- `GET /api/tasks` — Authenticated list of Advanced Track quests
- `GET / POST /api/submissions` — Fetch or create/resubmit quest submissions
- `GET / PATCH /api/submissions/[id]` — View or edit an unapproved submission
- `PATCH /api/submissions/[id]/review` — Reviewer-only endpoint to approve or request revisions with feedback
- `GET / PATCH /api/profile` — Read or update user profile, avatar URL, bio, social/portfolio links, and notification preferences
- `PATCH /api/profile/track` — Update selected internship track & level
- `GET /auth/callback` — Supabase auth code exchange
- `POST /auth/signout` — Sign out and redirect to `/login`

## Pages
- `/login` — Production Supabase Auth (Sign-In, Create Account with searchable 44-track selector & Forgot Password)
- `/intern` — Live Supabase-backed Intern workspace with Rank/XP card, quest unlock timeline, certificate reward, submission history & resources
- `/reviewer` — Live Supabase-backed Reviewer console with KPI cards, interactive Review Queue (Approve / Request Revision), and searchable active interns roster with track filters
- `/settings` — Full account settings portal (Profile photo/links, Track & Role, Password & Security, Appearance, Notifications & Privacy) for both Interns and Reviewers

## Folder Structure
```text
src/
├── app/
│   ├── (auth)/login/          # Sign-in page
│   ├── (dashboard)/intern/    # Intern dashboard & task submissions
│   ├── (dashboard)/reviewer/  # Reviewer panel & intern progress tracking
│   └── api/submissions/       # Submission & review API endpoints
├── components/
│   ├── ui/                    # Reusable UI components
│   └── dashboard/             # Dashboard cards, progress bars, tables
├── lib/
│   └── supabase/              # Supabase client & server helpers
└── types/                     # TypeScript interfaces
supabase/
└── migrations/                # Database SQL schema
```
