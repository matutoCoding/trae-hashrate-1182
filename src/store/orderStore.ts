import { create } from 'zustand'
import { Order, OrderStatus } from '@/types/order'
import { orders as mockOrders } from '@/data/orders'
import { stalls } from '@/data/stalls'
import { calculateCommission } from '@/utils/tieredCommission'

interface OrderStore {
  orders: Order[]

  getOrderById: (id: string) => Order | undefined
  getOrdersByStall: (stallId: string) => Order[]
  getOrdersByStatus: (status: OrderStatus) => Order[]
  updateOrderStatus: (orderId: string, status: OrderStatus) => void
  createOrder: (params: {
    stallId: string
    stallName: string
    items: Array<{ id: string; name: string; price: number; quantity: number; stallId: string; stallName: string }>
    currentSales?: number
  }) => Order
}

export const useOrderStore = create<OrderStore>((set, get) => ({
  orders: mockOrders,

  getOrderById: (id) => {
    return get().orders.find(o => o.id === id)
  },

  getOrdersByStall: (stallId) => {
    return get().orders.filter(o => o.stallId === stallId)
  },

  getOrdersByStatus: (status) => {
    return get().orders.filter(o => o.status === status)
  },

  updateOrderStatus: (orderId, status) => {
    console.log('[OrderStore] 更新订单状态:', orderId, '→', status)
    const updated = get().orders.map(o => {
      if (o.id === orderId) {
        return {
          ...o,
          status,
          servedAt: status === 'served' ? Date.now() : o.servedAt
        }
      }
      return o
    })
    set({ orders: updated })
  },

  createOrder: ({ stallId, stallName, items, currentSales }) => {
    console.log('[OrderStore] 创建订单, stallId:', stallId, 'currentSales:', currentSales)
    const totalAmount = items.reduce((sum, i) => sum + i.price * i.quantity, 0)

    const stall = stalls.find(s => s.id === stallId)
    const tiers = stall?.commissionTiers || []
    const salesForCalc = currentSales ?? stall?.monthlySales ?? 0

    const { platformCommission, stallIncome, commissionRate, tier } = calculateCommission(
      totalAmount,
      salesForCalc,
      tiers
    )

    const orderNo = `FS${Date.now().toString().slice(-10)}`
    const newOrder: Order = {
      id: `o${Date.now()}`,
      orderNo,
      items,
      totalAmount,
      platformCommission,
      stallIncome,
      commissionRate,
      status: 'preparing',
      stallId,
      stallName,
      counterId: null,
      queueNumberId: null,
      createdAt: Date.now(),
      paidAt: Date.now()
    }

    set({ orders: [...get().orders, newOrder] })

    console.log('[OrderStore] 订单创建成功, 抽成档位:', tier.label, '平台抽成:', platformCommission)
    return newOrder
  }
}))
