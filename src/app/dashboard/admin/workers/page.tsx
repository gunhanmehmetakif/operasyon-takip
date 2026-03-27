import { getWorkers } from '@/lib/queries/workers'
import { EmptyState } from '@/components/ui/EmptyState'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'İşçiler — Operasyon Takip',
}

/** İşçi listesi sayfası */
export default async function WorkersPage() {
  const workers = await getWorkers()

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">İşçiler</h1>
          <p className="text-gray-500 text-sm mt-1">{workers.length} işçi kayıtlı</p>
        </div>
        <a
          href="/dashboard/admin/workers/new"
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          ➕ Yeni İşçi
        </a>
      </div>

      {workers.length === 0 ? (
        <EmptyState
          title="Henüz işçi yok"
          description="Sisteme işçi ekleyerek operasyon adımlarını atayabilirsiniz."
          icon={<span className="text-6xl">👷</span>}
          action={{ label: 'İşçi Ekle', href: '/dashboard/admin/workers/new' }}
        />
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-3">
                  İsim
                </th>
                <th scope="col" className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-3">
                  E-posta
                </th>
                <th scope="col" className="text-left text-xs font-semibold text-gray-500 uppercase px-6 py-3">
                  Kayıt Tarihi
                </th>
                <th scope="col" className="text-right text-xs font-semibold text-gray-500 uppercase px-6 py-3">
                  İşlemler
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {workers.map((worker) => (
                <tr key={worker.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center text-purple-700 font-semibold text-sm" aria-hidden="true">
                        {worker.name.charAt(0).toUpperCase()}
                      </div>
                      <span className="text-sm font-medium text-gray-900">{worker.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-gray-500">{worker.email}</td>
                  <td className="px-6 py-4 text-sm text-gray-400">
                    {new Intl.DateTimeFormat('tr-TR').format(new Date(worker.createdAt))}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <a
                      href={`/dashboard/admin/workers/${worker.id}/edit`}
                      className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Düzenle
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
