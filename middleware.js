import { NextResponse } from 'next/server';

// Middleware untuk protect routes
export function middleware(request) {
  const { pathname } = request.nextUrl;
  
  // Ambil token dari cookie
  const token = request.cookies.get('auth_token')?.value;
  
  // Public routes (tidak perlu login)
  const publicRoutes = ['/login', '/register'];
  const isPublicRoute = publicRoutes.some(route => pathname.startsWith(route));
  
  // Kalau belum login dan bukan public route
  if (!token && !isPublicRoute) {
    // Redirect ke login
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('from', pathname); // Save redirect URL
    return NextResponse.redirect(loginUrl);
  }
  
  // Kalau sudah login dan akses login/register
  if (token && isPublicRoute) {
    // Redirect ke dashboard
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }
  
  return NextResponse.next();
}

// Config: routes yang akan di-protect
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - api routes (handled separately)
     * - _next/static (static files)
     * - _next/image (image optimization)
     * - favicon.ico (favicon file)
     * - public files (images, etc)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
