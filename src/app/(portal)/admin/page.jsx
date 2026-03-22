import Link from 'next/link'
import { Palette, Settings } from 'lucide-react'

export default function AdminPage() {
  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Admin</h1>
        <p className="mt-1 text-sm text-gray-500">Portal configuration and settings</p>
      </div>

      <div className="grid gap-4">
        <Link
          href="/admin/theme"
          className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 hover:border-blue-200 transition-colors group"
        >
          <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: 'var(--primary-light-1)' }}>
            <Palette size={18} style={{ color: 'var(--primary-default)' }} />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900 group-hover:text-blue-700">Theme Configuration</p>
            <p className="text-xs text-gray-500">Customize colors, fonts, logo, and portal branding</p>
          </div>
        </Link>

        <div className="flex items-center gap-4 bg-white rounded-xl border border-gray-200 p-5 opacity-50 cursor-not-allowed">
          <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
            <Settings size={18} className="text-gray-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">General Settings</p>
            <p className="text-xs text-gray-500">Coming soon</p>
          </div>
        </div>
      </div>
    </div>
  )
}
