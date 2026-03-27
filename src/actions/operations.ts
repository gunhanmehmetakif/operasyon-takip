'use server'

/**
 * Operasyon server actions — CRUD + başlatma/iptal işlemleri
 */

import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { createOperationSchema, updateOperationSchema } from '@/lib/validations/operation'
import type { ActionResult } from '@/types'
import type { Operation } from '@prisma/client'

/**
 * Yeni operasyon oluşturur (sadece admin)
 */
export async function createOperation(
  formData: FormData
): Promise<ActionResult<Operation>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Sadece yöneticiler operasyon oluşturabilir' }

  const parsed = createOperationSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    priority: formData.get('priority'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    const operation = await db.operation.create({
      data: {
        ...parsed.data,
        createdBy: session.user.id,
      },
    })
    revalidatePath('/dashboard/admin/operations')
    revalidatePath('/dashboard/admin')
    return { success: true, data: operation }
  } catch {
    return { success: false, error: 'Operasyon oluşturulamadı' }
  }
}

/**
 * Operasyon günceller (sadece admin)
 */
export async function updateOperation(
  id: string,
  formData: FormData
): Promise<ActionResult<Operation>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  const parsed = updateOperationSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    priority: formData.get('priority'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    const operation = await db.operation.update({
      where: { id },
      data: parsed.data,
    })
    revalidatePath('/dashboard/admin/operations')
    revalidatePath(`/dashboard/admin/operations/${id}`)
    revalidatePath('/dashboard/admin')
    return { success: true, data: operation }
  } catch {
    return { success: false, error: 'Operasyon güncellenemedi' }
  }
}

/**
 * Operasyonu başlatır — status: draft → in_progress, ilk adım: pending → active
 */
export async function startOperation(id: string): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  try {
    const operation = await db.operation.findUnique({
      where: { id },
      include: { steps: { orderBy: { order: 'asc' } } },
    })

    if (!operation) return { success: false, error: 'Operasyon bulunamadı' }
    if (operation.status !== 'draft') return { success: false, error: 'Sadece taslak operasyonlar başlatılabilir' }
    if (operation.steps.length === 0) return { success: false, error: 'Operasyona en az bir adım ekleyin' }

    // Transaction: operasyon in_progress, ilk adım active
    await db.$transaction([
      db.operation.update({ where: { id }, data: { status: 'in_progress' } }),
      db.step.update({
        where: { id: operation.steps[0].id },
        data: { status: 'active' },
      }),
    ])

    revalidatePath('/dashboard/admin/operations')
    revalidatePath(`/dashboard/admin/operations/${id}`)
    revalidatePath('/dashboard/admin')
    revalidatePath('/dashboard/worker')
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'Operasyon başlatılamadı' }
  }
}

/**
 * Operasyonu iptal eder
 */
export async function cancelOperation(id: string): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  try {
    const operation = await db.operation.findUnique({ where: { id } })
    if (!operation) return { success: false, error: 'Operasyon bulunamadı' }
    if (operation.status === 'completed') {
      return { success: false, error: 'Tamamlanmış operasyon iptal edilemez' }
    }

    await db.operation.update({ where: { id }, data: { status: 'cancelled' } })
    revalidatePath('/dashboard/admin/operations')
    revalidatePath(`/dashboard/admin/operations/${id}`)
    revalidatePath('/dashboard/admin')
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'Operasyon iptal edilemedi' }
  }
}

/**
 * Operasyonu siler (sadece taslak durumdakiler)
 */
export async function deleteOperation(id: string): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  try {
    const operation = await db.operation.findUnique({ where: { id } })
    if (!operation) return { success: false, error: 'Operasyon bulunamadı' }
    if (operation.status === 'in_progress') {
      return { success: false, error: 'Devam eden operasyon silinemez. Önce iptal edin.' }
    }

    await db.operation.delete({ where: { id } })
    revalidatePath('/dashboard/admin/operations')
    revalidatePath('/dashboard/admin')
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'Operasyon silinemedi' }
  }
}
