/**
 * Realistic mock data for all BEM-discovered BI types.
 * Uses actual viax field names.
 */

const mockMoney = (amount, currency = 'USD') => [{ amount, currency }]

/** @type {Record<string, Array>} */
export const MOCK_BI = {
  Palooza2USubscriptionOrder: [
    {
      biId: 'SO-001',
      biName: 'Annual Premium Subscription',
      biCreatedAt: '2024-09-15T08:30:00Z',
      biCompletedAt: null,
      biStatus: 'Placed',
      pricPrice_TOTAL: mockMoney(1499.00),
      pricPrice_SUBTOTAL: mockMoney(1350.00),
      pricPrice_TAX: mockMoney(149.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SO-002',
      biName: 'Monthly Basic Plan',
      biCreatedAt: '2024-10-01T10:00:00Z',
      biCompletedAt: null,
      biStatus: 'Processing',
      pricPrice_TOTAL: mockMoney(99.00),
      pricPrice_SUBTOTAL: mockMoney(90.00),
      pricPrice_TAX: mockMoney(9.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SO-003',
      biName: 'Enterprise Bundle Q4',
      biCreatedAt: '2024-10-20T14:15:00Z',
      biCompletedAt: null,
      biStatus: 'Placed',
      pricPrice_TOTAL: mockMoney(4999.00),
      pricPrice_SUBTOTAL: mockMoney(4500.00),
      pricPrice_TAX: mockMoney(499.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SO-004',
      biName: 'Starter Pack - Cart',
      biCreatedAt: '2024-11-05T09:00:00Z',
      biCompletedAt: null,
      biStatus: 'In_Cart',
      pricPrice_TOTAL: mockMoney(29.00),
      pricPrice_SUBTOTAL: mockMoney(27.00),
      pricPrice_TAX: mockMoney(2.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SO-005',
      biName: 'Failed Payment Retry',
      biCreatedAt: '2024-11-10T16:45:00Z',
      biCompletedAt: null,
      biStatus: 'Failed',
      pricPrice_TOTAL: mockMoney(199.00),
      pricPrice_SUBTOTAL: mockMoney(180.00),
      pricPrice_TAX: mockMoney(19.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
  ],

  Palooza2UInvoice: [
    {
      biId: 'INV-001',
      biName: 'Invoice for SO-001',
      biCreatedAt: '2024-09-16T08:00:00Z',
      biCompletedAt: '2024-09-17T12:00:00Z',
      biStatus: 'Paid',
      pricPrice_TOTAL: mockMoney(1499.00),
      pricPrice_SUBTOTAL: mockMoney(1350.00),
      pricPrice_TAX: mockMoney(149.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'INV-002',
      biName: 'Invoice for SO-002',
      biCreatedAt: '2024-10-02T10:00:00Z',
      biCompletedAt: null,
      biStatus: 'Unpaid',
      pricPrice_TOTAL: mockMoney(99.00),
      pricPrice_SUBTOTAL: mockMoney(90.00),
      pricPrice_TAX: mockMoney(9.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'INV-003',
      biName: 'Partner Commission Invoice',
      biCreatedAt: '2024-10-25T14:00:00Z',
      biCompletedAt: null,
      biStatus: 'Generate_Partner_Commission',
      pricPrice_TOTAL: mockMoney(250.00),
      pricPrice_SUBTOTAL: mockMoney(250.00),
      pricPrice_TAX: mockMoney(0),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'INV-004',
      biName: 'Failed Invoice Retry',
      biCreatedAt: '2024-11-11T16:00:00Z',
      biCompletedAt: null,
      biStatus: 'Failed',
      pricPrice_TOTAL: mockMoney(199.00),
      pricPrice_SUBTOTAL: mockMoney(180.00),
      pricPrice_TAX: mockMoney(19.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
  ],

  Palooza2USubscriptionContract: [
    {
      biId: 'SC-001',
      biName: 'Premium Annual Contract',
      biCreatedAt: '2024-09-15T08:30:00Z',
      biCompletedAt: '2025-09-15T08:30:00Z',
      biStatus: null,
      pricPrice_TOTAL: mockMoney(1499.00),
      pricPrice_SUBTOTAL: mockMoney(1350.00),
      pricPrice_TAX: mockMoney(149.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SC-002',
      biName: 'Monthly Basic Contract',
      biCreatedAt: '2024-10-01T10:00:00Z',
      biCompletedAt: null,
      biStatus: null,
      pricPrice_TOTAL: mockMoney(99.00),
      pricPrice_SUBTOTAL: mockMoney(90.00),
      pricPrice_TAX: mockMoney(9.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
    {
      biId: 'SC-003',
      biName: 'Enterprise Bundle Contract',
      biCreatedAt: '2024-10-20T14:15:00Z',
      biCompletedAt: '2025-10-20T14:15:00Z',
      biStatus: null,
      pricPrice_TOTAL: mockMoney(4999.00),
      pricPrice_SUBTOTAL: mockMoney(4500.00),
      pricPrice_TAX: mockMoney(499.00),
      pricPrice_DISCOUNT: mockMoney(0),
      pricPrice_FREIGHT: mockMoney(0),
    },
  ],
}

/**
 * Get mock BI list for a type.
 * @param {string} typeName
 * @returns {Array}
 */
export function getMockBiList(typeName) {
  return MOCK_BI[typeName] ?? []
}

/**
 * Get mock BI detail by biId.
 * @param {string} typeName
 * @param {string} biId
 */
export function getMockBiDetail(typeName, biId) {
  return (MOCK_BI[typeName] ?? []).find((item) => item.biId === biId) ?? null
}
