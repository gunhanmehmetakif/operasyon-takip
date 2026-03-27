/**
 * Operasyon veri çekme fonksiyonları
 * Server Component'lerde doğrudan çağrılır.
 */

import { cache } from 'react'
import { db } from '@/lib/db'
import type { OperationWithDetails, DashboardStats } from '@/types'
import type { OperationStatus, Priority } from '@prisma/client'

/**
 * Tüm operasyonları getirir (admin için)
 */
export const getOperations = cache(
  async (filters?: {
    status?: OperationStatus
    priority?: Priority
  }): Promise<OperationWithDetails[]> => {
    return db.operation.findMany({
      where: {
        ...(filters?.status && { status: filters.status }),
        ...(filters?.priority && { priority: filters.priority }),
      },
      include: {
        steps: {
          include: {
            assignee: { select: { id: true, name: true, email: true } },
            completer: { select: { id: true, name: true, email: true } },
          },
          orderBy: { order: 'asc' },
        },
        creator: { select: { id: true, name: true, email: true } },
      },
      orderBy: [{ status: 'asc' }, { createdAt: 'desc' }],
    }) as Promise<OperationWithDetails[]>
  }
)

/**
 * ID ile operasyon getirir
 */
export const getOperationById = cache(
  async (id: string): Promise<OperationWithDetails | null> => {
    return db.operation.findUnique({
      where: { id },
      include: {
        steps: {
          include: {
            assignee: { select: { id: true, name: true, email: true } },
            completer: { select: { id: true, name: true, email: true } },
          },
          orderBy: { order: 'asc' },
        },
        creator: { select: { id: true, name: true, email: true } },
      },
    }) as Promise<OperationWithDetails | null>
  }
)

/**
 * Dashboard istatistiklerini getirir
 */
export const getDashboardStats = cache(async (): Promise<DashboardStats> => {
  const [
    totalOperations,
    activeOperations,
    completedOperations,
    totalWorkers,
    pendingSteps,
  ] = await Promise.all([
    db.operation.count(),
    db.operation.count({ where: { status: 'in_progress' } }),
    db.operation.count({ where: { status: 'completed' } }),
    db.user.count({ where: { role: 'worker' } }),
    db.step.count({ where: { status: 'active' } }),
  ])

  return {
    totalOperations,
    activeOperations,
    completedOperations,
    totalWorkers,
    pendingSteps,
  }
})
