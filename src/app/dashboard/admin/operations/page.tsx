import Link from 'next/link'
import { getOperations } from '@/lib/queries/operations'
import { OperationCard } from '@/components/operations/OperationCard'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Metadata } from 'next'
import type { OperationStatus, Priority } from '@prisma/client'

export const metadata: Metadata = {
  title: 'Operasyonlar — Operasyon Takip',
}

type OperationsPageProps = {
  searchParams: Promise<{ status?: string; priority?: string }>
}

/** Operasyon listesi sayfası */
export default async function OperationsPage({ searchParams }: OperationsPageProps) {
  const params = await searchParams
  const status = params.status as OperationStatus | undefined
  const priority = params.priority as Priority | undefined

  const operations = await getOperations({ status, priority })

  return (
    <div>
      <div className="flex flex-col gap-3 mb-6 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Operasyonlar</h1>
          <p className="text-gray-500 text-sm mt-1">{operations.length} operasyon listeleniyor</p>
        </div>
        <Link
          href="/dashboard/admin/operations/new"
          className="inline-flex min-h-11 items-center justify-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors lg:min-h-0"
        >
          ➕ Yeni Operasyon
        </Link>
      </div>

      {operations.length === 0 ? (
        <EmptyState
          title="Henüz operasyon yok"
          description="İlk operasyonunuzu oluşturarak iş akışını başlatın."
          icon={<span className="text-6xl">📦</span>}
          action={{ label: 'Yeni Operasyon Oluştur', href: '/dashboard/admin/operations/new' }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {operations.map((operation) => (
            <OperationCard key={operation.id} operation={operation} />
          ))}
        </div>
      )}
    </div>
  )
}
