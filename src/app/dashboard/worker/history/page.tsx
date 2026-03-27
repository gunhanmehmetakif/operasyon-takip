import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getCompletedStepsByWorker } from '@/lib/queries/steps'
import { CompletedStepCard } from '@/components/worker/CompletedStepCard'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Geçmiş — Operasyon Takip',
}

/** İşçi geçmiş sayfası — tamamlanan adımlar */
export default async function WorkerHistoryPage() {
  const session = await auth()
  if (!session?.user) redirect('/login')

  const completedSteps = await getCompletedStepsByWorker(session.user.id)

  return (
    <div>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Tamamlanan Adımlar</h1>
        <p className="text-gray-500 text-sm mt-1">
          Toplam {completedSteps.length} adım tamamladınız
        </p>
      </div>

      {completedSteps.length === 0 ? (
        <EmptyState
          title="Henüz tamamlanan adım yok"
          description="Görevleri tamamladıkça burada listelenecek."
          icon={<span className="text-6xl">📋</span>}
        />
      ) : (
        <div className="space-y-3">
          {completedSteps.map((step) => (
            <CompletedStepCard key={step.id} step={step} />
          ))}
        </div>
      )}
    </div>
  )
}
