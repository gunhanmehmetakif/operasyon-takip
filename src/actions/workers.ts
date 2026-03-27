'use server'

/**
 * İşçi server actions — CRUD işlemleri
 */

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import { db } from '@/lib/db'
import { createWorkerSchema, updateWorkerSchema } from '@/lib/validations/worker'
import type { ActionResult } from '@/types'
import type { User } from '@prisma/client'
import bcrypt from 'bcryptjs'

/**
 * Yeni işçi oluşturur (sadece admin)
 */
export async function createWorker(
  formData: FormData
): Promise<ActionResult<Omit<User, 'password'>>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  const parsed = createWorkerSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    // Email benzersizlik kontrolü
    const existing = await db.user.findUnique({ where: { email: parsed.data.email } })
    if (existing) {
      return { success: false, error: 'Bu e-posta adresi zaten kullanımda' }
    }

    const hashedPassword = await bcrypt.hash(parsed.data.password, 12)
    const worker = await db.user.create({
      data: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: hashedPassword,
        role: 'worker',
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    revalidatePath('/dashboard/admin/workers')
    redirect('/dashboard/admin/workers')
    return { success: true, data: worker as Omit<User, 'password'> }
  } catch (error) {
    // redirect hata fırlatır, yeniden fırlatmamız gerekiyor
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') throw error
    return { success: false, error: 'İşçi oluşturulamadı' }
  }
}

/**
 * İşçi bilgilerini günceller (sadece admin)
 */
export async function updateWorker(
  id: string,
  formData: FormData
): Promise<ActionResult<Omit<User, 'password'>>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  const parsed = updateWorkerSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    password: formData.get('password') || undefined,
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Form doğrulama hatası',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    // Email benzersizlik kontrolü (kendisi hariç)
    const existing = await db.user.findFirst({
      where: { email: parsed.data.email, NOT: { id } },
    })
    if (existing) {
      return { success: false, error: 'Bu e-posta adresi zaten kullanımda' }
    }

    const updateData: Partial<User> = {
      name: parsed.data.name,
      email: parsed.data.email,
    }

    // Şifre değiştirilecekse hash'le
    if (parsed.data.password) {
      updateData.password = await bcrypt.hash(parsed.data.password, 12)
    }

    const worker = await db.user.update({
      where: { id, role: 'worker' },
      data: updateData,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    })

    revalidatePath('/dashboard/admin/workers')
    revalidatePath(`/dashboard/admin/workers/${id}/edit`)
    redirect('/dashboard/admin/workers')
    return { success: true, data: worker as Omit<User, 'password'> }
  } catch (error) {
    if (error instanceof Error && error.message === 'NEXT_REDIRECT') throw error
    return { success: false, error: 'İşçi güncellenemedi' }
  }
}

/**
 * İşçiyi siler (sadece admin)
 */
export async function deleteWorker(id: string): Promise<ActionResult<void>> {
  const session = await auth()
  if (!session?.user) return { success: false, error: 'Oturum açmanız gerekiyor' }
  if (session.user.role !== 'admin') return { success: false, error: 'Yetkisiz erişim' }

  try {
    // Aktif adımı var mı kontrol et
    const activeStep = await db.step.findFirst({
      where: { assignedTo: id, status: 'active' },
    })
    if (activeStep) {
      return { success: false, error: 'Aktif adımı olan işçi silinemez' }
    }

    await db.user.delete({ where: { id, role: 'worker' } })
    revalidatePath('/dashboard/admin/workers')
    return { success: true, data: undefined }
  } catch {
    return { success: false, error: 'İşçi silinemedi' }
  }
}
