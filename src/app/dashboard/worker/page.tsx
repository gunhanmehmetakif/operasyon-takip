import { auth } from '@/lib/auth'
import { redirect } from 'next/navigation'
import { getActiveStepsByWorker } from '@/lib/queries/steps'
import { ActiveStepCard } from '@/components/worker/ActiveStepCard'
import { WorkerDashboardRefresher } from '@/components/worker/WorkerDashboardRefresher'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Aktif Görevler — Operasyon Takip',
}

/** İşçi dashboard — aktif adım kartları */
export default async function WorkerDashboardPage() {
  const session = await auth()
  if (!session?.user) redirect('/login')

  const activeSteps = await getActiveStepsByWorker(session.user.id)

  return (
    <div>
      <WorkerDashboardRefresher />

      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Aktif Görevlerim</h1>
        <p className="text-gray-500 text-sm mt-1">
          {activeSteps.length > 0
            ? `${activeSteps.length} bekleyen görev`
            : 'Şu an aktif göreviniz yok'}
        </p>
      </div>

      {activeSteps.length === 0 ? (
        <EmptyState
          title="Aktif görev yok"
          description="Şu an sizde bekleyen bir adım bulunmuyor. Yeni bir adım size atandığında burada görünecek."
          icon={<span className="text-6xl">☕</span>}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {activeSteps.map((step) => (
            <ActiveStepCard key={step.id} step={step} />
          ))}
        </div>
      )}
    </div>
  )
}
