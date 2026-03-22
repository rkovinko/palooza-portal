import Link from 'next/link'
import StatusBadge from '@/components/shared/status-badge'
import DateDisplay from '@/components/shared/date-display'

/**
 * @param {{ items: Array }} props
 */
export default function RecentActivity({ items = [] }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-semibold text-gray-700">Recent Subscription Orders</h3>
        <Link href="/subscription-orders" className="text-xs text-blue-600 hover:underline">
          View all
        </Link>
      </div>
      <div className="space-y-2">
        {items.slice(0, 5).map((item) => (
          <Link
            key={item.biId}
            href={`/subscription-orders/${item.biId}`}
            className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-gray-50 transition-colors group"
          >
            <div className="min-w-0">
              <p className="text-sm font-medium text-gray-800 truncate group-hover:text-blue-700">
                {item.biName}
              </p>
              <p className="text-xs text-gray-400 font-mono">{item.biId}</p>
            </div>
            <div className="flex items-center gap-3 flex-shrink-0 ml-3">
              <StatusBadge status={item.biStatus} />
              <DateDisplay value={item.biCreatedAt} className="text-xs text-gray-400" />
            </div>
          </Link>
        ))}
        {items.length === 0 && (
          <p className="text-sm text-gray-400 text-center py-4">No recent activity</p>
        )}
      </div>
    </div>
  )
}
