import { useQuery } from '@tanstack/react-query'
import { fetchBiDetail } from '@/lib/api/bi'

/**
 * @param {import('@/lib/bi-types.config').BI_TYPES[0]} config
 * @param {string} biId
 */
export function useBiDetail(config, biId) {
  return useQuery({
    queryKey: ['bi-detail', config.typeName, biId],
    queryFn: () => fetchBiDetail(config, biId),
    enabled: !!config && !!biId,
  })
}
