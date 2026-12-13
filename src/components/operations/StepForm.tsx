'use client'

/**
 * Adım ekleme/düzenleme formu
 */

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { createStep } from '@/actions/steps'
import { createStepSchema, type CreateStepSchema } from '@/lib/validations/step'
import type { User } from '@prisma/client'

type StepFormProps = {
  operationId: string
  workers: Pick<User, 'id' | 'name'>[]
  onSuccess?: () => void
  onCancel?: () => void
}

/**
 * Operasyona adım ekleme formu
 */
export function StepForm({ operationId, workers, onSuccess, onCancel }: StepFormProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Omit<CreateStepSchema, 'order'>>({
    resolver: zodResolver(createStepSchema.omit({ order: true })),
  })

  async function onSubmit(data: Omit<CreateStepSchema, 'order'>) {
    const formData = new FormData()
    formData.set('title', data.title)
    formData.set('description', data.description ?? '')
    formData.set('assignedTo', data.assignedTo)

    const result = await createStep(operationId, formData)

    if (result.success) {
      toast.success('Adım eklendi!')
      reset()
      onSuccess?.()
    } else {
      toast.error(result.error)
    }
  }

  const workerOptions = workers.map((w) => ({ value: w.id, label: w.name }))

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 p-4 bg-gray-50 rounded-xl border border-gray-200" noValidate>
      <h4 className="font-semibold text-gray-900 text-sm">Yeni Adım Ekle</h4>

      <Input
        label="Adım Adı"
        placeholder="Örn: Hammadde Kesim"
        error={errors.title?.message}
        required
        {...register('title')}
      />

      <Textarea
        label="Açıklama"
        placeholder="Adım hakkında detaylar (isteğe bağlı)"
        error={errors.description?.message}
        {...register('description')}
      />

      <Select
        label="Atanan İşçi"
        options={workerOptions}
        placeholder="İşçi seçin..."
        error={errors.assignedTo?.message}
        required
        {...register('assignedTo')}
      />

      <div className="flex flex-col gap-2 lg:flex-row">
        {onCancel && (
          <Button type="button" variant="ghost" size="sm" onClick={onCancel} className="min-h-11 w-full lg:min-h-0 lg:w-auto">
            İptal
          </Button>
        )}
        <Button type="submit" size="sm" isLoading={isSubmitting} className="min-h-11 w-full lg:min-h-0 lg:w-auto">
          Adım Ekle
        </Button>
      </div>
    </form>
  )
}
