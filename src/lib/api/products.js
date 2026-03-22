import { execute } from '@/lib/graphql-client'
import { MOCK_PRODUCTS } from '@/lib/mock-data/products'

const useMock = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true'

export async function fetchProducts({ search, category } = {}) {
  if (useMock) {
    let data = [...MOCK_PRODUCTS]
    if (search) {
      const q = search.toLowerCase()
      data = data.filter(
        (p) =>
          p.maName?.toLowerCase().includes(q) ||
          p.maDescription?.toLowerCase().includes(q)
      )
    }
    if (category) {
      data = data.filter((p) =>
        p.maCategories?.some((c) => c.catId === category || c.catName === category)
      )
    }
    return data
  }

  const query = `
    query FilterProducts($first: Int, $filter: String) {
      filterViaxProduct(_first: $first, _filter: $filter) {
        edges {
          node {
            maId
            maName
            maDescription
            maCategories { catId catName }
          }
        }
      }
    }
  `
  const data = await execute(query, {
    first: 50,
    filter: 'maName IS NOT NULL',
  })
  return (data?.filterViaxProduct?.edges ?? []).map((e) => e.node)
}
