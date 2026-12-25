// import type { ProfileLink } from '@/types/database';

// function extractUsername(rawUrl: string, domains: string[]): string | null {
//   try {
//     const withProtocol = rawUrl.trim().startsWith('http')
//       ? rawUrl.trim()
//       : `https://${rawUrl.trim()}`;
//     const url = new URL(withProtocol);
//     const host = url.hostname.replace(/^www\./, '').toLowerCase();
//     if (!domains.some((d) => host.includes(d))) return null;

//     const parts = url.pathname.split('/').filter(Boolean);
//     if (!parts.length) return null;

//     const blocked = new Set(['p', 'reel', 'reels', 'stories', 'share', 'sharer.php', 'profile.php']);
//     const candidate = parts[0].replace(/^@/, '');
//     if (blocked.has(candidate.toLowerCase())) return null;

//     return candidate;
//   } catch {
//     return null;
//   }
// }

// export function pickAutoAvatarFromLinks(links: ProfileLink[]): string | null {
//   const active = links.filter((l) => l.is_active);

//   // 1. Instagram (via your /api/avatar proxy)
//   for (const l of active) {
//     const handle = extractUsername(l.url, ['instagram.com']);
//     if (handle) {
//       return `/api/avatar?platform=instagram&handle=${encodeURIComponent(handle)}`;
//     }
//   }

//   // 2. Facebook (via your /api/avatar proxy)
//   for (const l of active) {
//     const handle = extractUsername(l.url, ['facebook.com', 'fb.com']);
//     if (handle) {
//       return `/api/avatar?platform=facebook&handle=${encodeURIComponent(handle)}`;
//     }
//   }

//   // 3. GitHub fallback (super reliable)
//   for (const l of active) {
//     const handle = extractUsername(l.url, ['github.com']);
//     if (handle) {
//       return `https://github.com/${encodeURIComponent(handle)}.png?size=200`;
//     }
//   }

//   return null;
// }


import { NextRequest, NextResponse } from 'next/server';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const url = searchParams.get('url');

  if (!url) {
    return NextResponse.json({ error: 'Missing url parameter' }, { status: 400 });
  }

  try {
    const response = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0',
      },
    });

    if (!response.ok) {
      return NextResponse.json({ error: 'Failed to fetch avatar' }, { status: 404 });
    }

    const contentType = response.headers.get('content-type') || 'image/jpeg';
    const buffer = await response.arrayBuffer();

    return new NextResponse(buffer, {
      status: 200,
      headers: {
        'Content-Type': contentType,
        'Cache-Control': 'public, max-age=86400, s-maxage=86400',
      },
    });
  } catch {
    return NextResponse.json({ error: 'Error loading avatar' }, { status: 500 });
  }
}
