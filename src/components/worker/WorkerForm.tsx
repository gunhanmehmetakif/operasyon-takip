'use client'

/**
 * İşçi oluşturma/düzenleme formu
 */

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { createWorker, updateWorker } from '@/actions/workers'
import { createWorkerSchema, updateWorkerSchema, type CreateWorkerSchema, type UpdateWorkerSchema } from '@/lib/validations/worker'
import toast from 'react-hot-toast'
import type { User } from '@prisma/client'

type WorkerFormProps = {
  worker?: Omit<User, 'password'>
  mode: 'create' | 'edit'
}

export function WorkerForm({ worker, mode }: WorkerFormProps) {
  const schema = mode === 'create' ? createWorkerSchema : updateWorkerSchema
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateWorkerSchema | UpdateWorkerSchema>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: worker?.name ?? '',
      email: worker?.email ?? '',
      password: '',
    },
  })

  async function onSubmit(data: CreateWorkerSchema | UpdateWorkerSchema) {
    const formData = new FormData()
    formData.set('name', data.name)
    formData.set('email', data.email)
    if (data.password) formData.set('password', data.password)

    const result =
      mode === 'create'
        ? await createWorker(formData)
        : await updateWorker(worker!.id, formData)

    if (!result.success) {
      toast.error(result.error)
    }
    // Başarılı olursa zaten redirect yapılıyor (actions/workers.ts)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <Input
        label="Ad Soyad"
        placeholder="Ahmet Yılmaz"
        error={errors.name?.message}
        required
        {...register('name')}
      />
      <Input
        label="E-posta"
        type="email"
        placeholder="ahmet@sirket.com"
        error={errors.email?.message}
        required
        {...register('email')}
      />
      <Input
        label={mode === 'create' ? 'Şifre' : 'Şifre (değiştirmek için doldurun)'}
        type="password"
        placeholder="••••••••"
        error={errors.password?.message}
        required={mode === 'create'}
        {...register('password')}
      />
      <div className="flex gap-3 pt-2">
        <a href="/dashboard/admin/workers">
          <Button type="button" variant="secondary" disabled={isSubmitting}>
            İptal
          </Button>
        </a>
        <Button type="submit" isLoading={isSubmitting}>
          {mode === 'create' ? 'İşçi Ekle' : 'Değişiklikleri Kaydet'}
        </Button>
      </div>
    </form>
  )
}
