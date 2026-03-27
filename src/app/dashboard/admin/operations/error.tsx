'use client'

import { useEffect } from 'react'
import { Button } from '@/components/ui/Button'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function OperationsError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error('Operasyon listesi hatası:', error)
  }, [error])

  return (
    <div className="flex flex-col items-center justify-center min-h-64 gap-4">
      <p className="text-gray-600">Operasyonlar yüklenirken bir hata oluştu.</p>
      <Button onClick={reset} variant="secondary">
        Tekrar Dene
      </Button>
    </div>
  )
}
