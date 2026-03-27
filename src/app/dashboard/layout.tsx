import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { Sidebar } from '@/components/layout/Sidebar'
import { Header } from '@/components/layout/Header'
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
      <Sidebar role={role} userName={user.name ?? ''} />

      {/* Ana içerik */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          userName={user.name ?? ''}
          userEmail={user.email ?? ''}
          userRole={role}
        />
        <main className="flex-1 p-6 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
