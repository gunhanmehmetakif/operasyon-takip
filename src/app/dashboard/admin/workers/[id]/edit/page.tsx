import { getWorkerById } from '@/lib/queries/workers'
import { WorkerForm } from '@/components/worker/WorkerForm'
import { notFound } from 'next/navigation'
import type { Metadata } from 'next'

type EditWorkerPageProps = {
  params: Promise<{ id: string }>
}

export const metadata: Metadata = {
  title: 'İşçiyi Düzenle — Operasyon Takip',
}

/** İşçi düzenleme sayfası */
export default async function EditWorkerPage({ params }: EditWorkerPageProps) {
  const { id } = await params
  const worker = await getWorkerById(id)

  if (!worker) notFound()

  return (
    <div className="max-w-md">
      <div className="mb-6">
        <a
          href="/dashboard/admin/workers"
          className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-2"
        >
          ← İşçilere Dön
        </a>
        <h1 className="text-2xl font-bold text-gray-900">{worker.name} — Düzenle</h1>
      </div>

      <div className="bg-white rounded-2xl border border-gray-200 p-6">
        <WorkerForm mode="edit" worker={worker} />
      </div>
    </div>
  )
}
