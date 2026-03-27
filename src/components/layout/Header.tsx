'use client'

/**
 * Dashboard üst çubuğu — kullanıcı bilgisi ve çıkış butonu
 */

import { logout } from '@/actions/auth'
import { Button } from '@/components/ui/Button'
import { ROLE_LABELS } from '@/constants'
import type { Role } from '@prisma/client'
import { useState } from 'react'

type HeaderProps = {
  userName: string
  userEmail: string
  userRole: Role
}

/**
 * Üst bar — oturum bilgisi ve çıkış butonu
 */
export function Header({ userName, userEmail, userRole }: HeaderProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)
    await logout()
  }

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between px-6">
      {/* Kullanıcı bilgisi */}
      <div className="flex items-center gap-3">
        <div
          className="h-9 w-9 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm"
          aria-hidden="true"
        >
          {userName.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-sm font-medium text-gray-900">{userName}</p>
          <p className="text-xs text-gray-500">{userEmail}</p>
        </div>
        <span className="ml-2 px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200">
          {ROLE_LABELS[userRole]}
        </span>
      </div>

      {/* Çıkış butonu */}
      <Button
        variant="ghost"
        size="sm"
        onClick={handleLogout}
        isLoading={isLoggingOut}
        aria-label="Çıkış yap"
      >
        {!isLoggingOut && <span aria-hidden="true">🚪</span>}
        Çıkış Yap
      </Button>
    </header>
  )
}
