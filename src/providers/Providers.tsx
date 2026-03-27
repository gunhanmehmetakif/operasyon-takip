'use client'

/**
 * Tüm provider'ları saran wrapper bileşeni
 */

import { SessionProvider } from './SessionProvider'
import { Toaster } from 'react-hot-toast'
import type { ReactNode } from 'react'

type ProvidersProps = {
  children: ReactNode
}

/**
 * Root layout'ta kullanılan provider wrapper
 */
export function Providers({ children }: ProvidersProps) {
  return (
    <SessionProvider>
      {children}
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: '#fff',
            color: '#1a1a1a',
            borderRadius: '12px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            fontSize: '14px',
          },
          success: {
            iconTheme: { primary: '#22c55e', secondary: '#fff' },
          },
          error: {
            iconTheme: { primary: '#ef4444', secondary: '#fff' },
          },
        }}
      />
    </SessionProvider>
  )
}
