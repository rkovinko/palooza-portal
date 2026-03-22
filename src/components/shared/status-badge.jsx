import { cn } from '@/lib/utils/cn'

const STATUS_STYLES = {
  Placed: 'bg-blue-100 text-blue-700',
  Processing: 'bg-yellow-100 text-yellow-700',
  In_Cart: 'bg-gray-100 text-gray-600',
  Failed: 'bg-red-100 text-red-700',
  Paid: 'bg-green-100 text-green-700',
  Unpaid: 'bg-orange-100 text-orange-700',
  Generate_Partner_Commission: 'bg-purple-100 text-purple-700',
  Active: 'bg-green-100 text-green-700',
  Completed: 'bg-green-100 text-green-700',
  Cancelled: 'bg-red-100 text-red-700',
  Draft: 'bg-gray-100 text-gray-600',
}

/**
 * @param {{ status: string|null|undefined, className?: string }} props
 */
export default function StatusBadge({ status, className }) {
  if (!status) return <span className="text-gray-400 text-xs">—</span>
  const label = status.replace(/_/g, ' ')
  return (
    <span
      className={cn(
        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
        STATUS_STYLES[status] ?? 'bg-gray-100 text-gray-700',
        className
      )}
    >
      {label}
    </span>
  )
}
