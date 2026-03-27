import { getOperationById } from '@/lib/queries/operations'
import { notFound } from 'next/navigation'
import { OperationForm } from '@/components/operations/OperationForm'
import type { Metadata } from 'next'

type EditOperationPageProps = {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = {
  title: 'Operasyonu Düzenle — Operasyon Takip',
}

/** Operasyon düzenleme sayfası */
export default async function EditOperationPage({ params }: EditOperationPageProps) {
  const { id } = await params
  const operation = await getOperationById(id)

  if (!operation) notFound()
  if (operation.status !== 'draft') {
    return (
      <div className="max-w-xl">
        <div className="bg-orange-50 border border-orange-200 rounded-xl p-6 text-center">
          <p className="text-xl mb-2">⚠️</p>
          <p className="font-medium text-orange-800">Başlatılmış operasyonlar düzenlenemez.</p>
          <a
            href={`/dashboard/admin/operations/${id}`}
            className="inline-block mt-3 text-sm text-blue-600 hover:underline"
          >
            ← Operasyona Dön
          </a>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <a
          href={`/dashboard/admin/operations/${id}`}
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-2"
        >
          ← Operasyona Dön
        </a>
        <h1 className="text-2xl font-bold text-gray-900">Operasyonu Düzenle</h1>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <OperationForm mode="edit" operation={operation} />
      </div>
    </div>
  )
}
