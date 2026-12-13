'use client'

/**
 * Operasyon oluşturma/düzenleme formu
 */

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import toast from 'react-hot-toast'
import { Input } from '@/components/ui/Input'
import { Select } from '@/components/ui/Select'
import { Textarea } from '@/components/ui/Textarea'
import { Button } from '@/components/ui/Button'
import { createOperation, updateOperation } from '@/actions/operations'
import { createOperationSchema, type CreateOperationSchema } from '@/lib/validations/operation'
import { PRIORITY_OPTIONS } from '@/constants'
import type { Operation } from '@prisma/client'

type OperationFormProps = {
  operation?: Operation
  mode: 'create' | 'edit'
}

/**
 * Operasyon oluşturma ve düzenleme formu
 */
export function OperationForm({ operation, mode }: OperationFormProps) {
  const router = useRouter()
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateOperationSchema>({
    resolver: zodResolver(createOperationSchema),
    defaultValues: {
      title: operation?.title ?? '',
      description: operation?.description ?? '',
      priority: operation?.priority ?? 'medium',
    },
  })

  async function onSubmit(data: CreateOperationSchema) {
    const formData = new FormData()
    formData.set('title', data.title)
    formData.set('description', data.description ?? '')
    formData.set('priority', data.priority)

    const result =
      mode === 'create'
        ? await createOperation(formData)
        : await updateOperation(operation!.id, formData)

    if (result.success) {
      toast.success(mode === 'create' ? 'Operasyon oluşturuldu!' : 'Operasyon güncellendi!')
      router.push(
        mode === 'create'
          ? `/dashboard/admin/operations/${(result.data as Operation).id}`
          : `/dashboard/admin/operations/${operation!.id}`
      )
    } else {
      toast.error(result.error)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Operasyon Adı"
        placeholder="Örn: Mobilya Üretim Hattı A-001"
        error={errors.title?.message}
        required
        {...register('title')}
      />

      <Textarea
        label="Açıklama"
        placeholder="Operasyon hakkında kısa bir açıklama (isteğe bağlı)"
        hint="En fazla 500 karakter"
        error={errors.description?.message}
        {...register('description')}
      />

      <Select
        label="Öncelik"
        options={PRIORITY_OPTIONS.map((o) => ({ value: o.value, label: o.label }))}
        error={errors.priority?.message}
        required
        {...register('priority')}
      />

      <div className="flex flex-col gap-3 pt-2 lg:flex-row">
        <Button
          type="button"
          variant="secondary"
          onClick={() => router.back()}
          disabled={isSubmitting}
          className="min-h-11 w-full lg:min-h-0 lg:w-auto"
        >
          İptal
        </Button>
        <Button type="submit" isLoading={isSubmitting} className="min-h-11 w-full lg:min-h-0 lg:w-auto">
          {mode === 'create' ? 'Operasyon Oluştur' : 'Değişiklikleri Kaydet'}
        </Button>
      </div>
    </form>
  )
}
