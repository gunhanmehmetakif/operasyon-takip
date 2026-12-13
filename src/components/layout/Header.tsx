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
  onMenuOpen?: () => void
  isMenuOpen?: boolean
}

/**
 * Üst bar — oturum bilgisi ve çıkış butonu
 */
export function Header({ userName, userEmail, userRole, onMenuOpen, isMenuOpen = false }: HeaderProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false)

  async function handleLogout() {
    setIsLoggingOut(true)
    await logout()
  }

  return (
    <header className="h-16 border-b border-gray-200 bg-white flex items-center justify-between gap-2 px-4 lg:px-6">
      {/* Kullanıcı bilgisi */}
      <div className="flex min-w-0 items-center gap-2 lg:gap-3">
        <button
          type="button"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg text-xl text-gray-700 hover:bg-gray-100 lg:hidden"
          aria-label="Menüyü aç"
          aria-controls="mobile-navigation"
          aria-expanded={isMenuOpen}
          onClick={onMenuOpen}
        >
          <span aria-hidden="true">☰</span>
        </button>
        <div
          className="h-9 w-9 shrink-0 rounded-full bg-blue-600 flex items-center justify-center text-white font-semibold text-sm"
          aria-hidden="true"
        >
          {userName.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-gray-900">{userName}</p>
          <p className="hidden truncate text-xs text-gray-500 sm:block">{userEmail}</p>
        </div>
        <span className="ml-2 hidden px-2 py-0.5 rounded-full bg-blue-50 text-blue-700 text-xs font-medium border border-blue-200 lg:inline">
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
        className="h-11 w-11 shrink-0 lg:h-auto lg:w-auto"
      >
        {!isLoggingOut && <span aria-hidden="true">🚪</span>}
        <span className="sr-only lg:not-sr-only">Çıkış Yap</span>
      </Button>
    </header>
  )
}
