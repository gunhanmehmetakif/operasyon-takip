import Link from 'next/link'
import { getOperationById } from '@/lib/queries/operations'
import { getAllUsersForSelect } from '@/lib/queries/workers'
import { notFound } from 'next/navigation'
import { OperationTimeline } from '@/components/operations/OperationTimeline'
import { OperationStatusBadge } from '@/components/operations/OperationStatusBadge'
import { PriorityBadge } from '@/components/operations/PriorityBadge'
import { OperationActions } from '@/components/operations/OperationActions'
import { StepForm } from '@/components/operations/StepForm'
import { calculateProgress, formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

type OperationDetailPageProps = {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: OperationDetailPageProps): Promise<Metadata> {
  const { id } = await params
  const operation = await getOperationById(id)
  return { title: operation ? `${operation.title} — Operasyon Takip` : 'Operasyon' }
}

/** Operasyon detay sayfası */
export default async function OperationDetailPage({ params }: OperationDetailPageProps) {
  const { id } = await params
  const [operation, workers] = await Promise.all([getOperationById(id), getAllUsersForSelect()])

  if (!operation) notFound()

  const totalSteps = operation.steps.length
  const completedSteps = operation.steps.filter((s) => s.status === 'completed').length
  const progress = calculateProgress(totalSteps, completedSteps)

  return (
    <div className="max-w-3xl">
      {/* Geri butonu */}
      <Link
        href="/dashboard/admin/operations"
        className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1 mb-4"
      >
        ← Operasyonlara Dön
      </Link>

      {/* Başlık ve aksiyon butonları */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 lg:p-6 mb-6">
        <div className="flex flex-col gap-4 mb-4 lg:flex-row lg:items-start lg:justify-between">
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <OperationStatusBadge status={operation.status} />
              <PriorityBadge priority={operation.priority} />
            </div>
            <h1 className="text-2xl font-bold text-gray-900 break-words">{operation.title}</h1>
            {operation.description && (
              <p className="text-gray-500 text-sm mt-1 break-words">{operation.description}</p>
            )}
          </div>
          <OperationActions
            operationId={operation.id}
            status={operation.status}
            stepCount={totalSteps}
          />
        </div>

        {/* İlerleme */}
        {totalSteps > 0 && (
          <div>
            <div className="flex justify-between text-sm text-gray-500 mb-2">
              <span>{completedSteps}/{totalSteps} adım tamamlandı</span>
              <span>%{progress}</span>
            </div>
            <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-blue-500 rounded-full transition-all duration-500"
                style={{ width: `${progress}%` }}
                role="progressbar"
                aria-valuenow={progress}
                aria-valuemin={0}
                aria-valuemax={100}
              />
            </div>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-4">
          Oluşturan: {operation.creator.name} — {formatDate(operation.createdAt)}
        </p>
      </div>

      {/* Timeline */}
      <div className="bg-white rounded-2xl border border-gray-200 p-4 lg:p-6 mb-6">
        <h2 className="font-semibold text-gray-900 mb-4">Adımlar</h2>
        <OperationTimeline steps={operation.steps} />
      </div>

      {/* Adım ekleme formu (sadece taslak operasyonlar) */}
      {operation.status === 'draft' && (
        <StepForm operationId={operation.id} workers={workers} />
      )}
    </div>
  )
}
