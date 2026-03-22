'use client'

import { signIn } from 'next-auth/react'
import { useRouter, useSearchParams } from 'next/navigation'
import { useState, Suspense } from 'react'

const useMockAuth = process.env.NEXT_PUBLIC_USE_MOCK_AUTH === 'true'

function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const error = searchParams.get('error')
  const [loading, setLoading] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [formError, setFormError] = useState(null)

  async function handleKeycloakLogin() {
    setLoading(true)
    await signIn('keycloak', { callbackUrl: '/dashboard' })
  }

  async function handleMockLogin(e) {
    e.preventDefault()
    setFormError(null)
    setLoading(true)
    const res = await signIn('credentials', {
      username,
      password,
      redirect: false,
    })
    if (res?.error) {
      setFormError('Invalid credentials')
      setLoading(false)
    } else {
      router.push('/dashboard')
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-neutral-100 to-neutral-200">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8 space-y-6">
        {/* Logo / Portal name */}
        <div className="text-center space-y-2">
          <div className="w-12 h-12 rounded-xl mx-auto flex items-center justify-center" style={{ backgroundColor: 'var(--accent-color)' }}>
            <span className="text-xl font-bold text-white">2U</span>
          </div>
          <h1 className="text-2xl font-semibold text-gray-900">Palooza 2U</h1>
          <p className="text-sm text-gray-500">Sign in to your portal</p>
        </div>

        {(error || formError) && (
          <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {formError || 'Authentication failed. Please try again.'}
          </div>
        )}

        {useMockAuth ? (
          <form onSubmit={handleMockLogin} className="space-y-4">
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter username"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-medium text-gray-700">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter password"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 rounded-lg text-sm font-medium text-white transition-opacity disabled:opacity-60"
              style={{ backgroundColor: 'var(--primary-default)' }}
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>
        ) : (
          <button
            onClick={handleKeycloakLogin}
            disabled={loading}
            className="w-full py-2.5 rounded-lg text-sm font-medium text-white transition-opacity disabled:opacity-60"
            style={{ backgroundColor: 'var(--primary-default)' }}
          >
            {loading ? 'Redirecting...' : 'Login with SSO'}
          </button>
        )}

        <p className="text-center text-xs text-gray-400">
          Powered by <span className="font-medium">viax</span>
        </p>
      </div>
    </div>
  )
}

export default function LoginPage() {
  return (
    <Suspense>
      <LoginForm />
    </Suspense>
  )
}
