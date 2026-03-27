'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { ROUTES } from '@/constants'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function OperationDetailError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Operasyon detay hatası:', error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-64 gap-4">
      <p className="text-gray-600">Operasyon yüklenirken bir hata oluştu.</p>
      <div className="flex gap-3">
        <Button onClick={reset} variant="secondary">
          Tekrar Dene
        </Button>
        <Link href={ROUTES.ADMIN_OPERATIONS}>
          <Button variant="ghost">Listeye Dön</Button>
        </Link>
      </div>
    </div>
  )
}
