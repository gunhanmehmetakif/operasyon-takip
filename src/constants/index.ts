/**
 * Sabit değerler — renk eşlemeleri, etiketler, enum sabitleri
 */

import type { Priority, OperationStatus, StepStatus, Role } from '@prisma/client'

// Öncelik renkleri (Tailwind class'ları)
export const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-700 border-gray-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-orange-100 text-orange-700 border-orange-200',
  critical: 'bg-red-100 text-red-700 border-red-200',
} satisfies Record<Priority, string>

// Öncelik sidebar renkleri (sol kenar çizgisi)
export const PRIORITY_BORDER_COLORS = {
  low: 'border-l-gray-400',
  medium: 'border-l-yellow-400',
  high: 'border-l-orange-500',
  critical: 'border-l-red-600',
} satisfies Record<Priority, string>

// Öncelik Türkçe etiketleri
export const PRIORITY_LABELS = {
  low: 'Düşük',
  medium: 'Orta',
  high: 'Yüksek',
  critical: 'Kritik',
} satisfies Record<Priority, string>

// Operasyon durumu renkleri
export const OPERATION_STATUS_COLORS = {
  draft: 'bg-gray-100 text-gray-600 border-gray-200',
  in_progress: 'bg-blue-100 text-blue-700 border-blue-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
  cancelled: 'bg-red-100 text-red-600 border-red-200',
} satisfies Record<OperationStatus, string>

// Operasyon durumu Türkçe etiketleri
export const OPERATION_STATUS_LABELS = {
  draft: 'Taslak',
  in_progress: 'Devam Ediyor',
  completed: 'Tamamlandı',
  cancelled: 'İptal Edildi',
} satisfies Record<OperationStatus, string>

// Adım durumu renkleri
export const STEP_STATUS_COLORS = {
  pending: 'bg-gray-100 text-gray-500 border-gray-200',
  active: 'bg-blue-100 text-blue-700 border-blue-200',
  completed: 'bg-green-100 text-green-700 border-green-200',
} satisfies Record<StepStatus, string>

// Adım durumu Türkçe etiketleri
export const STEP_STATUS_LABELS = {
  pending: 'Bekliyor',
  active: 'Aktif',
  completed: 'Tamamlandı',
} satisfies Record<StepStatus, string>

// Kullanıcı rolü etiketleri
export const ROLE_LABELS = {
  admin: 'Yönetici',
  worker: 'İşçi',
} satisfies Record<Role, string>

// Öncelik seçenekleri (form select için)
export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Düşük' },
  { value: 'medium', label: 'Orta' },
  { value: 'high', label: 'Yüksek' },
  { value: 'critical', label: 'Kritik' },
] as const

// Operasyon durum seçenekleri (filtre için)
export const OPERATION_STATUS_OPTIONS = [
  { value: 'draft', label: 'Taslak' },
  { value: 'in_progress', label: 'Devam Ediyor' },
  { value: 'completed', label: 'Tamamlandı' },
  { value: 'cancelled', label: 'İptal Edildi' },
] as const

// Route sabitleri
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  ADMIN_DASHBOARD: '/dashboard/admin',
  ADMIN_OPERATIONS: '/dashboard/admin/operations',
  ADMIN_NEW_OPERATION: '/dashboard/admin/operations/new',
  ADMIN_WORKERS: '/dashboard/admin/workers',
  ADMIN_NEW_WORKER: '/dashboard/admin/workers/new',
  WORKER_DASHBOARD: '/dashboard/worker',
  WORKER_HISTORY: '/dashboard/worker/history',
} as const
