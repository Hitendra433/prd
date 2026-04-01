import { createMiddlewareClient } from '@supabase/ssr';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';

export async function middleware(request: NextRequest) {
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return request.cookies.get(name)?.value;
        },
        set(name: string, value: string, options: any) {
          request.cookies.set({ name, value, ...options });
          return;
        },
        remove(name: string, options: any) {
          request.cookies.delete({ name, ...options });
        },
      },
    }
  );

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const adminPaths = ['/admin'];
  const dashboardPaths = ['/dashboard'];

  if (adminPaths.some(path => request.nextUrl.pathname.startsWith(path)) && (!session || session.user.role !== 'admin')) {
    return NextResponse.redirect(new URL('/unauthorized', request.url));
  }

  if (dashboardPaths.some(path => request.nextUrl.pathname.startsWith(path)) && !session) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next({
    request,
    headers: request.headers,
  });
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
};
