import type { UserRole } from '@/types/database';

export interface DemoAccount {
  role: UserRole;
  label: string;
  email: string;
  password: string;
}

export const DEMO_ACCOUNTS: DemoAccount[] = [
  {
    role: 'intern',
    label: 'Demo Intern',
    email: 'intern.demo@nexlevr.local',
    password: 'NexlevrDemo2026!',
  },
  {
    role: 'reviewer',
    label: 'Demo Reviewer',
    email: 'reviewer.demo@nexlevr.local',
    password: 'NexlevrDemo2026!',
  },
];
