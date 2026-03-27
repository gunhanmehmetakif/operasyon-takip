import Link from 'next/link'
import { OperationForm } from '@/components/operations/OperationForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Yeni Operasyon — Operasyon Takip',
}

/** Yeni operasyon oluşturma sayfası */
export default function NewOperationPage() {
  return (
    <div className="max-w-xl">
      <div className="mb-6">
        <Link
          href="/dashboard/admin/operations"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-2"
        >
          ← Operasyonlara Dön
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Yeni Operasyon</h1>
        <p className="text-gray-500 text-sm mt-1">
          Yeni bir operasyon oluşturun. Adımları daha sonra ekleyebilirsiniz.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <OperationForm mode="create" />
      </div>
    </div>
  )
}
