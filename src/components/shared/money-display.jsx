import { formatMoney } from '@/lib/utils/format'

/**
 * @param {{ value: Array<{amount: number, currency: string}>|null|undefined, className?: string }} props
 */
export default function MoneyDisplay({ value, className }) {
  return <span className={className}>{formatMoney(value)}</span>
}
