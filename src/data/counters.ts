import { Counter } from '@/types/queue'

export const counters: Counter[] = [
  {
    id: 'c1',
    name: '1号取餐口',
    number: 1,
    prefix: 'A',
    status: 'calling',
    currentNumber: 128,
    waitingCount: 5,
    avgWaitTime: 8,
    totalServed: 156,
    stallId: 's1'
  },
  {
    id: 'c2',
    name: '2号取餐口',
    number: 2,
    prefix: 'B',
    status: 'idle',
    currentNumber: 132,
    waitingCount: 0,
    avgWaitTime: 5,
    totalServed: 142,
    stallId: 's1'
  },
  {
    id: 'c3',
    name: '3号取餐口',
    number: 3,
    prefix: 'C',
    status: 'busy',
    currentNumber: 86,
    waitingCount: 12,
    avgWaitTime: 15,
    totalServed: 89,
    stallId: 's6'
  },
  {
    id: 'c4',
    name: '4号取餐口',
    number: 4,
    prefix: 'D',
    status: 'calling',
    currentNumber: 95,
    waitingCount: 3,
    avgWaitTime: 6,
    totalServed: 102,
    stallId: 's6'
  },
  {
    id: 'c5',
    name: '5号取餐口',
    number: 5,
    prefix: 'E',
    status: 'idle',
    currentNumber: null,
    waitingCount: 0,
    avgWaitTime: 3,
    totalServed: 67,
    stallId: 's2'
  },
  {
    id: 'c6',
    name: '6号取餐口',
    number: 6,
    prefix: 'F',
    status: 'offline',
    currentNumber: null,
    waitingCount: 0,
    avgWaitTime: 0,
    totalServed: 45,
    stallId: 's3'
  }
]
