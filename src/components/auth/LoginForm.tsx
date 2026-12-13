'use client'

/**
 * Giriş formu bileşeni
 */

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import toast from 'react-hot-toast'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { loginSchema, type LoginSchema } from '@/lib/validations/auth'
import { useState } from 'react'

/**
 * Email ve şifre ile giriş formu
 */
export function LoginForm() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginSchema>({
    resolver: zodResolver(loginSchema),
  })

  async function onSubmit(data: LoginSchema) {
    setIsLoading(true)
    try {
      const result = await signIn('credentials', {
        email: data.email,
        password: data.password,
        redirect: false,
      })

      if (result?.error) {
        toast.error('E-posta veya şifre hatalı')
        return
      }

      // Rol bazlı yönlendirme için session'ı bekle
      const res = await fetch('/api/auth/session')
      const session = await res.json()
      const role = session?.user?.role

      toast.success('Giriş başarılı!')
      router.push(role === 'admin' ? '/dashboard/admin' : '/dashboard/worker')
      router.refresh()
    } catch {
      toast.error('Bir hata oluştu. Lütfen tekrar deneyin.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-gray-100 p-4">
      <div className="w-full max-w-md">
        {/* Başlık */}
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">⚙️</div>
          <h1 className="text-3xl font-bold text-gray-900">Operasyon Takip</h1>
          <p className="text-gray-500 mt-2 text-sm">İş süreçlerinizi kolayca yönetin</p>
        </div>

        {/* Form kartı */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">Hesabınıza Giriş Yapın</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
            <Input
              label="E-posta"
              type="email"
              placeholder="ornek@sirket.com"
              autoComplete="email"
              error={errors.email?.message}
              required
              {...register('email')}
            />

            <Input
              label="Şifre"
              type="password"
              placeholder="••••••••"
              autoComplete="current-password"
              error={errors.password?.message}
              required
              {...register('password')}
            />

            <Button
              type="submit"
              className="w-full mt-6"
              size="lg"
              isLoading={isLoading}
            >
              {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
            </Button>
          </form>

          {/* Demo bilgisi */}
          {process.env.NEXT_PUBLIC_DEMO_MODE === 'true' && (
            <div className="mt-6 p-3 bg-blue-50 rounded-lg border border-blue-100">
              <p className="text-xs text-blue-700 font-medium mb-1">Demo Hesapları</p>
              <p className="text-xs text-blue-600">Yönetici: admin@example.com / admin123</p>
              <p className="text-xs text-blue-600">İşçi: worker1@example.com / worker123</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
