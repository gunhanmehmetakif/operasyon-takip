/**
 * Login formu Zod şemaları
 */

import { z } from 'zod'

export const loginSchema = z.object({
  email: z
    .string()
    .min(1, 'E-posta gereklidir')
    .email('Geçerli bir e-posta adresi giriniz'),
  password: z
    .string()
    .min(1, 'Şifre gereklidir')
    .min(6, 'Şifre en az 6 karakter olmalıdır'),
})

export type LoginSchema = z.infer<typeof loginSchema>
