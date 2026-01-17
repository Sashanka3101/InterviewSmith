import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    // Check for session cookie
    const session = request.cookies.get('auth_session');

    // Public Paths that don't need auth
    const publicPaths = ['/login', '/_next', '/favicon.ico', '/public'];
    const isPublicPath = publicPaths.some(path => request.nextUrl.pathname.startsWith(path));

    // If NO session and trying to access PROTECTED route -> Redirect to Login
    if (!session && !isPublicPath) {
        const loginUrl = new URL('/login', request.url);
        return NextResponse.redirect(loginUrl);
    }

    // If HAS session and trying to access LOGIN -> Redirect to Dashboard
    if (session && request.nextUrl.pathname === '/login') {
        const dashboardUrl = new URL('/', request.url);
        return NextResponse.redirect(dashboardUrl);
    }

    return NextResponse.next();
}

// Apply to all routes except api, static assets
export const config = {
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
};
