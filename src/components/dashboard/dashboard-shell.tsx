import type { Profile } from '@/types/database';
import { Navbar } from './navbar';
import { NexlevrFooter } from './footer';

export function DashboardShell({
  profile,
  children,
}: {
  profile: Profile;
  children: React.ReactNode;
}) {
  return (
    <div className="relative z-10 flex min-h-screen flex-col">
      <Navbar profile={profile} />
      <main className="mx-auto w-full max-w-[1320px] flex-1 px-5 pb-12 pt-28 sm:px-8 sm:pt-32">
        {children}
      </main>
      <NexlevrFooter />
    </div>
  );
}
