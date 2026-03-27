/**
 * TypeScript tip tanımları — Operasyon Takip Sistemi
 */

import type { User, Operation, Step, Role, Priority, OperationStatus, StepStatus } from '@prisma/client'

// Prisma tip re-export'ları
export type { User, Operation, Step, Role, Priority, OperationStatus, StepStatus }

// İlişkili operasyon tipi (adımlar ve oluşturucu dahil)
export type OperationWithDetails = Operation & {
  steps: StepWithAssignee[]
  creator: Pick<User, 'id' | 'name' | 'email'>
}

// İlişkili adım tipi (atanan işçi dahil)
export type StepWithAssignee = Step & {
  assignee: Pick<User, 'id' | 'name' | 'email'>
  completer?: Pick<User, 'id' | 'name' | 'email'> | null
}

// İşçi için aktif adım (operasyon bilgisi dahil)
export type ActiveStepWithOperation = Step & {
  operation: Pick<Operation, 'id' | 'title' | 'priority'>
  assignee: Pick<User, 'id' | 'name'>
}

// İşçi için tamamlanmış adım (operasyon bilgisi dahil)
export type CompletedStepWithOperation = Step & {
  operation: Pick<Operation, 'id' | 'title' | 'priority'>
  assignee: Pick<User, 'id' | 'name'>
}

// Dashboard istatistikleri
export type DashboardStats = {
  totalOperations: number
  activeOperations: number
  completedOperations: number
  totalWorkers: number
  pendingSteps: number
}

// Server Action dönüş tipi — her action bu tipi döndürmeli
export type ActionResult<T = void> =
  | { success: true; data: T }
  | { success: false; error: string; fieldErrors?: Record<string, string[]> }

// NextAuth session kullanıcı tipi
export type SessionUser = {
  id: string
  name: string
  email: string
  role: Role
}

// Form veri tipleri
export type LoginFormData = {
  email: string
  password: string
}

export type CreateOperationFormData = {
  title: string
  description?: string
  priority: Priority
}

export type UpdateOperationFormData = Partial<CreateOperationFormData>

export type CreateStepFormData = {
  title: string
  description?: string
  assignedTo: string
  order: number
}

export type UpdateStepFormData = Partial<Omit<CreateStepFormData, 'order'>>

export type CreateWorkerFormData = {
  name: string
  email: string
  password: string
}

export type UpdateWorkerFormData = {
  name: string
  email: string
  password?: string
}
