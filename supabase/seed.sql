-- Idempotent seed script for Nexlevr Internal Tool
-- Ensures Advanced Track quests exist in public.tasks

insert into public.tasks (title, description, xp, order_index)
select
  'Quest 1: Nexlevr Internal Tool',
  'Design and ship a full Nexlevr internal tool (task submissions, reviews, and progress per intern) with sign-in, a database, and deployment.',
  300,
  1
where not exists (
  select 1 from public.tasks where order_index = 1
);

insert into public.tasks (title, description, xp, order_index)
select
  'Quest 2: Speed & Accessibility Audit',
  'Run a full Lighthouse performance and WCAG accessibility audit, fix bottlenecks, and document measurable improvements.',
  300,
  2
where not exists (
  select 1 from public.tasks where order_index = 2
);
