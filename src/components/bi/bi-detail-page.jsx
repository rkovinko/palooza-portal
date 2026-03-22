'use client'

import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useBiDetail } from '@/hooks/use-bi-detail'
import StatusBadge from '@/components/shared/status-badge'
import MoneyDisplay from '@/components/shared/money-display'
import DateDisplay from '@/components/shared/date-display'
import { CardSkeleton } from '@/components/shared/loading-skeleton'

/**
 * @param {{ config: import('@/lib/bi-types.config').BI_TYPES[0], biId: string }} props
 */
export default function BiDetailPage({ config, biId }) {
  const { data, isLoading, error } = useBiDetail(config, biId)

  if (isLoading) {
    return (
      <div className="space-y-4">
        <CardSkeleton />
        <CardSkeleton />
      </div>
    )
  }

  if (error) {
    return (
      <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
        Failed to load details: {error.message}
      </div>
    )
  }

  if (!data) {
    return (
      <div className="rounded-xl border border-gray-200 p-6 text-sm text-gray-500 text-center">
        Record not found
      </div>
    )
  }

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back */}
      <Link
        href={`/${config.slug}`}
        className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors"
      >
        <ArrowLeft size={15} />
        Back to {config.label}
      </Link>

      {/* Header card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs text-gray-400 font-mono mb-1">{data.biId}</p>
            <h1 className="text-xl font-semibold text-gray-900">{data.biName ?? '—'}</h1>
            {data.biDescription && (
              <p className="mt-1 text-sm text-gray-500">{data.biDescription}</p>
            )}
          </div>
          {config.hasStatus && <StatusBadge status={data.biStatus} />}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-100">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Created</p>
            <DateDisplay value={data.biCreatedAt} className="text-sm font-medium text-gray-700" />
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Completed</p>
            <DateDisplay value={data.biCompletedAt} className="text-sm font-medium text-gray-700" />
          </div>
          {data.biConfigurationStateResult && (
            <div>
              <p className="text-xs text-gray-400 mb-0.5">State</p>
              <p className="text-sm font-medium text-gray-700">{data.biConfigurationStateResult}</p>
            </div>
          )}
        </div>
      </div>

      {/* Price summary */}
      {config.isPriceable && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Price Summary</h2>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between font-semibold text-gray-900">
              <span>Total</span>
              <MoneyDisplay value={data.pricPrice} />
            </div>
          </div>
        </div>
      )}

      {/* Line items */}
      {config.hasLineItems && data.hiConsistsOf?.edges?.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="text-sm font-semibold text-gray-700 mb-4">Line Items</h2>
          <table className="min-w-full text-sm divide-y divide-gray-100">
            <thead>
              <tr className="text-xs text-gray-400 uppercase">
                <th className="pb-2 text-left">ID</th>
                <th className="pb-2 text-left">Name</th>
                <th className="pb-2 text-right">Qty</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.hiConsistsOf.edges.map(({ node }) => (
                <tr key={node.biiId}>
                  <td className="py-2 font-mono text-xs text-gray-400">{node.biiId}</td>
                  <td className="py-2 text-gray-700">{node.biiName}</td>
                  <td className="py-2 text-right text-gray-700">
                    {node.biiQuantity?.quQuantity ?? '—'}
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
