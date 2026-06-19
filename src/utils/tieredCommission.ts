import { CommissionTier, StallSales, LedgerEntry } from '@/types/ledger'

export const getCurrentTier = (
  monthlySales: number,
  tiers: CommissionTier[]
): CommissionTier => {
  const sorted = [...tiers].sort((a, b) => b.minSales - a.minSales)
  for (const tier of sorted) {
    if (monthlySales >= tier.minSales) {
      return tier
    }
  }
  return sorted[sorted.length - 1]
}

export const getNextTier = (
  monthlySales: number,
  tiers: CommissionTier[]
): CommissionTier | undefined => {
  const sorted = [...tiers].sort((a, b) => a.minSales - b.minSales)
  const currentTier = getCurrentTier(monthlySales, tiers)
  const currentIndex = sorted.findIndex(t => t.id === currentTier.id)
  if (currentIndex >= 0 && currentIndex < sorted.length - 1) {
    return sorted[currentIndex + 1]
  }
  return undefined
}

export const calculateProgressToNextTier = (
  monthlySales: number,
  currentTier: CommissionTier,
  nextTier?: CommissionTier
): number => {
  if (!nextTier || nextTier.maxSales === null) {
    return 100
  }
  const tierRange = nextTier.minSales - currentTier.minSales
  const progress = monthlySales - currentTier.minSales
  return Math.min(100, Math.max(0, Math.round((progress / tierRange) * 100)))
}

export const calculateCommission = (
  orderAmount: number,
  monthlySales: number,
  tiers: CommissionTier[]
): {
  platformCommission: number
  stallIncome: number
  commissionRate: number
  tier: CommissionTier
} => {
  const tier = getCurrentTier(monthlySales, tiers)
  const platformCommission = Math.round(orderAmount * tier.rate * 100) / 100
  const stallIncome = Math.round((orderAmount - platformCommission) * 100) / 100

  console.log(
    `[TieredCommission] 订单金额:${orderAmount}, 月销量:${monthlySales}, 当前档位:${tier.label}, 抽成比例:${(tier.rate * 100).toFixed(1)}%, 平台抽成:${platformCommission}, 档口收入:${stallIncome}`
  )

  return {
    platformCommission,
    stallIncome,
    commissionRate: tier.rate,
    tier
  }
}

export const calculateStallSales = (
  stallId: string,
  stallName: string,
  entries: LedgerEntry[],
  tiers: CommissionTier[],
  baseSales: number = 0
): StallSales => {
  const stallEntries = entries.filter(e => e.stallId === stallId)
  const ledgerSales = stallEntries.reduce((sum, e) => sum + e.orderAmount, 0)
  const monthlySales = baseSales + ledgerSales
  const orderCount = stallEntries.length

  const currentTier = getCurrentTier(monthlySales, tiers)
  const nextTier = getNextTier(monthlySales, tiers)
  const progressToNext = calculateProgressToNextTier(monthlySales, currentTier, nextTier)

  return {
    stallId,
    stallName,
    monthlySales,
    orderCount,
    currentTier,
    nextTier,
    progressToNext
  }
}
