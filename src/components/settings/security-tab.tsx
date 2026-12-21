'use client';

import { useState } from 'react';
import { Eye, EyeOff, KeyRound, LogOut, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Alert } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import type { Profile } from '@/types/database';

export function SecurityTab({ profile }: { profile: Profile }) {
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [sendingReset, setSendingReset] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleUpdatePassword(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (newPassword.length < 6) {
      setError('New password must be at least 6 characters.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    setUpdating(true);
    try {
      const supabase = createClient();
      const { error: updateError } = await supabase.auth.updateUser({
        password: newPassword,
      });

      if (updateError) {
        setError(updateError.message);
        return;
      }

      setNewPassword('');
      setConfirmPassword('');
      setSuccess('Password updated successfully!');
    } catch {
      setError('Failed to update password.');
    } finally {
      setUpdating(false);
    }
  }

  async function handleSendResetEmail() {
    setError('');
    setSuccess('');
    setSendingReset(true);

    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        profile.email,
        { redirectTo: `${window.location.origin}/auth/callback?next=/settings` }
      );

      if (resetError) {
        setError(resetError.message);
        return;
      }

      setSuccess(`Password reset link sent to ${profile.email}.`);
    } catch {
      setError('Could not send reset email.');
    } finally {
      setSendingReset(false);
    }
  }

  return (
    <Card className="animate-form-swap">
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Account Security
        </p>
        <CardTitle className="mt-1">Password &amp; Access</CardTitle>
        <CardDescription>
          Change your password, send a reset email, or manage your session.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {error ? <Alert variant="error">{error}</Alert> : null}
        {success ? <Alert variant="success">{success}</Alert> : null}

        <form onSubmit={handleUpdatePassword} className="space-y-4">
          <div className="relative">
            <Input
              id="new-password"
              type={showPassword ? 'text' : 'password'}
              label="New Password"
              autoComplete="new-password"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              required
              className="pr-11"
            />
            <button
              type="button"
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute right-3 top-[34px] rounded-full p-1 text-[var(--ink-soft)] hover:bg-[var(--surface-tint)] hover:text-[var(--ink)]"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" />
              ) : (
                <Eye className="h-4 w-4" />
              )}
            </button>
          </div>

          <Input
            id="confirm-new-password"
            type={showPassword ? 'text' : 'password'}
            label="Confirm New Password"
            autoComplete="new-password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Re-enter new password"
            required
          />

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <Button type="submit" variant="secondary" isLoading={updating}>
              <KeyRound className="h-4 w-4" />
              <span>Update Password</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              isLoading={sendingReset}
              onClick={handleSendResetEmail}
            >
              <Mail className="h-4 w-4" />
              <span>Send Reset Email</span>
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/70 p-4">
          <div>
            <p className="text-sm font-bold text-[var(--ink)]">Active Session</p>
            <p className="text-xs text-[var(--ink-muted)]">
              Signed in as {profile.email}
            </p>
          </div>
          <form action="/auth/signout" method="post">
            <Button type="submit" variant="outline" size="sm">
              <LogOut className="h-4 w-4" />
              <span>Sign Out</span>
            </Button>
          </form>
        </div>
      </CardContent>
    </Card>
  );
}
