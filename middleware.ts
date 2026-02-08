import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { getToken } from 'next-auth/jwt'

// Protected routes that require authentication
const protectedRoutes = ['/client', '/freelancer', '/admin']

// Auth routes
const authRoutes = [
  '/login',
  '/register',
  '/forgot-password',
  '/verify-email',
];

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  
  // Check if route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route)
  )

  // Check if route is auth route
  const isAuthRoute = authRoutes.some((route) =>
    pathname.startsWith(route)
  )


  const token = await getToken({ req: request, secret: process.env.NEXTAUTH_SECRET })

  // Protected routes - redirect to signin if no token
  if (isProtectedRoute && !token) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  if (token && pathname.startsWith('/admin') && token.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (token && pathname.startsWith('/client') && token.role !== 'CLIENT') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  if (token && pathname.startsWith('/freelancer') && token.role !== 'FREELANCER') {
    return NextResponse.redirect(new URL('/', request.url))
  }

  // Auth routes - redirect to home if already authenticated
  if (isAuthRoute && token) {
    return NextResponse.redirect(new URL('/', request.url));
  }

  return NextResponse.next()
}

// Routes to apply middleware
export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico).*)',
  ],
}
