import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center">
      <h1 className="text-6xl font-bold text-gray-200">404</h1>
      <p className="text-xl font-medium text-gray-900">Page not found</p>
      <p className="text-sm text-gray-500">The page you are looking for does not exist.</p>
      <Link
        href="/dashboard"
        className="mt-2 px-4 py-2 rounded-lg text-sm font-medium text-white"
        style={{ backgroundColor: 'var(--primary-default)' }}
      >
        Back to Dashboard
      </Link>
    </div>
  )
}
