const RESERVED_SUBDOMAINS = new Set([
  'www',
  'app',
  'api',
  'admin',
  'mail',
  'help',
  'support',
  'dashboard',
  'login',
]);

export function extractSubdomain(hostHeader: string | null): string | null {
  if (!hostHeader) return null;

  // Strip port if present (e.g. "afnan.localhost:3000" -> "afnan.localhost")
  const host = hostHeader.split(':')[0].toLowerCase().trim();
  const rootDomain = (process.env.NEXT_PUBLIC_ROOT_DOMAIN || 'linkfile.com').toLowerCase();

  // Local development support: e.g. "afnan.localhost"
  if (host === 'localhost' || host === '127.0.0.1') {
    return null;
  }

  if (host.endsWith('.localhost')) {
    const sub = host.replace(/\.localhost$/, '');
    if (!sub || sub.includes('.') || RESERVED_SUBDOMAINS.has(sub)) {
      return null;
    }
    return sub;
  }

  // Production / custom root domain support: e.g. "afnan.linkfile.com"
  if (host === rootDomain || host === `www.${rootDomain}`) {
    return null;
  }

  if (host.endsWith(`.${rootDomain}`)) {
    const sub = host.slice(0, -(rootDomain.length + 1));
    if (!sub || sub.includes('.') || RESERVED_SUBDOMAINS.has(sub)) {
      return null;
    }
    return sub;

    // if the host dosen't match the root domain we can return null, so ippo verude clear aila and next time njna clear aki tharma . please help me and we are waiting for your reply . so i want next fast and efficensy next level codeing and typing skilll mntitery .  so that is very somthig . clear that is very code editor so ve can makin to mahh more them .
  }

  return null;
}