/**
 * Operasyon CRUD Zod şemaları
 */

import { z } from 'zod'

export const createOperationSchema = z.object({
  title: z
    .string()
    .min(1, 'Operasyon adı gereklidir')
    .min(3, 'Operasyon adı en az 3 karakter olmalıdır')
    .max(100, 'Operasyon adı en fazla 100 karakter olabilir'),
  description: z
    .string()
    .max(500, 'Açıklama en fazla 500 karakter olabilir')
    .optional()
    .or(z.literal('')),
  priority: z.enum(['low', 'medium', 'high', 'critical'], {
    required_error: 'Öncelik seçimi gereklidir',
  }),
})

export const updateOperationSchema = createOperationSchema.partial()

export type CreateOperationSchema = z.infer<typeof createOperationSchema>
export type UpdateOperationSchema = z.infer<typeof updateOperationSchema>
