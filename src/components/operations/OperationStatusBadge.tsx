/**
 * Operasyon durum rozeti
 */

import { Badge } from '@/components/ui/Badge'
import { OPERATION_STATUS_LABELS } from '@/constants'
import type { OperationStatus } from '@prisma/client'

type OperationStatusBadgeProps = {
  status: OperationStatus
}

const statusVariantMap = {
  draft: 'gray',
  in_progress: 'info',
  completed: 'success',
  cancelled: 'danger',
} as const

export function OperationStatusBadge({ status }: OperationStatusBadgeProps) {
  return (
    <Badge variant={statusVariantMap[status]}>
      {OPERATION_STATUS_LABELS[status]}
    </Badge>
  )
}
