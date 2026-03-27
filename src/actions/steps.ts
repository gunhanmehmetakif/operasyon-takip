'use server'

/**
 * Adım server actions — CRUD + tamamlama işlemleri
 */

import { revalidatePath } from 'next/cache'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { createStepSchema, updateStepSchema } from '@/lib/validations/step'
import type { ActionResult } from '@/types'
import type { Step } from '@prisma/client'

/**
 * Operasyona yeni adım ekler (sadece admin, sadece taslak operasyonlara)
 */
export async function createStep(
  operationId: string,
  formData: FormData
): Promise<ActionResult<Step>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  // Mevcut adım sayısını bul — order'ı otomatik hesapla
  const existingStepsCount = await db.step.count({ where: { operationId } })

  const parsed = createStepSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    assignedTo: formData.get('assignedTo'),
    order: existingStepsCount + 1,
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    const step = await db.step.create({
      data: {
        ...parsed.data,
        operationId,
      },
    })
    revalidatePath(`/dashboard/admin/operations/${operationId}`)
    return { success: true, data: step }
  } catch {
    return { success: false, error: 'Adım eklenemedi' }
  }
}

/**
 * Adımı günceller (sadece admin)
 */
export async function updateStep(
  stepId: string,
  operationId: string,
  formData: FormData
): Promise<ActionResult<Step>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  const parsed = updateStepSchema.safeParse({
    title: formData.get('title'),
    description: formData.get('description') || undefined,
    assignedTo: formData.get('assignedTo'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    const step = await db.step.update({
      where: { id: stepId },
      data: parsed.data,
    })
    revalidatePath(`/dashboard/admin/operations/${operationId}`)
    return { success: true, data: step }
  } catch {
    return { success: false, error: 'Adım güncellenemedi' }
  }
}

/**
 * Adımı siler (sadece admin, sadece pending adımlar)
 */
export async function deleteStep(
  stepId: string,
  operationId: string
): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  try {
    const step = await db.step.findUnique({ where: { id: stepId } })
    if (!step) return { success: false, error: 'Adım bulunamadı' }
    if (step.status !== 'pending') {
      return { success: false, error: 'Sadece bekleyen adımlar silinebilir' }
    }

    await db.step.delete({ where: { id: stepId } })
    revalidatePath(`/dashboard/admin/operations/${operationId}`)
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'Adım silinemedi' }
  }
}

/**
 * Adımı tamamlar (sadece atanan işçi)
 * Bir sonraki adımı otomatik olarak aktive eder.
 * Son adım tamamlandığında operasyon "completed" olur.
 */
export async function completeStep(stepId: string): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'worker') return { success: false, error: 'Sadece işçiler adım tamamlayabilir' }

  try {
    // IDOR koruması: sadece kendi atandığı adımı tamamlayabilir
    const step = await db.step.findUnique({
      where: { id: stepId, assignedTo: session.user.id },
      include: {
        operation: {
          include: {
            steps: { orderBy: { order: 'asc' } },
          },
        },
      },
    })

    if (!step) return { success: false, error: 'Adım bulunamadı veya yetkisiz erişim' }
    if (step.status !== 'active') return { success: false, error: 'Bu adım henüz aktif değil' }

    const allSteps = step.operation.steps
    const nextStep = allSteps.find((s) => s.order === step.order + 1)

    if (nextStep) {
      // Mevcut adımı tamamla, sonraki adımı aktive et
      await db.$transaction([
        db.step.update({
          where: { id: stepId },
          data: {
            status: 'completed',
            completedAt: new Date(),
            completedBy: session.user.id,
          },
        }),
        db.step.update({
          where: { id: nextStep.id },
          data: { status: 'active' },
        }),
      ])
    } else {
      // Son adım — operasyonu tamamla
      await db.$transaction([
        db.step.update({
          where: { id: stepId },
          data: {
            status: 'completed',
            completedAt: new Date(),
            completedBy: session.user.id,
          },
        }),
        db.operation.update({
          where: { id: step.operationId },
          data: { status: 'completed' },
        }),
      ])
    }

    revalidatePath('/dashboard/worker')
    revalidatePath('/dashboard/worker/history')
    revalidatePath(`/dashboard/admin/operations/${step.operationId}`)
    revalidatePath('/dashboard/admin')
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'Adım tamamlanamadı' }
  }
}
