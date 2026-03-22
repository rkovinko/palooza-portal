import { formatDate } from '@/lib/utils/format'

/**
 * @param {{ value: string|null|undefined, className?: string }} props
 */
export default function DateDisplay({ value, className }) {
  return <span className={className}>{formatDate(value)}</span>
}
