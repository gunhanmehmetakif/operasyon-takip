'use client'

/**
 * Dashboard kenar çubuğu — rol bazlı menüler
 */

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { ROUTES } from '@/constants'
import type { Role } from '@prisma/client'

type NavItem = {
  href: string
  label: string
  icon: string // emoji icon
}

const ADMIN_NAV: NavItem[] = [
  { href: ROUTES.ADMIN_DASHBOARD, label: 'Dashboard', icon: '📊' },
  { href: ROUTES.ADMIN_OPERATIONS, label: 'Operasyonlar', icon: '⚙️' },
  { href: ROUTES.ADMIN_WORKERS, label: 'İşçiler', icon: '👷' },
]

const WORKER_NAV: NavItem[] = [
  { href: ROUTES.WORKER_DASHBOARD, label: 'Aktif Görevler', icon: '✅' },
  { href: ROUTES.WORKER_HISTORY, label: 'Geçmiş', icon: '📋' },
]

type SidebarProps = {
  role: Role
  userName: string
  onNavigate?: () => void
}

/**
 * Sol kenar çubuğu — admin ve işçi için farklı menüler gösterir
 */
export function Sidebar({ role, userName, onNavigate }: SidebarProps) {
  const pathname = usePathname()
  const navItems = role === 'admin' ? ADMIN_NAV : WORKER_NAV

  return (
    <aside className="w-64 min-h-screen bg-gray-900 text-white flex flex-col">
      {/* Logo / Başlık */}
      <div className="p-6 border-b border-gray-700">
        <h1 className="text-lg font-bold text-white">Operasyon Takip</h1>
        <p className="text-xs text-gray-400 mt-1 truncate">{userName}</p>
      </div>

      {/* Navigasyon */}
      <nav className="flex-1 p-4" aria-label="Ana menü">
        <ul className="space-y-1" role="list">
          {navItems.map((item) => {
            const isActive =
              item.href === pathname ||
              (item.href !== ROUTES.ADMIN_DASHBOARD &&
                item.href !== ROUTES.WORKER_DASHBOARD &&
                pathname.startsWith(item.href))

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    'flex min-h-11 items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium lg:min-h-0',
                    'transition-colors duration-150',
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                >
                  <span aria-hidden="true">{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* Rol göstergesi */}
      <div className="p-4 border-t border-gray-700">
        <span className="text-xs text-gray-400">
          {role === 'admin' ? '🛡️ Yönetici Paneli' : '👷 İşçi Paneli'}
        </span>
      </div>
    </aside>
  )
}
