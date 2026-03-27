/**
 * Adım veri çekme fonksiyonları
 */

import { cache } from 'react'
import { db } from '@/lib/db'
import type { ActiveStepWithOperation, CompletedStepWithOperation } from '@/types'

/**
 * İşçinin aktif (sirası gelen) adımlarını getirir
 * IDOR korumalı: yalnızca kendi atandığı adımlar
 */
export const getActiveStepsByWorker = cache(
  async (userId: string): Promise<ActiveStepWithOperation[]> => {
    return db.step.findMany({
      where: {
        assignedTo: userId,
        status: 'active',
        operation: { status: 'in_progress' },
      },
      include: {
        operation: { select: { id: true, title: true, priority: true } },
        assignee: { select: { id: true, name: true } },
      },
      orderBy: [
        { operation: { priority: 'desc' } },
        { createdAt: 'asc' },
      ],
    }) as Promise<ActiveStepWithOperation[]>
  }
)

/**
 * İşçinin tamamladığı adımları getirir (geçmiş)
 */
export const getCompletedStepsByWorker = cache(
  async (userId: string): Promise<CompletedStepWithOperation[]> => {
    return db.step.findMany({
      where: {
        assignedTo: userId,
        status: 'completed',
      },
      include: {
        operation: { select: { id: true, title: true, priority: true } },
        assignee: { select: { id: true, name: true } },
      },
      orderBy: { completedAt: 'desc' },
    }) as Promise<CompletedStepWithOperation[]>
  }
)

/**
 * Belirli bir adımı getirir (IDOR korumalı)
 */
export const getStepById = cache(
  async (id: string, userId: string) => {
    return db.step.findUnique({
      where: { id, assignedTo: userId },
      include: {
        operation: true,
        assignee: { select: { id: true, name: true, email: true } },
      },
    })
  }
)
