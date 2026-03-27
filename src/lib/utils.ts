/**
 * Genel yardımcı fonksiyonlar
 */

import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

/**
 * Tailwind CSS class'larını birleştirir ve çakışmaları çözer
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}

/**
 * Tarihi Türkçe biçimde formatlar
 */
export function formatDate(date: Date | string | null): string {
  if (!date) return '–'
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date(date))
}

/**
 * Tarih ve saati Türkçe biçimde formatlar
 */
export function formatDateTime(date: Date | string | null): string {
  if (!date) return '–'
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

/**
 * Göreli zaman gösterir (örn: "3 saat önce")
 */
export function formatRelativeTime(date: Date | string | null): string {
  if (!date) return '–'
  const now = new Date()
  const target = new Date(date)
  const diffMs = now.getTime() - target.getTime()
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMins / 60)
  const diffDays = Math.floor(diffHours / 24)

  if (diffMins < 1) return 'Az önce'
  if (diffMins < 60) return `${diffMins} dakika önce`
  if (diffHours < 24) return `${diffHours} saat önce`
  if (diffDays < 7) return `${diffDays} gün önce`
  return formatDate(date)
}

/**
 * Metni belirtilen uzunlukta kırpar
 */
export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return `${text.slice(0, maxLength)}...`
}

/**
 * İlerleme yüzdesi hesaplar (tamamlanan adımlar / toplam adımlar)
 */
export function calculateProgress(total: number, completed: number): number {
  if (total === 0) return 0
  return Math.round((completed / total) * 100)
}
