/**
 * Adım timeline kartı — operasyon detay sayfasında kullanılır
 */

import { Badge } from '@/components/ui/Badge'
import { STEP_STATUS_LABELS } from '@/constants'
import { formatDateTime } from '@/lib/utils'
import { cn } from '@/lib/utils'
import type { StepWithAssignee } from '@/types'

type StepCardProps = {
  step: StepWithAssignee
  stepNumber: number
  isLast: boolean
}

const statusVariantMap = {
  pending: 'gray',
  active: 'info',
  completed: 'success',
} as const

export function StepCard({ step, stepNumber, isLast }: StepCardProps) {
  return (
    <div className="flex gap-4">
      {/* Zaman çizgisi */}
      <div className="flex flex-col items-center">
        <div
          className={cn(
            'h-8 w-8 rounded-full flex items-center justify-center text-xs font-bold shrink-0',
            step.status === 'completed' && 'bg-green-500 text-white',
            step.status === 'active' && 'bg-blue-500 text-white ring-4 ring-blue-100',
            step.status === 'pending' && 'bg-gray-200 text-gray-500'
          )}
          aria-hidden="true"
        >
          {step.status === 'completed' ? '✓' : stepNumber}
        </div>
        {!isLast && (
          <div
            className={cn(
              'w-0.5 flex-1 my-1 min-h-[2rem]',
              step.status === 'completed' ? 'bg-green-300' : 'bg-gray-200'
            )}
            aria-hidden="true"
          />
        )}
      </div>

      {/* Kart içeriği */}
      <div
        className={cn(
          'flex-1 mb-4 p-4 rounded-xl border',
          step.status === 'active' && 'border-blue-300 bg-blue-50 shadow-sm',
          step.status === 'completed' && 'border-green-200 bg-green-50',
          step.status === 'pending' && 'border-gray-200 bg-white opacity-75'
        )}
      >
        <div className="flex items-center justify-between gap-2 mb-1">
          <h4 className="font-semibold text-gray-900 text-sm">{step.title}</h4>
          <Badge variant={statusVariantMap[step.status]}>
            {STEP_STATUS_LABELS[step.status]}
          </Badge>
        </div>

        {step.description && (
          <p className="text-xs text-gray-600 mb-2">{step.description}</p>
        )}

        <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-gray-500">
          <span>👤 {step.assignee.name}</span>
          {step.status === 'completed' && step.completedAt && (
            <span>✅ {formatDateTime(step.completedAt)}</span>
          )}
          {step.status === 'completed' && step.completer && (
            <span>Tamamlayan: {step.completer.name}</span>
          )}
        </div>
      </div>
    </div>
  )
}
