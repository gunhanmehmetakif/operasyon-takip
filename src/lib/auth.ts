/**
 * NextAuth.js v5 yapılandırması
 * JWT stratejisi, Credentials provider, Prisma adapter
 */

import NextAuth from 'next-auth'
import Credentials from 'next-auth/providers/credentials'
import bcrypt from 'bcryptjs'
import { db } from '@/lib/db'
import { loginSchema } from '@/lib/validations/auth'
import { authConfig } from '@/lib/auth.config'
import type { SessionUser } from '@/types'

export const { auth, handlers, signIn, signOut } = NextAuth({
  ...authConfig,
  providers: [
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'E-posta', type: 'email' },
        password: { label: 'Şifre', type: 'password' },
      },
      async authorize(credentials) {
        // Validasyon
        const parsed = loginSchema.safeParse(credentials)
        if (!parsed.success) return null

        const { email, password } = parsed.data

        // Kullanıcıyı veritabanında bul
        const user = await db.user.findUnique({
          where: { email },
          select: {
            id: true,
            name: true,
            email: true,
            role: true,
            password: true,
          },
        })

        if (!user) return null

        // Şifre doğrula
        const passwordsMatch = await bcrypt.compare(password, user.password)
        if (!passwordsMatch) return null

        // Session'a eklenecek kullanıcı verisi (şifre hariç)
        return {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        }
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id as string
        token.role = (user as SessionUser).role
      }
      return token
    },
    async session({ session, token }) {
      if (token && session.user) {
        session.user.id = token.id as string
        session.user.role = token.role as SessionUser['role']
      }
      return session
    },
  },
})
