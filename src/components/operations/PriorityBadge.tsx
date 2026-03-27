/**
 * Öncelik rozeti — low, medium, high, critical
 */

import { Badge } from '@/components/ui/Badge'
import { PRIORITY_LABELS } from '@/constants'
import type { Priority } from '@prisma/client'

type PriorityBadgeProps = {
  priority: Priority
}

const priorityVariantMap = {
  low: 'gray',
  medium: 'warning',
  high: 'danger',
  critical: 'danger',
} as const

export function PriorityBadge({ priority }: PriorityBadgeProps) {
  return (
    <Badge variant={priorityVariantMap[priority]}>
      {priority === 'critical' && '🔴 '}
      {priority === 'high' && '🟠 '}
      {PRIORITY_LABELS[priority]}
    </Badge>
  )
}
