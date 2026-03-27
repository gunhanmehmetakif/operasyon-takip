/**
 * Adım CRUD Zod şemaları
 */

import { z } from 'zod'

export const createStepSchema = z.object({
  title: z
    .string()
    .min(1, 'Adım adı gereklidir')
    .min(2, 'Adım adı en az 2 karakter olmalıdır')
    .max(100, 'Adım adı en fazla 100 karakter olabilir'),
  description: z
    .string()
    .max(500, 'Açıklama en fazla 500 karakter olabilir')
    .optional()
    .or(z.literal('')),
  assignedTo: z
    .string()
    .min(1, 'Atanan işçi seçimi gereklidir'),
  order: z
    .number()
    .int()
    .positive('Sıra numarası pozitif olmalıdır'),
})

export const updateStepSchema = createStepSchema.omit({ order: true }).partial()

export type CreateStepSchema = z.infer<typeof createStepSchema>
export type UpdateStepSchema = z.infer<typeof updateStepSchema>
