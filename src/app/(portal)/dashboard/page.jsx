'use client'

import { useSession } from 'next-auth/react'
import { ShoppingCart, DollarSign, FileText, CreditCard } from 'lucide-react'
import KpiCard from '@/components/dashboard/kpi-card'
import RevenueChart from '@/components/dashboard/revenue-chart'
import RecentActivity from '@/components/dashboard/recent-activity'
import { MOCK_DASHBOARD_STATS } from '@/lib/mock-data/user'
import { MOCK_BI } from '@/lib/mock-data/bi'

export default function DashboardPage() {
  const { data: session } = useSession()
  const firstName = session?.user?.name?.split(' ')[0] ?? 'there'
  const stats = MOCK_DASHBOARD_STATS
  const recentOrders = MOCK_BI.Palooza2USubscriptionOrder

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Hi, {firstName}!</h1>
        <p className="text-sm text-gray-500 mt-0.5">Here&apos;s your business overview for today.</p>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KpiCard
          label="Total Orders"
          value={stats.totalOrders}
          trend={8}
          icon={ShoppingCart}
        />
        <KpiCard
          label="Revenue (MTD)"
          value={`$${stats.revenueMtd.toLocaleString()}`}
          trend={12}
          icon={DollarSign}
        />
        <KpiCard
          label="Open Quotes"
          value={stats.openQuotes}
          trend={-2}
          icon={FileText}
        />
        <KpiCard
          label="Active Subscriptions"
          value={stats.activeSubscriptions}
          trend={5}
          icon={CreditCard}
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <RevenueChart data={stats.revenueMonthly} />
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">Order Status Breakdown</h3>
          <div className="space-y-3">
            {stats.orderStatusBreakdown.map(({ status, count }) => {
              const pct = Math.round((count / stats.totalOrders) * 100)
              return (
                <div key={status}>
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>{status.replace(/_/g, ' ')}</span>
                    <span className="font-medium text-gray-700">{count}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, backgroundColor: 'var(--primary-default)' }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <RecentActivity items={recentOrders} />
    </div>
  )
}
