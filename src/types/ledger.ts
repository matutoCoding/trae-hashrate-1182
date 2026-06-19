export interface CommissionTier {
  id: string
  minSales: number
  maxSales: number | null
  rate: number
  label: string
}

export interface StallSales {
  stallId: string
  stallName: string
  monthlySales: number
  orderCount: number
  currentTier: CommissionTier
  nextTier?: CommissionTier
  progressToNext: number
}

export interface LedgerEntry {
  id: string
  orderId: string
  orderNo: string
  stallId: string
  stallName: string
  orderAmount: number
  commissionRate: number
  platformCommission: number
  stallIncome: number
  createdAt: number
  commissionTierId: string
  tierLabel: string
}

export interface MonthlySettlement {
  stallId: string
  stallName: string
  month: string
  totalSales: number
  totalOrders: number
  totalCommission: number
  totalStallIncome: number
  effectiveRate: number
  tierBreakdown: Array<{
    tier: CommissionTier
    sales: number
    orders: number
    commission: number
  }>
}
