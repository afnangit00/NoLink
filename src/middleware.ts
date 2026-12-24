import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { extractSubdomain } from '@/lib/subdomain';

export async function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // /auth റൂട്ടുകൾക്കായി middleware ഇടപെടരുത് (OAuth state cookie സംരക്ഷിക്കാൻ)
  if (pathname.startsWith('/auth')) {
    return NextResponse.next();
  }

  let response = NextResponse.next({
    request,
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value }) =>
            request.cookies.set(name, value)
          );
          response = NextResponse.next({
            request,
          });
          cookiesToSet.forEach(({ name, value, options }) =>
            response.cookies.set(name, value, options)
          );
        },
      },
    }
  );

  await supabase.auth.getUser();

  const url = request.nextUrl.clone();
  const host = request.headers.get('host');
  const subdomain = extractSubdomain(host);

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.includes('.')
  ) {
    return response;
  }

  if (subdomain) {
    url.pathname = `/sites/${subdomain}${pathname === '/' ? '' : pathname}`;
    const rewriteResponse = NextResponse.rewrite(url);

    response.cookies.getAll().forEach((cookie) => {
      rewriteResponse.cookies.set(cookie.name, cookie.value);
    });

    return rewriteResponse;
  }

  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};