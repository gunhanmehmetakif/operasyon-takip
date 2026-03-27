import { LoginForm } from '@/components/auth/LoginForm'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Giriş Yap — Operasyon Takip',
}

/** Giriş sayfası */
export default function LoginPage() {
  return <LoginForm />
}
