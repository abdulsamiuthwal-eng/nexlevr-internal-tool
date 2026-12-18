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

async function ReviewerConsoleContent() {
  const profile = await requireRole('reviewer');

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-zinc-900">
            Reviewer Console
          </h1>
          <p className="text-sm text-zinc-500">
            Signed in as {profile.full_name} ({profile.email})
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="border-red-200 bg-red-50 text-red-700 capitalize">
            {profile.role}
          </Badge>
          <SignOutButton />
        </div>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Reviewer Access Verified</CardTitle>
          <CardDescription>Role-guarded reviewer workspace</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-zinc-600">
            Your reviewer session is active. Intern progress tracking and the
            submission review queue will be wired here next.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

export default function ReviewerPage() {
  return (
    <main className="min-h-screen bg-zinc-50 p-6 sm:p-10">
      <Suspense
        fallback={
          <div className="mx-auto max-w-4xl text-sm text-zinc-500">
            Loading reviewer console...
          </div>
        }
      >
        <ReviewerConsoleContent />
      </Suspense>
    </main>
  );
}
