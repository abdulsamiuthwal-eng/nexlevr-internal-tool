'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';
import { validateAuthCredentials } from '@/lib/validators/auth';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DemoLoginButtons } from './demo-login-buttons';
import { TrackSelector } from './track-selector';
import {
  DEFAULT_TRACK_LEVEL,
  DEFAULT_TRACK_NAME,
  formatTrackLabel,
  type TrackLevel,
} from '@/lib/tracks';
import type { UserRole } from '@/types/database';

export function LoginForm({ initialError }: { initialError?: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('intern');
  const [trackName, setTrackName] = useState(DEFAULT_TRACK_NAME);
  const [trackLevel, setTrackLevel] = useState<TrackLevel>(DEFAULT_TRACK_LEVEL);
  const [error, setError] = useState(initialError ?? '');
  const [success, setSuccess] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');

    const validationError = validateAuthCredentials(email, password);
    if (validationError) {
      setError(validationError);
      return;
    }

    setIsSubmitting(true);
    const supabase = createClient();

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
    setMode('signin');
    setIsSubmitting(false);
  }

  return (
    <div className="space-y-6">
      <div className="flex rounded-full border border-[var(--border-subtle)] bg-[var(--surface-tint)] p-1">
        <button
          type="button"
          onClick={() => {
            setMode('signin');
            setError('');
          }}
          className={`flex-1 rounded-full py-2 text-sm font-bold transition-all duration-150 ${
            mode === 'signin'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] shadow-sm'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode('signup');
            setError('');
          }}
          className={`flex-1 rounded-full py-2 text-sm font-bold transition-all duration-150 ${
            mode === 'signup'
              ? 'bg-[var(--cta-bg)] text-[var(--cta-text)] shadow-sm'
              : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
          }`}
        >
          Create Account
        </button>
      </div>

      {error ? <Alert variant="error">{error}</Alert> : null}
      {success ? <Alert variant="success">{success}</Alert> : null}

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === 'signup' ? (
          <>
            <Input
              id="fullName"
              label="Full Name"
              placeholder="Abdul Sami Uthwal"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <div className="space-y-1.5" role="group" aria-labelledby="role-group-label">
              <p
                id="role-group-label"
                className="block text-xs font-bold uppercase tracking-[0.14em] text-[var(--ink-muted)]"
              >
                Role
              </p>
              <div className="grid grid-cols-2 gap-2">
                {(['intern', 'reviewer'] as UserRole[]).map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setRole(option)}
                    className={`rounded-full border px-3 py-2 text-sm font-bold capitalize transition-all duration-150 ${
                      role === option
                        ? 'border-[var(--cta-bg)] bg-[var(--cta-bg)] text-[var(--cta-text)]'
                        : 'border-[var(--border-subtle)] bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
            {role === 'intern' ? (
              <TrackSelector
                idPrefix="signup"
                trackName={trackName}
                trackLevel={trackLevel}
                onTrackNameChange={setTrackName}
                onTrackLevelChange={setTrackLevel}
              />
            ) : null}
          </>
        ) : null}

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

        <Input
          id="password"
          type="password"
          label="Password"
          autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <Button
          type="submit"
          variant="secondary"
          size="lg"
          isLoading={isSubmitting}
          className="w-full"
        >
          {mode === 'signin' ? 'Sign In to Workspace' : 'Create Account'}
        </Button>
      </form>

      <div className="relative">
        <div className="absolute inset-0 flex items-center">
          <span className="w-full border-t border-[var(--border-subtle)]" />
        </div>
        <div className="relative flex justify-center text-[11px] font-bold uppercase tracking-[0.18em]">
          <span className="bg-[var(--surface)] px-3 text-[var(--ink-soft)]">
            or
          </span>
        </div>
      </div>

      <DemoLoginButtons onError={setError} />
    </div>
  );
}
