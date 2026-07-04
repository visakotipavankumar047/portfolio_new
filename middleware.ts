import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  if (request.nextUrl.pathname.startsWith('/admin')) {
    try {
      const headers = new Headers(request.headers);
      
      const response = await fetch(new URL('/api/auth/get-session', request.url), {
        headers: headers
      });
      
      if (!response.ok) {
        console.error("Session fetch failed:", response.status, await response.text());
        return NextResponse.redirect(new URL('/login', request.url))
      }
      
      const session = await response.json();
      if (!session || !session.session) {
        return NextResponse.redirect(new URL('/login', request.url))
      }
    } catch (error) {
      console.error("Middleware session error:", error);
      return NextResponse.redirect(new URL('/login', request.url))
    }
  }

  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * Feel free to modify this pattern to include more paths.
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
}
