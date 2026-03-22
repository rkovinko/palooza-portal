'use client'

import { useSession } from 'next-auth/react'
import { ExternalLink } from 'lucide-react'

export default function AccountPage() {
  const { data: session } = useSession()
  const user = session?.user
  const authUrl = process.env.NEXT_PUBLIC_AUTH_URL
  const realm = process.env.NEXT_PUBLIC_REALM
  const keycloakAccountUrl = authUrl && realm ? `${authUrl}/realms/${realm}/account` : null

  const initials = user?.name
    ? user.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()
    : 'U'

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="text-xl font-semibold text-gray-900">Account</h1>
        <p className="mt-1 text-sm text-gray-500">Your profile and preferences</p>
      </div>

      {/* Profile card */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Profile</h2>
        <div className="flex items-center gap-4">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white text-lg font-bold flex-shrink-0"
            style={{ backgroundColor: 'var(--primary-default)' }}
          >
            {initials}
          </div>
          <div>
            <p className="font-semibold text-gray-900">{user?.name ?? '—'}</p>
            <p className="text-sm text-gray-500">{user?.email ?? '—'}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100 text-sm">
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Name</p>
            <p className="text-gray-700">{user?.name ?? '—'}</p>
          </div>
          <div>
            <p className="text-xs text-gray-400 mb-0.5">Email</p>
            <p className="text-gray-700">{user?.email ?? '—'}</p>
          </div>
        </div>
      </div>

      {/* Security */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Security</h2>
        {keycloakAccountUrl ? (
          <a
            href={keycloakAccountUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm text-blue-600 hover:underline"
          >
            Manage password & security
            <ExternalLink size={13} />
          </a>
        ) : (
          <p className="text-sm text-gray-400">Password management is handled by your SSO provider.</p>
        )}
      </div>

      {/* Preferences */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-sm font-semibold text-gray-700">Preferences</h2>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-700">Email notifications</p>
            <p className="text-xs text-gray-400">Receive updates about orders and invoices</p>
          </div>
          <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-gray-300 text-blue-600" />
        </div>
      </div>
    </div>
  )
}
