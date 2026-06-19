import { create } from 'zustand'
import { Counter, QueueNumber, QueueStatus } from '@/types/queue'
import { counters as mockCounters } from '@/data/counters'
import { queueNumbers as mockQueueNums } from '@/data/queueNumbers'
import { findOptimalCounter, redistributeQueue } from '@/utils/loadBalance'

interface QueueStore {
  counters: Counter[]
  queueNumbers: QueueNumber[]
  selectedStallId: string | null
  loadBalanceResult: { counterId: string; reason: string } | null

  setSelectedStall: (stallId: string | null) => void
  callNextNumber: (counterId: string) => void
  markAsServed: (queueNumberId: string) => void
  transferQueueNumber: (queueNumberId: string, targetCounterId: string) => void
  takeNewNumber: (stallId: string, orderId: string) => QueueNumber | null
  refreshLoadBalance: () => void
  toggleCounterStatus: (counterId: string) => void
}

export const useQueueStore = create<QueueStore>((set, get) => ({
  counters: mockCounters,
  queueNumbers: mockQueueNums,
  selectedStallId: null,
  loadBalanceResult: null,

  setSelectedStall: (stallId) => {
    set({ selectedStallId: stallId })
    if (stallId) {
      const { counters } = get()
      const result = findOptimalCounter(counters, stallId)
      set({ loadBalanceResult: { counterId: result.counterId, reason: result.reason } })
    } else {
      set({ loadBalanceResult: null })
    }
  },

  callNextNumber: (counterId) => {
    console.log('[QueueStore] 叫号, counterId:', counterId)
    const { counters, queueNumbers } = get()
    const waiting = queueNumbers
      .filter(q => q.counterId === counterId && q.status === 'waiting')
      .sort((a, b) => a.number - b.number)

    if (waiting.length === 0) {
      console.log('[QueueStore] 无等待中的号码')
      return
    }

    const nextNumber = waiting[0]
    const updatedNumbers = queueNumbers.map(q => {
      if (q.id === nextNumber.id) {
        return { ...q, status: 'calling' as QueueStatus, calledAt: Date.now() }
      }
      if (q.counterId === counterId && q.status === 'calling') {
        return { ...q, status: 'served' as QueueStatus, servedAt: Date.now() }
      }
      return q
    })

    const updatedCounters = counters.map(c => {
      if (c.id === counterId) {
        return {
          ...c,
          status: 'calling' as const,
          currentNumber: nextNumber.number,
          waitingCount: Math.max(0, c.waitingCount - 1)
        }
      }
      return c
    })

    set({ queueNumbers: updatedNumbers, counters: updatedCounters })
  },

  markAsServed: (queueNumberId) => {
    console.log('[QueueStore] 标记已取餐, queueNumberId:', queueNumberId)
    const { counters, queueNumbers } = get()
    const qn = queueNumbers.find(q => q.id === queueNumberId)

    const updatedNumbers = queueNumbers.map(q => {
      if (q.id === queueNumberId) {
        return { ...q, status: 'served' as QueueStatus, servedAt: Date.now() }
      }
      return q
    })

    let updatedCounters = counters
    if (qn) {
      updatedCounters = counters.map(c => {
        if (c.id === qn.counterId) {
          const hasMoreCalling = updatedNumbers.some(
            q => q.counterId === c.id && q.status === 'calling'
          )
          return {
            ...c,
            status: hasMoreCalling ? 'calling' : c.waitingCount > 0 ? 'busy' : 'idle',
            totalServed: c.totalServed + 1
          }
        }
        return c
      })
    }

    set({ queueNumbers: updatedNumbers, counters: updatedCounters })
  },

  transferQueueNumber: (queueNumberId, targetCounterId) => {
    console.log('[QueueStore] 跨窗口调剂:', queueNumberId, '→', targetCounterId)
    const { counters, queueNumbers } = get()
    const qn = queueNumbers.find(q => q.id === queueNumberId)
    if (!qn || !qn.counterId) return

    const targetCounter = counters.find(c => c.id === targetCounterId)
    if (!targetCounter) return

    const updatedNumbers = queueNumbers.map(q => {
      if (q.id === queueNumberId) {
        return { ...q, counterId: targetCounterId, prefix: targetCounter.prefix }
      }
      return q
    })

    const updatedCounters = redistributeQueue(qn.counterId, targetCounterId, counters)

    set({ queueNumbers: updatedNumbers, counters: updatedCounters })
  },

  takeNewNumber: (stallId, orderId) => {
    console.log('[QueueStore] 取新号, stallId:', stallId, 'orderId:', orderId)
    const { counters, queueNumbers } = get()

    const result = findOptimalCounter(counters, stallId)
    if (!result.counterId) {
      console.log('[QueueStore] 无可用取餐口，取号失败')
      return null
    }

    const counter = counters.find(c => c.id === result.counterId)
    if (!counter) return null

    const prefix = counter.prefix
    const prefixNumbers = queueNumbers.filter(q => q.prefix === prefix)
    const maxNumber = prefixNumbers.reduce((max, q) => Math.max(max, q.number), 0)

    const newNumber: QueueNumber = {
      id: `q${Date.now()}`,
      number: maxNumber + 1,
      prefix,
      status: 'waiting',
      counterId: result.counterId,
      orderId,
      stallId,
      createdAt: Date.now(),
      estimatedWaitTime: counter.avgWaitTime * (counter.waitingCount + 1)
    }

    const updatedCounters = counters.map(c => {
      if (c.id === result.counterId) {
        return {
          ...c,
          waitingCount: c.waitingCount + 1,
          status: c.status === 'idle' ? 'calling' : c.status
        }
      }
      return c
    })

    set({
      queueNumbers: [...queueNumbers, newNumber],
      counters: updatedCounters,
      loadBalanceResult: { counterId: result.counterId, reason: result.reason }
    })

    return newNumber
  },

  refreshLoadBalance: () => {
    const { counters, selectedStallId } = get()
    if (selectedStallId) {
      const result = findOptimalCounter(counters, selectedStallId)
      set({ loadBalanceResult: { counterId: result.counterId, reason: result.reason } })
    }
  },

  toggleCounterStatus: (counterId) => {
    const { counters, selectedStallId } = get()
    const updated = counters.map(c => {
      if (c.id === counterId) {
        const newStatus = c.status === 'offline' ? 'idle' : 'offline'
        return { ...c, status: newStatus as Counter['status'], currentNumber: newStatus === 'offline' ? null : c.currentNumber }
      }
      return c
    })
    let loadBalanceResult = get().loadBalanceResult
    if (selectedStallId) {
      const result = findOptimalCounter(updated, selectedStallId)
      loadBalanceResult = { counterId: result.counterId, reason: result.reason }
    }
    set({ counters: updated, loadBalanceResult })
  }
}))
