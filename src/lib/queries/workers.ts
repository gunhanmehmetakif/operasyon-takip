/**
 * İşçi veri çekme fonksiyonları
 */

import { cache } from 'react'
import { db } from '@/lib/db'
import type { User } from '@prisma/client'

/**
 * Tüm işçileri getirir (admin için)
 */
export const getWorkers = cache(async (): Promise<Omit<User, 'password'>[]> => {
  return db.user.findMany({
    where: { role: 'worker' },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { name: 'asc' },
  })
})

/**
 * ID ile işçi getirir (admin için)
 */
export const getWorkerById = cache(
  async (id: string): Promise<Omit<User, 'password'> | null> => {
    return db.user.findUnique({
      where: { id, role: 'worker' },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })
  }
)

/**
 * Tüm kullanıcıları (admin + worker) getirir — sadece ID ve isim
 */
export const getAllUsersForSelect = cache(
  async (): Promise<Pick<User, 'id' | 'name' | 'role'>[]> => {
    return db.user.findMany({
      where: { role: 'worker' },
      select: { id: true, name: true, role: true },
      orderBy: { name: 'asc' },
    })
  }
)
