'use client'

/**
 * İşçi ekranındaki aktif adım kartı — büyük ve dikkat çekici
 */

import { useState } from 'react'
import toast from 'react-hot-toast'
import { Button } from '@/components/ui/Button'
import { PriorityBadge } from '@/components/operations/PriorityBadge'
import { ConfirmDialog } from '@/components/ui/ConfirmDialog'
import { completeStep } from '@/actions/steps'
import { cn } from '@/lib/utils'
import { PRIORITY_BORDER_COLORS } from '@/constants'
import type { ActiveStepWithOperation } from '@/types'

type ActiveStepCardProps = {
  step: ActiveStepWithOperation
}

/**
 * İşçinin aktif görev kartı — operasyon adı, adım bilgisi ve tamamlama butonu
 */
export function ActiveStepCard({ step }: ActiveStepCardProps) {
  const [showConfirm, setShowConfirm] = useState(false)
  const [isCompleting, setIsCompleting] = useState(false)

  async function handleComplete() {
    setIsCompleting(true)
    const result = await completeStep(step.id)
    setIsCompleting(false)
    setShowConfirm(false)

    if (result.success) {
      toast.success('Adım tamamlandı! 🎉')
    } else {
      toast.error(result.error)
    }
  }

  return (
    <>
      <article
        className={cn(
          'bg-white rounded-2xl border-l-4 border border-gray-200 p-6 shadow-sm',
          'hover:shadow-md transition-shadow duration-200',
          PRIORITY_BORDER_COLORS[step.operation.priority]
        )}
        aria-label={`Aktif görev: ${step.title}`}
      >
        {/* Operasyon başlığı */}
        <div className="flex items-center gap-2 mb-3">
          <PriorityBadge priority={step.operation.priority} />
          <span className="text-xs text-gray-500 truncate">
            {step.operation.title}
          </span>
        </div>

        {/* Adım başlığı */}
        <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>

        {/* Adım açıklaması */}
        {step.description && (
          <p className="text-sm text-gray-600 mb-5 leading-relaxed">{step.description}</p>
        )}

        {/* Tamamla butonu */}
        <Button
          variant="primary"
          size="lg"
          onClick={() => setShowConfirm(true)}
          className="w-full"
          aria-label={`"${step.title}" adımını tamamla`}
        >
          ✅ Adımı Tamamla
        </Button>
      </article>

      {/* Onay diyaloğu */}
      <ConfirmDialog
        isOpen={showConfirm}
        title="Adımı Tamamla"
        description={`"${step.title}" adımını tamamlamak istediğinizden emin misiniz? Bu işlem geri alınamaz.`}
        confirmLabel="Evet, Tamamla"
        cancelLabel="Vazgeç"
        variant="warning"
        isLoading={isCompleting}
        onConfirm={handleComplete}
        onCancel={() => setShowConfirm(false)}
      />
    </>
  )
}
