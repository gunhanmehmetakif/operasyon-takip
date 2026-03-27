'use client'

/**
 * Mevcut oturumdaki kullanıcı bilgisini döndüren hook
 */

import { useSession } from 'next-auth/react'
import type { SessionUser } from '@/types'

/**
 * Oturumu açık kullanıcı bilgisini döndürür
 */
export function useCurrentUser(): SessionUser | undefined {
  const { data: session } = useSession()
  return session?.user as SessionUser | undefined
}
