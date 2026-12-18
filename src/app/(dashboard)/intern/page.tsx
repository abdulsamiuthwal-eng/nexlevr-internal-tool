import { Suspense } from 'react';
import { requireRole } from '@/lib/auth/guards';
import { SignOutButton } from '@/components/auth/sign-out-button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

async function InternWorkspaceContent() {
  const profile = await requireRole('intern');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">
            Intern Workspace
          </h1>
          <p className="text-sm text-zinc-500">
            Signed in as {profile.full_name} ({profile.email})
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="border-zinc-200 bg-zinc-100 text-zinc-800 capitalize">
            {profile.role}
          </Badge>
          <SignOutButton />
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Authentication Connected</CardTitle>
          <CardDescription>Track: {profile.track}</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-600">
            Your session is verified with Supabase Auth. Full quest progress and
            task submission controls will be added in the next milestone.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function InternPage() {
  return (
    <main className="min-h-screen bg-zinc-50 p-6 sm:p-10">
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl text-sm text-zinc-500">
            Loading intern workspace...
          </div>
        }
      >
        <InternWorkspaceContent />
      </Suspense>
    </main>
  );
}
