/**
 * NextAuth edge-uyumlu yapılandırma
 * Middleware'de kullanılır — Prisma bağımlılığı içermez.
 */

import type { NextAuthConfig } from 'next-auth'

export const authConfig = {
  session: { strategy: 'jwt' },
  pages: {
    signIn: '/login',
  },
  providers: [],
  callbacks: {
    /** JWT callback — token'daki role bilgisini korur (edge-uyumlu) */
    jwt({ token, user }) {
      if (user) {
        token.id = (user as Record<string, unknown>).id as string
        token.role = (user as Record<string, unknown>).role as string
      }
      return token
    },
    /** Session callback — token'dan session'a bilgi aktar */
    session({ session, token }) {
      if (token && session.user) {
        (session.user as Record<string, unknown>).id = token.id as string
        (session.user as Record<string, unknown>).role = token.role as string
      }
      return session
    },
    authorized({ auth, request: { nextUrl } }) {
      const user = auth?.user as Record<string, unknown> | undefined
      const isLoggedIn = !!user
      const isOnDashboard = nextUrl.pathname.startsWith('/dashboard')
      const isOnLogin = nextUrl.pathname === '/login'
      const isOnRoot = nextUrl.pathname === '/'

      // Dashboard: giriş yapmamışlar login'e
      if (isOnDashboard && !isLoggedIn) {
        return false
      }

      // Dashboard: giriş yapmışlar — geçişi onayla
      if (isOnDashboard && isLoggedIn) {
        return true
      }

      // Login/root: giriş yapmışsa dashboard'a yönlendir
      if ((isOnLogin || isOnRoot) && isLoggedIn) {
        const role = user?.role as string | undefined
        const redirectUrl = role === 'admin' ? '/dashboard/admin' : '/dashboard/worker'
        return Response.redirect(new URL(redirectUrl, nextUrl))
      }

      return true
    },
  },
} satisfies NextAuthConfig
