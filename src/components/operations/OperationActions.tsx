'use client'

/**
 * Operasyon başlatma/iptal butonu grubu
 */

import { useState } from 'react'
import toast from 'react-hot-toast'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/Button'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { startOperation, cancelOperation, deleteOperation } from '@/actions/operations'
import type { OperationStatus } from '@prisma/client'

type OperationActionsProps = {
  operationId: string
  status: OperationStatus
  stepCount: number
}

export function OperationActions({ operationId, status, stepCount }: OperationActionsProps) {
  const router = useRouter()
  const [confirmAction, setConfirmAction] = useState<'start' | 'cancel' | 'delete' | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  async function handleConfirm() {
    setIsLoading(true)
    let result

    if (confirmAction === 'start') {
      result = await startOperation(operationId)
    } else if (confirmAction === 'cancel') {
      result = await cancelOperation(operationId)
    } else if (confirmAction === 'delete') {
      result = await deleteOperation(operationId)
    }

    setIsLoading(false)
    setConfirmAction(null)

    if (result?.success) {
      if (confirmAction === 'delete') {
        toast.success('Operasyon silindi')
        router.push('/dashboard/admin/operations')
      } else if (confirmAction === 'start') {
        toast.success('Operasyon başlatıldı! 🚀')
      } else {
        toast.success('Operasyon iptal edildi')
      }
    } else {
      toast.error(result?.error ?? 'Bir hata oluştu')
    }
  }

  const dialogConfig = {
    start: {
      title: 'Operasyonu Başlat',
      description: 'Operasyonu başlatmak istediğinizden emin misiniz? İlk adım aktif hale gelecek.',
      confirmLabel: 'Evet, Başlat',
      variant: 'warning' as const,
    },
    cancel: {
      title: 'Operasyonu İptal Et',
      description: 'Devam eden operasyonu iptal etmek istediğinizden emin misiniz?',
      confirmLabel: 'Evet, İptal Et',
      variant: 'danger' as const,
    },
    delete: {
      title: 'Operasyonu Sil',
      description: 'Bu operasyonu kalıcı olarak silmek istediğinizden emin misiniz?',
      confirmLabel: 'Evet, Sil',
      variant: 'danger' as const,
    },
  }

  return (
    <>
      <div className="flex w-full flex-col gap-2 lg:w-auto lg:flex-row">
        {status === 'draft' && (
          <>
            <Button
              variant="primary"
              size="sm"
              className="min-h-11 w-full lg:min-h-0 lg:w-auto"
              onClick={() => setConfirmAction('start')}
              disabled={stepCount === 0}
              title={stepCount === 0 ? 'Önce adım ekleyin' : undefined}
            >
              🚀 Başlat
            </Button>
            <a className="w-full lg:w-auto" href={`/dashboard/admin/operations/${operationId}/edit`}>
              <Button variant="secondary" size="sm" className="min-h-11 w-full lg:min-h-0 lg:w-auto">
                ✏️ Düzenle
              </Button>
            </a>
            <Button
              variant="danger"
              size="sm"
              className="min-h-11 w-full lg:min-h-0 lg:w-auto"
              onClick={() => setConfirmAction('delete')}
            >
              🗑️ Sil
            </Button>
          </>
        )}

        {status === 'in_progress' && (
          <Button
            variant="danger"
            size="sm"
            className="min-h-11 w-full lg:min-h-0 lg:w-auto"
            onClick={() => setConfirmAction('cancel')}
          >
            ✕ İptal Et
          </Button>
        )}
      </div>

      <ConfirmDialog
        isOpen={confirmAction !== null}
        title={confirmAction ? dialogConfig[confirmAction].title : ''}
        description={confirmAction ? dialogConfig[confirmAction].description : ''}
        confirmLabel={confirmAction ? dialogConfig[confirmAction].confirmLabel : ''}
        variant={confirmAction ? dialogConfig[confirmAction].variant : 'danger'}
        isLoading={isLoading}
        onConfirm={handleConfirm}
        onCancel={() => setConfirmAction(null)}
      />
    </>
  )
}
