import { NextResponse } from 'next/server';
import { getToken } from 'next-auth/jwt';

export async function middleware(request) {
  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET });
  const { pathname } = request.nextUrl;

  // Public paths that don't require authentication
  const publicPaths = ['/', '/auth/signin', '/auth/signup', '/auth/error'];
  const isPublicPath = publicPaths.some(path => pathname.startsWith(path));

  // API routes and static files
  if (
    pathname.startsWith('/api') ||
    pathname.startsWith('/_next') ||
    pathname.startsWith('/favicon.ico')
  ) {
    return NextResponse.next();
  }

  // Redirect to signin if not authenticated and trying to access protected route
  if (!token && !isPublicPath) {
    const signInUrl = new URL('/auth/signin', request.url);
    signInUrl.searchParams.set('callbackUrl', pathname);
    return NextResponse.redirect(signInUrl);
  }

  // Role-based access control
  if (token) {
    // Admin routes
    if (pathname.startsWith('/admin') && token.role !== 'admin') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // Advocate routes
    if (pathname.startsWith('/advocate') && token.role !== 'advocate') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // Client routes
    if (pathname.startsWith('/client') && token.role !== 'client') {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }

    // Redirect from signin if already authenticated
    if (pathname.startsWith('/auth/signin')) {
      const roleBasedRedirect = {
        admin: '/admin/dashboard',
        advocate: '/advocate/dashboard',
        client: '/client/dashboard',
      };
      return NextResponse.redirect(
        new URL(roleBasedRedirect[token.role] || '/', request.url)
      );
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};
