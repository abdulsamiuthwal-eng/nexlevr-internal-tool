'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Camera, Globe, Link2, Save, Trash2 } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import { Alert } from '@/components/ui/alert';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CharacterCount } from '@/components/ui/character-count';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import type { Profile } from '@/types/database';

const MAX_AVATAR_BYTES = 2 * 1024 * 1024;
const MAX_BIO_LENGTH = 300;

export function ProfileTab({ profile }: { profile: Profile }) {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [fullName, setFullName] = useState(profile.full_name ?? '');
  const [bio, setBio] = useState(profile.bio ?? '');
  const [avatarUrl, setAvatarUrl] = useState(profile.avatar_url ?? '');
  const [githubUrl, setGithubUrl] = useState(profile.github_url ?? '');
  const [linkedinUrl, setLinkedinUrl] = useState(profile.linkedin_url ?? '');
  const [portfolioUrl, setPortfolioUrl] = useState(profile.portfolio_url ?? '');
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  async function handleAvatarUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError('');
    setSuccess('');

    if (!file.type.startsWith('image/')) {
      setError('Please select a PNG, JPG, or WebP image file.');
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      setError('Profile photo must be smaller than 2 MB.');
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
      const path = `${profile.id}/avatar-${Date.now()}.${ext}`;

      const { error: uploadError } = await supabase.storage
        .from('avatars')
        .upload(path, file, { upsert: true });

      if (uploadError) {
        setError(uploadError.message);
        return;
      }

      const { data } = supabase.storage.from('avatars').getPublicUrl(path);
      setAvatarUrl(data.publicUrl);
      setSuccess('Photo uploaded! Click Save Profile to apply changes.');
    } catch {
      setError('Failed to upload profile photo.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  }

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');

    try {
      const response = await fetch('/api/profile', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: fullName,
          bio,
          avatar_url: avatarUrl,
          github_url: githubUrl,
          linkedin_url: linkedinUrl,
          portfolio_url: portfolioUrl,
        }),
      });

      const result = (await response.json()) as {
        ok: boolean;
        error?: string;
      };

      if (!response.ok || !result.ok) {
        setError(result.error ?? 'Could not save profile.');
        return;
      }

      setSuccess('Profile saved successfully!');
      router.refresh();
    } catch {
      setError('Network error while saving profile.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--accent)]">
          Public Identity
        </p>
        <CardTitle className="mt-1">Profile &amp; Links</CardTitle>
        <CardDescription>
          Update your profile photo, display name, bio, and portfolio links.
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSave} className="settings-stagger space-y-6">
          {error ? <Alert variant="error">{error}</Alert> : null}
          {success ? <Alert variant="success">{success}</Alert> : null}

          {/* Avatar upload */}
          <div className="flex flex-wrap items-center gap-5 rounded-2xl border border-[var(--border-subtle)] bg-[var(--paper)]/70 p-4">
            <Avatar
              name={fullName || profile.full_name}
              role={profile.role}
              avatarUrl={avatarUrl}
              className="h-20 w-20 text-lg"
            />
            <div className="space-y-2">
              <p className="text-sm font-bold text-[var(--ink)]">
                Profile Picture
              </p>
              <p className="text-xs text-[var(--ink-muted)]">
                PNG, JPG, or WebP · Max 2 MB
              </p>
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  onChange={handleAvatarUpload}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  isLoading={uploading}
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>{avatarUrl ? 'Change Photo' : 'Upload Photo'}</span>
                </Button>
                {avatarUrl ? (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setAvatarUrl('')}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-rose-500" />
                    <span>Remove</span>
                  </Button>
                ) : null}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Input
              id="settings-fullname"
              label="Full Name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Abdul Sami Uthwal"
              required
            />
            <Input
              id="settings-email"
              label="Email Address"
              value={profile.email}
              disabled
              className="cursor-not-allowed opacity-65"
            />
          </div>

          <div className="space-y-1">
            <Textarea
              id="settings-bio"
              label="Short Bio / Headline"
              value={bio}
              maxLength={MAX_BIO_LENGTH}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Full-stack builder focused on AI-native apps and clean engineering..."
            />
            <CharacterCount current={bio.length} max={MAX_BIO_LENGTH} />
          </div>

          <div className="space-y-4 border-t border-[var(--border-subtle)] pt-5">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[var(--ink-soft)]">
              <Link2 className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Social &amp; Portfolio Links</span>
            </p>

            <Input
              id="settings-github"
              type="url"
              label="GitHub URL"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/username"
            />

            <Input
              id="settings-linkedin"
              type="url"
              label="LinkedIn URL"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/username"
            />

            <div className="relative">
              <Input
                id="settings-portfolio"
                type="url"
                label="Portfolio / Website URL"
                value={portfolioUrl}
                onChange={(e) => setPortfolioUrl(e.target.value)}
                placeholder="https://yourportfolio.dev"
                className="pr-10"
              />
              <Globe className="pointer-events-none absolute right-3.5 top-[36px] h-4 w-4 text-[var(--ink-soft)]" />
            </div>
          </div>

          <div className="flex justify-end pt-2">
            <Button
              type="submit"
              variant="secondary"
              size="lg"
              disabled={uploading}
              isLoading={saving}
            >
              <Save className="h-4 w-4" />
              <span>Save Profile</span>
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
