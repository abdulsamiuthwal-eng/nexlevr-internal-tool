# Nexlevr Internal Tool

An internal intern-tracking portal built for **NEXLEVR (AI-Native Full Stack Internship — Advanced Track, Quest 1)**.

## Features
- **Authentication:** Sign-in for Interns and Reviewers.
- **Intern Dashboard:** View assigned quests, submit project links & notes, and track approval status and XP progress.
- **Reviewer Dashboard:** View all interns, inspect submitted work, leave review feedback, and approve or request revisions.
- **Database & Deployment:** Backed by Supabase (PostgreSQL + Auth) and deployed on Vercel.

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
