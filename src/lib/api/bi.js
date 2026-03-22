import { execute } from '@/lib/graphql-client'
import { getMockBiList, getMockBiDetail } from '@/lib/mock-data/bi'

const useMock = process.env.NEXT_PUBLIC_USE_MOCK_DATA === 'true'

/**
 * Normalize a pricPrice connection to [{amount, currency}] for MoneyDisplay.
 * @param {{ edges: Array<{ node: { amount: number, units: { code: string } } | null }> } | null} pricPrice
 * @returns {Array<{amount: number, currency: string}> | null}
 */
function normalizePricPrice(pricPrice) {
  if (!pricPrice?.edges) return null
  return pricPrice.edges
    .map((e) => e.node)
    .filter(Boolean)
    .map((n) => ({ amount: n.amount, currency: n.units?.code ?? 'USD' }))
}

/**
 * Fetch a paginated, filtered list of BI entities.
 * @param {import('@/lib/bi-types.config').BI_TYPES[0]} config
 * @param {{ search?: string, status?: string, page?: number, pageSize?: number }} filters
 */
export async function fetchBiList(config, filters = {}) {
  if (useMock) {
    let data = getMockBiList(config.typeName)
    if (filters.search) {
      const q = filters.search.toLowerCase()
      data = data.filter(
        (d) =>
          d.biId?.toLowerCase().includes(q) ||
          d.biName?.toLowerCase().includes(q)
      )
    }
    if (filters.status) {
      data = data.filter((d) => d.biStatus === filters.status)
    }
    return { items: data, total: data.length }
  }

  const statusFieldName = config.hasStatus ? (config.statusField ?? 'biStatus') : null
  const statusFilter = filters.status && statusFieldName
    ? ` AND ${statusFieldName} = '${filters.status}'`
    : ''
  const searchFilter = filters.search
    ? ` AND (biId regexp '(?i)${filters.search}' OR biName regexp '(?i)${filters.search}')`
    : ''
  const filterStr = `biId IS NOT NULL${statusFilter}${searchFilter}`

  const priceFields = config.isPriceable
    ? `pricPrice { edges { node { amount units { code } } } }`
    : ''

  const statusFields = statusFieldName ? `${statusFieldName} { code }` : ''

  const query = `
    query FilterBI($first: Int, $filter: String) {
      filter${config.typeName}(_first: $first, _filter: $filter) {
        edges {
          node {
            biId
            biName
            biCreatedAt
            biCompletedAt
            ${statusFields}
            ${priceFields}
          }
        }
      }
    }
  `
  const data = await execute(query, {
    first: filters.pageSize ?? 20,
    filter: filterStr,
  })
  const edges = data[`filter${config.typeName}`]?.edges ?? []
  const items = edges.map((e) => ({
    ...e.node,
    ...(config.isPriceable && { pricPrice: normalizePricPrice(e.node.pricPrice) }),
    ...(statusFieldName && { biStatus: e.node[statusFieldName]?.code }),
  }))
  return { items, total: items.length }
}

/**
 * Fetch a single BI entity detail.
 * @param {import('@/lib/bi-types.config').BI_TYPES[0]} config
 * @param {string} biId
 */
export async function fetchBiDetail(config, biId) {
  if (useMock) {
    return getMockBiDetail(config.typeName, biId)
  }

  const priceFields = config.isPriceable
    ? `pricPrice { edges { node { amount units { code } } } }`
    : ''

  const statusFieldName = config.hasStatus ? (config.statusField ?? 'biStatus') : null
  const statusFields = statusFieldName ? `${statusFieldName} { code }` : ''

  const lineItemFields = config.hasLineItems
    ? `
      hiConsistsOf {
        edges {
          node {
            ... on BusinessInteractionItem {
              biiId
              biiName
              biiQuantity { quQuantity }
            }
          }
        }
      }
    `
    : ''

  const query = `
    query GetBIDetail($biId: String!) {
      get${config.typeName}(biId: $biId) {
        biId
        biName
        biDescription
        biCreatedAt
        biCompletedAt
        ${statusFields}
        ${priceFields}
        ${lineItemFields}
      }
    }
  `
  const raw = await execute(query, { biId })
  const record = raw[`get${config.typeName}`] ?? null
  if (record) {
    if (config.isPriceable) record.pricPrice = normalizePricPrice(record.pricPrice)
    if (statusFieldName) record.biStatus = record[statusFieldName]?.code
  }
  return record
}
