'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { UserCheck, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DEMO_ACCOUNTS } from '@/lib/auth/demo';
import type { UserRole } from '@/types/database';

export function DemoLoginButtons({
  onError,
}: {
  onError: (message: string) => void;
}) {
  const router = useRouter();
  const [loadingRole, setLoadingRole] = useState<UserRole | null>(null);

  async function handleDemoLogin(role: UserRole) {
    setLoadingRole(role);
    onError('');

    try {
      const response = await fetch('/api/auth/demo', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });

      const result = (await response.json()) as {
        ok: boolean;
        data?: { redirectTo: string };
        error?: string;
      };

      if (!response.ok || !result.ok || !result.data) {
        onError(result.error ?? 'Demo login failed.');
        setLoadingRole(null);
        return;
      }

      router.push(result.data.redirectTo);
      router.refresh();
    } catch {
      onError('Network error during demo sign-in.');
      setLoadingRole(null);
    }
  }

  return (
    <div className="space-y-2.5">
      <p className="text-center text-xs font-medium uppercase tracking-wider text-zinc-400">
        Instant 1-Click Demo Access
      </p>
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {DEMO_ACCOUNTS.map((account) => (
          <Button
            key={account.role}
            type="button"
            variant="outline"
            isLoading={loadingRole === account.role}
            disabled={loadingRole !== null}
            onClick={() => handleDemoLogin(account.role)}
            className="w-full"
          >
            {account.role === 'intern' ? (
              <UserCheck className="h-4 w-4 text-zinc-600" />
            ) : (
              <Shield className="h-4 w-4 text-red-600" />
            )}
            <span>{account.label}</span>
          </Button>
        ))}
      </div>
    </div>
  );
}
