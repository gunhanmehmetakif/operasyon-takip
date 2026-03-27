import { Spinner } from '@/components/ui/Spinner'

export default function WorkerDashboardLoading() {
  return (
    <div className="flex items-center justify-center min-h-64">
      <Spinner size="lg" />
    </div>
  )
}
