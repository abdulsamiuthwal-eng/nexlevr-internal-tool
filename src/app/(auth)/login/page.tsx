import { Suspense } from 'react';
import { AuthBrandPanel } from '@/components/auth/auth-brand-panel';
import { LoginForm } from '@/components/auth/login-form';
import { LoginIntroSplash } from '@/components/auth/login-intro-splash';
import { ThemeToggle } from '@/components/theme/theme-toggle';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

async function LoginFormSection({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const initialError =
    params.error === 'kicked'
      ? 'This account or email has been removed from the workspace by a reviewer.'
      : params.error === 'auth_callback_failed'
        ? 'Authentication link expired or invalid. Please sign in again.'
        : undefined;

  return <LoginForm initialError={initialError} />;
}

export default function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  return (
    <main className="relative z-10 flex min-h-screen flex-col justify-center px-4 py-6 sm:px-6 lg:px-8">
      <LoginIntroSplash />
      <div className="mx-auto mb-4 flex w-full max-w-5xl justify-end">
        <ThemeToggle />
      </div>

      <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-start gap-6 lg:grid-cols-2">
        <div className="lg:sticky lg:top-8">
          <AuthBrandPanel />
        </div>

        <Card className="animate-fade-up-delay flex flex-col justify-center">
          <CardHeader>
            <CardTitle>Welcome back</CardTitle>
            <CardDescription>
              Sign in with your account or create a new Intern or Reviewer profile.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Suspense
              fallback={
                <div className="h-64 animate-pulse rounded-2xl bg-[var(--surface-tint)]" />
              }
            >
              <LoginFormSection searchParams={searchParams} />
            </Suspense>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
