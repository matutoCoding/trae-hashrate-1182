export interface OrderItem {
  id: string
  name: string
  price: number
  quantity: number
  stallId: string
  stallName: string
}

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'served' | 'cancelled'

export interface Order {
  id: string
  orderNo: string
  items: OrderItem[]
  totalAmount: number
  platformCommission: number
  stallIncome: number
  commissionRate: number
  status: OrderStatus
  stallId: string
  stallName: string
  counterId: string | null
  queueNumberId: string | null
  createdAt: number
  paidAt?: number
  servedAt?: number
}
