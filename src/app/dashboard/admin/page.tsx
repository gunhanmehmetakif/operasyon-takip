import Link from 'next/link'
import { getDashboardStats } from '@/lib/queries/operations'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Yönetici Dashboard — Operasyon Takip',
}

type StatCardProps = {
  title: string
  value: number
  icon: string
  color: string
}

function StatCard({ title, value, icon, color }: StatCardProps) {
  return (
    <div className={`min-w-0 bg-white rounded-2xl border ${color} p-3 lg:p-6`}>
      <div className="flex items-start justify-between gap-1 mb-3 lg:items-center lg:gap-0">
        <p className="text-sm font-medium text-gray-600 break-words">{title}</p>
        <span className="text-2xl" aria-hidden="true">{icon}</span>
      </div>
      <p className="text-3xl font-bold text-gray-900">{value}</p>
    </div>
  )
}

/** Yönetici ana sayfası — istatistik özeti */
export default async function AdminDashboardPage() {
  const stats = await getDashboardStats()

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-1">Operasyonların genel durumu</p>
      </div>

      {/* İstatistik kartları */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Toplam Operasyon"
          value={stats.totalOperations}
          icon="📦"
          color="border-gray-200"
        />
        <StatCard
          title="Devam Eden"
          value={stats.activeOperations}
          icon="⚡"
          color="border-blue-200"
        />
        <StatCard
          title="Tamamlanan"
          value={stats.completedOperations}
          icon="✅"
          color="border-green-200"
        />
        <StatCard
          title="İşçi Sayısı"
          value={stats.totalWorkers}
          icon="👷"
          color="border-purple-200"
        />
      </div>

      {/* Hızlı erişim */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 lg:p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Hızlı Erişim</h2>
        <div className="flex flex-col gap-3 lg:flex-row lg:flex-wrap">
          <Link
            href="/dashboard/admin/operations/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors lg:min-h-0"
          >
            ➕ Yeni Operasyon
          </Link>
          <Link
            href="/dashboard/admin/operations"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors lg:min-h-0"
          >
            ⚙️ Tüm Operasyonlar
          </Link>
          <Link
            href="/dashboard/admin/workers/new"
            className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors lg:min-h-0"
          >
            ➕ Yeni İşçi Ekle
          </Link>
        </div>
      </div>
    </div>
  )
}
