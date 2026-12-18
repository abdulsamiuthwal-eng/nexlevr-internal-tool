export function validateAuthCredentials(
  email: string,
  password: string
): string | null {
  const trimmedEmail = email.trim();
  if (!trimmedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
    return 'Please enter a valid email address.';
  }

  if (!password || password.length < 6) {
    return 'Password must be at least 6 characters.';
  }

  return null;
}
