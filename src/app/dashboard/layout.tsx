import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/layout/Sidebar'
import { MobileNav } from '@/components/layout/MobileNav'
import type { ReactNode } from 'react'
import type { Role } from '@prisma/client'

/** Dashboard ortak layout — Sidebar + Header + içerik */
export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await auth()
  if (!session?.user) redirect('/login')

  const user = session.user
  const role = user.role as Role

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Kenar çubuğu */}
      <div className="hidden lg:block">
        <Sidebar role={role} userName={user.name ?? ''} />
      </div>

      {/* Ana içerik */}
      <div className="flex-1 flex flex-col min-w-0">
        <MobileNav
          userName={user.name ?? ''}
          userEmail={user.email ?? ''}
          role={role}
        />
        <main className="flex-1 min-w-0 p-4 lg:p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
