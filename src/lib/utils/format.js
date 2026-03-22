/**
 * Format a Money array to a display string.
 * @param {Array<{amount: number, currency: string}>|null|undefined} moneyArr
 * @returns {string}
 */
export function formatMoney(moneyArr) {
  if (!moneyArr || moneyArr.length === 0) return '—'
  const { amount, currency } = moneyArr[0]
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency ?? 'USD',
  }).format(amount ?? 0)
}

/**
 * Format an ISO date string to a locale date.
 * @param {string|null|undefined} isoString
 * @returns {string}
 */
export function formatDate(isoString) {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/**
 * Format an ISO date string to a locale date-time.
 * @param {string|null|undefined} isoString
 * @returns {string}
 */
export function formatDateTime(isoString) {
  if (!isoString) return '—'
  return new Date(isoString).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}

/**
 * Convert a camelCase / snake_case string to a Title Case label.
 * @param {string} str
 * @returns {string}
 */
export function toLabel(str) {
  return str
    .replace(/_/g, ' ')
    .replace(/([A-Z])/g, ' $1')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\b\w/g, (c) => c.toUpperCase())
}
