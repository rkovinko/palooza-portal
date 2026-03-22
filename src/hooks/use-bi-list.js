import { useQuery } from '@tanstack/react-query'
import { fetchBiList } from '@/lib/api/bi'

/**
 * @param {import('@/lib/bi-types.config').BI_TYPES[0]} config
 * @param {{ search?: string, status?: string, page?: number }} filters
 */
export function useBiList(config, filters = {}) {
  return useQuery({
    queryKey: ['bi-list', config.typeName, filters],
    queryFn: () => fetchBiList(config, filters),
    enabled: !!config,
  })
}
