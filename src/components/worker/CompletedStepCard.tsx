/**
 * Tamamlanmış adım kartı — geçmiş sayfasında kullanılır
 */

import { PriorityBadge } from '@/components/operations/PriorityBadge'
import { formatDateTime } from '@/lib/utils'
import type { CompletedStepWithOperation } from '@/types'

type CompletedStepCardProps = {
  step: CompletedStepWithOperation
}

export function CompletedStepCard({ step }: CompletedStepCardProps) {
  return (
    <article className="min-w-0 bg-white rounded-xl border border-gray-100 p-4 flex items-start gap-4">
      {/* Tamamlandı ikonu */}
      <div
        className="h-9 w-9 rounded-full bg-green-100 flex items-center justify-center shrink-0 mt-0.5"
        aria-hidden="true"
      >
        <span className="text-green-600 text-lg">✓</span>
      </div>

      {/* İçerik */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <h4 className="min-w-0 font-medium text-gray-900 text-sm truncate">{step.title}</h4>
          <PriorityBadge priority={step.operation.priority} />
        </div>
        <p className="text-xs text-gray-500 mb-1 truncate">{step.operation.title}</p>
        {step.completedAt && (
          <p className="text-xs text-gray-400">{formatDateTime(step.completedAt)}</p>
        )}
      </div>
    </article>
  )
}
