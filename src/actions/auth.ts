'use server'

/**
 * Auth server actions — giriş ve çıkış işlemleri
 */

import { signIn, signOut } from '@/lib/auth'
import { loginSchema } from '@/lib/validations/auth'
import { AuthError } from 'next-auth'
import type { ActionResult } from '@/types'

/**
 * Kullanıcı girişi
 */
export async function login(formData: FormData): Promise<ActionResult<void>> {
  const parsed = loginSchema.safeParse({
    email: formData.get('email'),
    password: formData.get('password'),
  })

  if (!parsed.success) {
    return {
      success: false,
      error: 'Geçersiz form verisi',
      fieldErrors: parsed.error.flatten().fieldErrors,
    }
  }

  try {
    await signIn('credentials', {
      email: parsed.data.email,
      password: parsed.data.password,
      redirect: false,
    })
    return { success: true, data: undefined }
  } catch (error) {
    if (error instanceof AuthError) {
      if (error.type === 'CredentialsSignin') {
        return { success: false, error: 'E-posta veya şifre hatalı' }
      }
    }
    return { success: false, error: 'Giriş yapılırken bir hata oluştu' }
  }
}

/**
 * Kullanıcı çıkışı
 */
export async function logout(): Promise<void> {
  await signOut({ redirectTo: '/login' })
}
