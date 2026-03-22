import { TrendingUp, TrendingDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

/**
 * @param {{ label: string, value: string|number, trend?: number, icon: React.ElementType }} props
 */
export default function KpiCard({ label, value, trend, icon: Icon }) {
  const positive = trend >= 0

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5 space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-500">{label}</p>
        {Icon && (
          <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light-1)' }}>
            <Icon size={17} style={{ color: 'var(--primary-default)' }} />
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-gray-900">{value}</p>
      {trend !== undefined && (
        <div className={cn('flex items-center gap-1 text-xs font-medium', positive ? 'text-green-600' : 'text-red-600')}>
          {positive ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
          <span>{Math.abs(trend)}% vs last month</span>
        </div>
      )}
    </div>
  )
}
