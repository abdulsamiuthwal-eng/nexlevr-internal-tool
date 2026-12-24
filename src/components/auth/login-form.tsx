'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Eye, EyeOff, KeyRound } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { validateAuthCredentials } from '@/lib/validators/auth';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { TrackSelector } from './track-selector';
import {
  DEFAULT_TRACK_LEVEL,
  DEFAULT_TRACK_NAME,
  formatTrackLabel,
  type TrackLevel,
} from '@/lib/tracks';
import { cn } from '@/lib/utils/cn';
import type { UserRole } from '@/types/database';

type AuthMode = 'signin' | 'signup' | 'forgot';

export function LoginForm({ initialError }: { initialError?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [role, setRole] = useState<UserRole>('intern');
  const [trackName, setTrackName] = useState(DEFAULT_TRACK_NAME);
  const [trackLevel, setTrackLevel] = useState<TrackLevel>(DEFAULT_TRACK_LEVEL);
  const [error, setError] = useState(initialError ?? '');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  function switchMode(next: AuthMode) {
    setMode(next);
    setError('');
    setSuccess('');
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const supabase = createClient();

    if (mode === 'forgot') {
      const trimmedEmail = email.trim();
      if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
        setError('Please enter a valid email address.');
        return;
      }
      setIsSubmitting(true);
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        trimmedEmail,
        { redirectTo: `${window.location.origin}/auth/callback?next=/login` }
      );
      setIsSubmitting(false);
      if (resetError) {
        setError(resetError.message);
        return;
      }
      setSuccess(
        'Password reset link sent! Check your inbox to set a new password.'
      );
      return;
    }

    const validationError = validateAuthCredentials(email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    if (mode === 'signup' && password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setIsSubmitting(true);

    try {
      const checkRes = await fetch('/api/auth/check-kicked', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim() }),
      });
      const checkJson = (await checkRes.json()) as {
        ok?: boolean;
        data?: { kicked?: boolean };
      };
      if (checkJson.ok && checkJson.data?.kicked) {
        setError(
          'This email has been removed from the workspace by a reviewer.'
        );
        setIsSubmitting(false);
        return;
      }
    } catch {
      // Fail open if pre-check network call fails; server guard still enforces
    }

    if (mode === 'signin') {
      const { data, error: signInError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (signInError || !data.user) {
        setError(signInError?.message ?? 'Invalid email or password.');
        setIsSubmitting(false);
        return;
      }

      const { data: profile } = await supabase
        .from('profiles')
        .select('role')
        .eq('id', data.user.id)
        .single<{ role: UserRole }>();

      const target = profile?.role === 'reviewer' ? '/reviewer' : '/intern';
      router.push(target);
      router.refresh();
      return;
    }

    const { data, error: signUpError } = await supabase.auth.signUp({
      email: email.trim(),
      password,
      options: {
        emailRedirectTo: `${window.location.origin}/auth/callback`,
        data: {
          full_name: fullName.trim() || email.split('@')[0],
          role,
          track:
            role === 'intern'
              ? formatTrackLabel(trackName, trackLevel)
              : 'Reviewer (All Tracks)',
        },
      },
    });

    if (signUpError) {
      setError(signUpError.message);
      setIsSubmitting(false);
      return;
    }

    if (data.session) {
      router.push(role === 'reviewer' ? '/reviewer' : '/intern');
      router.refresh();
      return;
    }

    setSuccess(
      'Account created! Please check your email to confirm, then sign in.'
    );
    setPassword('');
    setConfirmPassword('');
    setMode('signin');
    setIsSubmitting(false);
  }

  const isSignUp = mode === 'signup';
  const isForgot = mode === 'forgot';
  const activeRoleIndex = role === 'intern' ? 0 : 1;

  return (
    <div className="space-y-5">
      {/* Animated sliding segmented tab switcher */}
      {isForgot ? (
        <div className="animate-form-swap flex items-center justify-between border-b border-[var(--border-subtle)] pb-3">
          <div className="inline-flex items-center gap-2 text-sm font-bold text-[var(--ink)]">
            <KeyRound className="h-4 w-4 text-[var(--accent)]" />
            <span>Reset your password</span>
          </div>
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className="inline-flex items-center gap-1 text-xs font-bold text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back</span>
          </button>
        </div>
      ) : (
        <div className="relative grid grid-cols-2 rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] p-1">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(50%-4px)] rounded-full bg-[var(--cta-bg)] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
            style={{
              transform: `translateX(${isSignUp ? '100%' : '0%'})`,
            }}
          />
          <button
            type="button"
            onClick={() => switchMode('signin')}
            className={cn(
              'relative z-10 rounded-full py-2 text-sm font-bold transition-colors duration-200',
              !isSignUp
                ? 'text-[var(--cta-text)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode('signup')}
            className={cn(
              'relative z-10 rounded-full py-2 text-sm font-bold transition-colors duration-200',
              isSignUp
                ? 'text-[var(--cta-text)]'
                : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
            )}
          >
            Create Account
          </button>
        </div>
      )}

      {error ? <Alert variant="error">{error}</Alert> : null}
      {success ? <Alert variant="success">{success}</Alert> : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Smoothly expanding Sign-Up fields (zero jerk) */}
        <div className="collapsible-grid" data-open={isSignUp ? 'true' : 'false'}>
          <div className="collapsible-inner">
            <div className="space-y-4 pb-1">
              <Input
                id="fullName"
                label="Full Name"
                autoComplete="name"
                placeholder="Abdul Sami Uthwal"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required={isSignUp}
                tabIndex={isSignUp ? 0 : -1}
              />

              <div
                className="space-y-1.5"
                role="group"
                aria-labelledby="role-group-label"
              >
                <p
                  id="role-group-label"
                  className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
                >
                  Role
                </p>
                <div className="relative grid grid-cols-2 rounded-full border border-[var(--border-subtle)] bg-[var(--paper)] p-1">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute bottom-1 top-1 left-1 w-[calc(50%-4px)] rounded-full bg-[var(--cta-bg)] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transform: `translateX(${activeRoleIndex * 100}%)`,
                    }}
                  />
                  {(['intern', 'reviewer'] as UserRole[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      tabIndex={isSignUp ? 0 : -1}
                      onClick={() => setRole(option)}
                      className={cn(
                        'relative z-10 rounded-full px-3 py-1.5 text-sm font-bold capitalize transition-colors duration-200',
                        role === option
                          ? 'text-[var(--cta-text)]'
                          : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                      )}
                    >
                      {option}
                    </button>
                  ))}
                </div>
              </div>

              <div
                className="collapsible-grid"
                data-open={isSignUp && role === 'intern' ? 'true' : 'false'}
              >
                <div className="collapsible-inner pt-0.5">
                  <TrackSelector
                    idPrefix="signup"
                    trackName={trackName}
                    trackLevel={trackLevel}
                    onTrackNameChange={setTrackName}
                    onTrackLevelChange={setTrackLevel}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <Input
          id="email"
          type="email"
          label="Email"
          autoComplete="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        {/* Smoothly hiding password fields for Forgot Password mode */}
        <div
          className="collapsible-grid"
          data-open={!isForgot ? 'true' : 'false'}
        >
          <div className="collapsible-inner space-y-4">
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? 'text' : 'password'}
                label="Password"
                autoComplete={
                  mode === 'signin' ? 'current-password' : 'new-password'
                }
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required={!isForgot}
                className="pr-11"
              />
              <button
                type="button"
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 top-[34px] rounded-full p-1 text-[var(--ink-soft)] transition-colors hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {mode === 'signin' ? (
              <div className="-mt-2 flex justify-end">
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent)]"
                >
                  Forgot password?
                </button>
              </div>
            ) : null}

            <div
              className="collapsible-grid"
              data-open={isSignUp ? 'true' : 'false'}
            >
              <div className="collapsible-inner pt-0.5">
                <Input
                  id="confirmPassword"
                  type={showPassword ? 'text' : 'password'}
                  label="Confirm Password"
                  autoComplete="new-password"
                  placeholder="••••••••"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required={isSignUp}
                  tabIndex={isSignUp ? 0 : -1}
                />
              </div>
            </div>
          </div>
        </div>

        <Button
          type="submit"
          variant="secondary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
        >
          {isForgot
            ? 'Send Reset Link'
            : isSignUp
              ? 'Create Account'
              : 'Sign In to Workspace'}
        </Button>
      </form>
    </div>
  );
}
