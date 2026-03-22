'use client'

import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { useBiList } from '@/hooks/use-bi-list'
import DataTable from '@/components/data/data-table'
import SearchInput from '@/components/data/search-input'
import StatusBadge from '@/components/shared/status-badge'
import MoneyDisplay from '@/components/shared/money-display'
import DateDisplay from '@/components/shared/date-display'
import { TableSkeleton } from '@/components/shared/loading-skeleton'

/**
 * @param {{ config: import('@/lib/bi-types.config').BI_TYPES[0] }} props
 */
export default function BiListPage({ config }) {
  const router = useRouter()
  const [search, setSearch] = useState('')
  const [status, setStatus] = useState('')

  const { data, isLoading, error } = useBiList(config, { search, status })

  const columns = [
    { key: 'biId', label: 'ID', sortable: true },
    { key: 'biName', label: 'Name', sortable: true },
    {
      key: 'biCreatedAt',
      label: 'Created',
      sortable: true,
      render: (row) => <DateDisplay value={row.biCreatedAt} />,
    },
    ...(config.hasStatus
      ? [
          {
            key: 'biStatus',
            label: 'Status',
            render: (row) => <StatusBadge status={row.biStatus} />,
          },
        ]
      : []),
    ...(config.isPriceable
      ? [
          {
            key: 'pricPrice',
            label: 'Total',
            render: (row) => <MoneyDisplay value={row.pricPrice} className="font-medium" />,
          },
        ]
      : []),
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">{config.label}</h1>
          {config.description && (
            <p className="mt-1 text-sm text-gray-500">{config.description}</p>
          )}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-3">
        <SearchInput
          value={search}
          onChange={setSearch}
          placeholder={`Search ${config.label.toLowerCase()}...`}
        />

        {config.hasStatus && config.statusValues.length > 0 && (
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All statuses</option>
            {config.statusValues.map((s) => (
              <option key={s} value={s}>
                {s.replace(/_/g, ' ')}
              </option>
            ))}
          </select>
        )}
      </div>

      {/* Table */}
      {isLoading ? (
        <TableSkeleton rows={6} cols={columns.length} />
      ) : error ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-sm text-red-700">
          Failed to load {config.label.toLowerCase()}: {error.message}
        </div>
      ) : (
        <DataTable
          columns={columns}
          data={data?.items ?? []}
          onRowClick={(row) => router.push(`/${config.slug}/${row.biId}`)}
        />
      )}
    </div>
  )
}
