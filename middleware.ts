import { NextResponse, type NextRequest } from 'next/server'

export async function middleware(request: NextRequest) {
  // Protected routes condition
  if (request.nextUrl.pathname.startsWith('/admin')) {
    // Check for better-auth session token
    const sessionCookie = request.cookies.get("better-auth.session_token");
    
    if (!sessionCookie) {
      const url = request.nextUrl.clone()
      url.pathname = '/login'
      return NextResponse.redirect(url)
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
