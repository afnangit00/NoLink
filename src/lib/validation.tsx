const BLOCKED_USERNAMES = new Set([
  'www',
  'app',
  'api',
  'admin',
  'dashboard',
  'login',
  'signup',
  'auth',
  'help',
  'support',
  'linkfile',
]);

export function normalizeUsername(raw: string): string {
  return raw.toLowerCase().trim();
}

export function validateUsername(raw: string): string | null {
  const username = normalizeUsername(raw);

  if (username.length < 3 || username.length > 30) {
    return 'Username must be between 3 and 30 characters.';
  }

  if (!/^[a-z0-9-]+$/.test(username)) {
    return 'Only lowercase letters, numbers, and hyphens are allowed.';
  }

  if (BLOCKED_USERNAMES.has(username)) {
    return 'This username is reserved. Please choose another one.';
  }

  return null;
}

export function normalizeUrl(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}