// AUTO-GENERATED from BEM — do not edit manually
// BEM: 2U Business Execution Model (2UBusinessExecutionModel)
// UID: 019a92b2-52a7-7726-8299-e3d38a5bab0f
// Regenerate by re-running the scaffolding prompt

export const BI_TYPES = [
  {
    slug: 'subscription-orders',
    label: 'Subscription Orders',
    typeName: 'Palooza2USubscriptionOrder',
    description: '2U subscription orders — the root transaction type of this BEM',
    isPriceable: true,
    hasStatus: true,
    statusField: 'bpStatus',
    statusValues: ['Placed', 'Failed', 'In_Cart', 'Processing'],
    hasLineItems: false,
    hasParties: false,
  },
  {
    slug: 'invoices',
    label: 'Invoices',
    typeName: 'Palooza2UInvoice',
    description: 'Invoices generated from subscription orders',
    isPriceable: true,
    hasStatus: true,
    statusField: 'bpStatus',
    statusValues: ['Failed', 'Generate_Partner_Commission', 'Paid', 'Unpaid'],
    hasLineItems: false,
    hasParties: false,
  },
  {
    slug: 'subscription-contracts',
    label: 'Subscription Contracts',
    typeName: 'Palooza2USubscriptionContract',
    description: 'Recurring subscription contracts with scheduled charges',
    isPriceable: true,
    hasStatus: true,
    statusField: 'bpStatus',
    statusValues: ['Active', 'Active_Main', 'Active_Trial', 'Canceled', 'Failed', 'Paused', 'Pending_Renewal'],
    hasLineItems: false,
    hasParties: false,
  },
  {
    slug: 'partner-commissions',
    label: 'Partner Commissions',
    typeName: 'PaloozaEducationPartnerCommissions',
    description: 'Education partner commission records',
    isPriceable: true,
    hasStatus: false,
    statusValues: [],
    hasLineItems: false,
    hasParties: false,
  },
  {
    slug: 'licenses',
    label: 'Licenses',
    typeName: 'Palooza2ULicense',
    description: '2U license agreements',
    isPriceable: true,
    hasStatus: false,
    statusValues: [],
    hasLineItems: false,
    hasParties: false,
  },
]

/**
 * @param {string} slug
 * @returns {typeof BI_TYPES[0]|null}
 */
export function getBiType(slug) {
  return BI_TYPES.find((t) => t.slug === slug) ?? null
}
