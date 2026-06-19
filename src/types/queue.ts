export type CounterStatus = 'idle' | 'calling' | 'busy' | 'offline'

export interface Counter {
  id: string
  name: string
  number: number
  prefix: string
  status: CounterStatus
  currentNumber: number | null
  waitingCount: number
  avgWaitTime: number
  totalServed: number
  stallId: string
}

export type QueueStatus = 'waiting' | 'calling' | 'served' | 'cancelled'

export interface QueueNumber {
  id: string
  number: number
  prefix: string
  status: QueueStatus
  counterId: string | null
  orderId: string
  stallId: string
  createdAt: number
  calledAt?: number
  servedAt?: number
  estimatedWaitTime: number
}

export interface LoadBalanceResult {
  counterId: string
  reason: string
  score: number
}
