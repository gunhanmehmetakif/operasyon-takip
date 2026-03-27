/**
 * İşçi CRUD Zod şemaları
 */

import { z } from 'zod'

export const createWorkerSchema = z.object({
  name: z
    .string()
    .min(1, 'Ad soyad gereklidir')
    .min(2, 'Ad soyad en az 2 karakter olmalıdır')
    .max(50, 'Ad soyad en fazla 50 karakter olabilir'),
  email: z
    .string()
    .min(1, 'E-posta gereklidir')
    .email('Geçerli bir e-posta adresi giriniz'),
  password: z
    .string()
    .min(1, 'Şifre gereklidir')
    .min(6, 'Şifre en az 6 karakter olmalıdır')
    .max(50, 'Şifre en fazla 50 karakter olabilir'),
})

export const updateWorkerSchema = z.object({
  name: z
    .string()
    .min(1, 'Ad soyad gereklidir')
    .min(2, 'Ad soyad en az 2 karakter olmalıdır')
    .max(50, 'Ad soyad en fazla 50 karakter olabilir'),
  email: z
    .string()
    .min(1, 'E-posta gereklidir')
    .email('Geçerli bir e-posta adresi giriniz'),
  password: z
    .string()
    .min(6, 'Şifre en az 6 karakter olmalıdır')
    .max(50, 'Şifre en fazla 50 karakter olabilir')
    .optional()
    .or(z.literal('')),
})

export type CreateWorkerSchema = z.infer<typeof createWorkerSchema>
export type UpdateWorkerSchema = z.infer<typeof updateWorkerSchema>
