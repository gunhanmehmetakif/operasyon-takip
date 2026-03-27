import { WorkerForm } from '@/components/worker/WorkerForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Yeni İşçi — Operasyon Takip',
}

/** Yeni işçi ekleme sayfası */
export default function NewWorkerPage() {
  return (
    <div className="max-w-md">
      <div className="mb-6">
        <a
          href="/dashboard/admin/workers"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-2"
        >
          ← İşçilere Dön
        </a>
        <h1 className="text-2xl font-bold text-gray-900">Yeni İşçi Ekle</h1>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <WorkerForm mode="create" />
      </div>
    </div>
  )
}
