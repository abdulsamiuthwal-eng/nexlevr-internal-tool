import type { Profile } from '@/types/database';
import { Navbar } from './navbar';

export function DashboardShell({
  profile,
  children,
}: {
  profile: Profile;
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col bg-zinc-50">
      <Navbar profile={profile} />
      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6">
        {children}
      </main>
      <footer className="border-t border-zinc-200 bg-white py-4 text-center text-xs text-zinc-400">
        NEXLEVR Internal Tool · AI-Native Full Stack Track
      </footer>
    </div>
  );
}
