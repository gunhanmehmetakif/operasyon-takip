/**
 * Next.js Middleware — route koruması ve rol bazlı yönlendirme
 */

import NextAuth from 'next-auth'
import { authConfig } from '@/lib/auth.config'

const { auth } = NextAuth(authConfig)

export default auth((req) => {
  const { nextUrl, auth: session } = req
  const isLoggedIn = !!session?.user
  const userRole = (session?.user as unknown as Record<string, unknown>)?.role as string | undefined

  const isOnAdminRoute = nextUrl.pathname.startsWith('/dashboard/admin')
  const isOnWorkerRoute = nextUrl.pathname.startsWith('/dashboard/worker')

  // Admin rotasına worker erişmeye çalışıyorsa
  if (isOnAdminRoute && isLoggedIn && userRole !== 'admin') {
    return Response.redirect(new URL('/dashboard/worker', nextUrl))
  }

  // Worker rotasına admin erişmeye çalışıyorsa
  if (isOnWorkerRoute && isLoggedIn && userRole !== 'worker') {
    return Response.redirect(new URL('/dashboard/admin', nextUrl))
  }
})

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)'],
}
