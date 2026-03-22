export const MOCK_USER = {
  uid: 'mock-user-001',
  name: 'Alex Johnson',
  email: 'alex.johnson@palooza-2u.io',
}

export const MOCK_DASHBOARD_STATS = {
  totalOrders: 12,
  revenueMtd: 8420.50,
  openQuotes: 3,
  activeSubscriptions: 2,
  revenueMonthly: [
    { month: 'Jun', revenue: 5200 },
    { month: 'Jul', revenue: 6100 },
    { month: 'Aug', revenue: 5800 },
    { month: 'Sep', revenue: 7200 },
    { month: 'Oct', revenue: 6900 },
    { month: 'Nov', revenue: 8420 },
  ],
  orderStatusBreakdown: [
    { status: 'Placed', count: 5 },
    { status: 'Processing', count: 3 },
    { status: 'In_Cart', count: 2 },
    { status: 'Failed', count: 2 },
  ],
}
