/**
 * Adımların sıralı timeline görünümü
 */

import { StepCard } from './StepCard'
import { EmptyState } from '@/components/ui/EmptyState'
import type { StepWithAssignee } from '@/types'

type OperationTimelineProps = {
  steps: StepWithAssignee[]
}

export function OperationTimeline({ steps }: OperationTimelineProps) {
  if (steps.length === 0) {
    return (
      <EmptyState
        title="Henüz adım eklenmemiş"
        description="Bu operasyona adım ekleyerek iş akışını tanımlayın."
        icon={<span className="text-6xl">📋</span>}
      />
    )
  }

  return (
    <div className="py-2">
      {steps.map((step, index) => (
        <StepCard
          key={step.id}
          step={step}
          stepNumber={index + 1}
          isLast={index === steps.length - 1}
        />
      ))}
    </div>
  )
}
