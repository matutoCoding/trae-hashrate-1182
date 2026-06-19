import { create } from 'zustand'
import { LedgerEntry, StallSales, CommissionTier } from '@/types/ledger'
import { ledgerEntries as mockEntries } from '@/data/orders'
import { stalls, defaultCommissionTiers } from '@/data/stalls'
import { calculateStallSales, getCurrentTier, calculateCommission } from '@/utils/tieredCommission'

interface LedgerStore {
  entries: LedgerEntry[]
  tiers: CommissionTier[]

  getAllStallSales: () => StallSales[]
  getStallSales: (stallId: string) => StallSales | null
  getEntriesByStall: (stallId: string) => LedgerEntry[]
  getEntriesByDateRange: (start: number, end: number) => LedgerEntry[]
  getTotalStats: () => {
    totalSales: number
    totalCommission: number
    totalStallIncome: number
    totalOrders: number
  }
  addLedgerEntry: (entry: Omit<LedgerEntry, 'id'>) => void
  generateEntryFromOrder: (params: {
    orderId: string
    orderNo: string
    stallId: string
    stallName: string
    orderAmount: number
    currentSales: number
  }) => LedgerEntry
}

export const useLedgerStore = create<LedgerStore>((set, get) => ({
  entries: mockEntries,
  tiers: defaultCommissionTiers,

  getAllStallSales: () => {
    const { entries, tiers } = get()
    return stalls.map(stall =>
      calculateStallSales(stall.id, stall.name, entries, tiers, stall.monthlySales)
    )
  },

  getStallSales: (stallId) => {
    const { entries, tiers } = get()
    const stall = stalls.find(s => s.id === stallId)
    if (!stall) return null
    return calculateStallSales(stallId, stall.name, entries, tiers, stall.monthlySales)
  },

  getEntriesByStall: (stallId) => {
    return get().entries
      .filter(e => e.stallId === stallId)
      .sort((a, b) => b.createdAt - a.createdAt)
  },

  getEntriesByDateRange: (start, end) => {
    return get().entries
      .filter(e => e.createdAt >= start && e.createdAt <= end)
      .sort((a, b) => b.createdAt - a.createdAt)
  },

  getTotalStats: () => {
    const { entries } = get()
    return {
      totalSales: entries.reduce((sum, e) => sum + e.orderAmount, 0),
      totalCommission: entries.reduce((sum, e) => sum + e.platformCommission, 0),
      totalStallIncome: entries.reduce((sum, e) => sum + e.stallIncome, 0),
      totalOrders: entries.length
    }
  },

  addLedgerEntry: (entry) => {
    const newEntry: LedgerEntry = {
      ...entry,
      id: `l${Date.now()}`
    }
    set({ entries: [newEntry, ...get().entries] })
    console.log('[LedgerStore] 新增对账记录:', newEntry.orderNo, '抽成:', newEntry.platformCommission)
  },

  generateEntryFromOrder: ({ orderId, orderNo, stallId, stallName, orderAmount, currentSales }) => {
    const { tiers } = get()
    const tier = getCurrentTier(currentSales, tiers)
    const { platformCommission, stallIncome, commissionRate } = calculateCommission(
      orderAmount,
      currentSales,
      tiers
    )

    const entry: LedgerEntry = {
      id: `l${Date.now()}`,
      orderId,
      orderNo,
      stallId,
      stallName,
      orderAmount,
      commissionRate,
      platformCommission,
      stallIncome,
      createdAt: Date.now(),
      commissionTierId: tier.id,
      tierLabel: tier.label
    }

    set({ entries: [entry, ...get().entries] })
    console.log('[LedgerStore] 从订单生成对账记录, 档位:', tier.label)
    return entry
  }
}))
