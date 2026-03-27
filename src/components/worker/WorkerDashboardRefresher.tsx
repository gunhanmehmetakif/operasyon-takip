'use client'

/**
 * İşçi dashboard'u için polling bileşeni
 * 30 saniyede bir veriyi yeniler, sekme aktive edildiğinde de refresh yapar
 */

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'

export function WorkerDashboardRefresher() {
  const router = useRouter()

  useEffect(() => {
    // 30 saniyede bir yenile
    const interval = setInterval(() => router.refresh(), 30_000)

    // Sekme görünür olduğunda yenile
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        router.refresh()
      }
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)

    return () => {
      clearInterval(interval)
      document.removeEventListener('visibilitychange', handleVisibilityChange)
    }
  }, [router])

  return null
}
