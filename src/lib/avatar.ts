import type { ProfileLink } from '@/types/database';

const BLOCKED_PATHS = new Set([
  'p',
  'reel',
  'reels',
  'stories',
  'share',
  'sharer.php',
  'profile.php',
  'explore',
]);

function extractHandle(rawUrl: string, domains: string[]): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;

  try {
    const withProtocol = trimmed.startsWith('http') ? trimmed : `https://${trimmed}`;
    const parsed = new URL(withProtocol);
    const host = parsed.hostname.replace(/^www\./, '').toLowerCase();

    if (!domains.some((domain) => host === domain || host.endsWith(`.${domain}`))) {
      return null;
    }

    const segments = parsed.pathname.split('/').filter(Boolean);
    if (segments.length === 0) return null;

    const candidate = segments[0].replace(/^@/, '');
    if (!candidate || BLOCKED_PATHS.has(candidate.toLowerCase())) {
      return null;
    }

    return candidate;
  } catch {
    return null;
  }
}

function extractUsername(rawUrl: string, domains: string[]): string | null {
  try {
    const withProtocol = rawUrl.trim().startsWith('http')
      ? rawUrl.trim()
      : `https://${rawUrl.trim()}`;
    const url = new URL(withProtocol);
    const host = url.hostname.replace(/^www\./, '').toLowerCase();
    if (!domains.some((d) => host.includes(d))) return null;

    const parts = url.pathname.split('/').filter(Boolean);
    if (!parts.length) return null;

    const blocked = new Set(['p', 'reel', 'reels', 'stories', 'share', 'sharer.php', 'profile.php']);
    const candidate = parts[0].replace(/^@/, '');
    if (blocked.has(candidate.toLowerCase())) return null;

    return candidate;
  } catch {
    return null;
  }
}

/**
 * Auto-avatar priority from active links:
 * 1. Instagram (/api/avatar proxy)
 * 2. Facebook (/api/avatar proxy)
 * 3. GitHub (public avatar PNG)
 * WhatsApp has no public DP API, so it falls back to initials in ProfileView.
 */
export function pickAutoAvatarFromLinks(links: ProfileLink[]): string | null {
  const activeLinks = links.filter((link) => link.is_active);

  for (const link of activeLinks) {
    const igHandle = extractHandle(link.url, ['instagram.com']);
    if (igHandle) {
      return `/api/avatar?platform=instagram&handle=${encodeURIComponent(igHandle)}`;
    }
  }

  for (const link of activeLinks) {
    const fbHandle = extractHandle(link.url, ['facebook.com', 'fb.com']);
    if (fbHandle) {
      return `/api/avatar?platform=facebook&handle=${encodeURIComponent(fbHandle)}`;
    }
  }

  for (const link of activeLinks) {
    const ghHandle = extractHandle(link.url, ['github.com']);
    if (ghHandle) {
      return `https://github.com/${encodeURIComponent(ghHandle)}.png?size=200`;
    }
  }

  return null;
}
