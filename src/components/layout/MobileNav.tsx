'use client'

import { useEffect, useState } from 'react'
import type { Role } from '@prisma/client'
import { Header } from './Header'
import { Sidebar } from './Sidebar'

type MobileNavProps = {
  role: Role
  userName: string
  userEmail: string
}

export function MobileNav({ role, userName, userEmail }: MobileNavProps) {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setIsOpen(false)
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [isOpen])

  return (
    <>
      <Header
        userName={userName}
        userEmail={userEmail}
        userRole={role}
        onMenuOpen={() => setIsOpen(true)}
        isMenuOpen={isOpen}
      />
      <div className="lg:hidden">
        <button
          type="button"
          className={`fixed inset-0 z-40 bg-black/50 transition-opacity ${isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
          aria-label="Menüyü kapat"
          aria-hidden={!isOpen}
          tabIndex={isOpen ? 0 : -1}
          onClick={() => setIsOpen(false)}
        />
        <div
          id="mobile-navigation"
          className={`fixed inset-y-0 left-0 z-50 w-64 max-w-[85vw] overflow-y-auto transform transition-transform duration-200 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}
          aria-hidden={!isOpen}
          inert={!isOpen}
        >
          <Sidebar role={role} userName={userName} onNavigate={() => setIsOpen(false)} />
        </div>
      </div>
    </>
  )
}
