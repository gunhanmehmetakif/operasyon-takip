/**
 * Operasyon özet kartı — liste sayfasında kullanılır
 */

import Link from 'next/link'
import { OperationStatusBadge } from './OperationStatusBadge'
import { PriorityBadge } from './PriorityBadge'
import { calculateProgress, formatDate } from '@/lib/utils'
import type { OperationWithDetails } from '@/types'

type OperationCardProps = {
  operation: OperationWithDetails
}

export function OperationCard({ operation }: OperationCardProps) {
  const totalSteps = operation.steps.length
  const completedSteps = operation.steps.filter((s) => s.status === 'completed').length
  const progress = calculateProgress(totalSteps, completedSteps)

  return (
    <Link
      href={`/dashboard/admin/operations/${operation.id}`}
      className="block min-w-0 p-4 lg:p-5 bg-white rounded-xl border border-gray-200 hover:border-blue-300 hover:shadow-sm transition-all duration-150"
    >
      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-3 mb-3">
        <h3 className="min-w-0 font-semibold text-gray-900 text-sm leading-snug line-clamp-2 break-words">
          {operation.title}
        </h3>
        <div className="flex flex-wrap gap-2 shrink-0 lg:flex-nowrap">
          <PriorityBadge priority={operation.priority} />
          <OperationStatusBadge status={operation.status} />
        </div>
      </div>

      {operation.description && (
        <p className="text-xs text-gray-500 mb-3 line-clamp-2">{operation.description}</p>
      )}

      {/* İlerleme çubuğu */}
      {totalSteps > 0 && (
        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>{completedSteps}/{totalSteps} adım</span>
            <span>%{progress}</span>
          </div>
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-500 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
              role="progressbar"
              aria-valuenow={progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`İlerleme: %${progress}`}
            />
          </div>
        </div>
      )}

      <div className="flex items-center justify-between gap-2 text-xs text-gray-400">
        <span className="min-w-0 truncate">Oluşturan: {operation.creator.name}</span>
        <span>{formatDate(operation.createdAt)}</span>
      </div>
    </Link>
  )
}
