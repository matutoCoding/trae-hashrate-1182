import { QueueNumber } from '@/types/queue'

export const queueNumbers: QueueNumber[] = [
  {
    id: 'q1',
    number: 128,
    prefix: 'A',
    status: 'calling',
    counterId: 'c1',
    orderId: 'o1',
    stallId: 's1',
    createdAt: Date.now() - 1000 * 60 * 15,
    calledAt: Date.now() - 1000 * 60 * 2,
    estimatedWaitTime: 0
  },
  {
    id: 'q2',
    number: 129,
    prefix: 'A',
    status: 'waiting',
    counterId: 'c1',
    orderId: 'o1',
    stallId: 's1',
    createdAt: Date.now() - 1000 * 60 * 12,
    estimatedWaitTime: 8
  },
  {
    id: 'q3',
    number: 130,
    prefix: 'A',
    status: 'waiting',
    counterId: 'c1',
    orderId: 'o1',
    stallId: 's1',
    createdAt: Date.now() - 1000 * 60 * 10,
    estimatedWaitTime: 16
  },
  {
    id: 'q4',
    number: 131,
    prefix: 'A',
    status: 'waiting',
    counterId: 'c1',
    orderId: 'o1',
    stallId: 's1',
    createdAt: Date.now() - 1000 * 60 * 8,
    estimatedWaitTime: 24
  },
  {
    id: 'q5',
    number: 86,
    prefix: 'C',
    status: 'calling',
    counterId: 'c3',
    orderId: 'o2',
    stallId: 's6',
    createdAt: Date.now() - 1000 * 60 * 20,
    calledAt: Date.now() - 1000 * 60 * 5,
    estimatedWaitTime: 0
  },
  {
    id: 'q6',
    number: 87,
    prefix: 'C',
    status: 'waiting',
    counterId: 'c3',
    orderId: 'o2',
    stallId: 's6',
    createdAt: Date.now() - 1000 * 60 * 18,
    estimatedWaitTime: 15
  },
  {
    id: 'q7',
    number: 95,
    prefix: 'D',
    status: 'calling',
    counterId: 'c4',
    orderId: 'o2',
    stallId: 's6',
    createdAt: Date.now() - 1000 * 60 * 10,
    calledAt: Date.now() - 1000 * 60 * 1,
    estimatedWaitTime: 0
  },
  {
    id: 'q8',
    number: 96,
    prefix: 'D',
    status: 'waiting',
    counterId: 'c4',
    orderId: 'o2',
    stallId: 's6',
    createdAt: Date.now() - 1000 * 60 * 7,
    estimatedWaitTime: 6
  },
  {
    id: 'q9',
    number: 132,
    prefix: 'A',
    status: 'served',
    counterId: 'c2',
    orderId: 'o1',
    stallId: 's1',
    createdAt: Date.now() - 1000 * 60 * 30,
    calledAt: Date.now() - 1000 * 60 * 25,
    servedAt: Date.now() - 1000 * 60 * 20,
    estimatedWaitTime: 0
  },
  {
    id: 'q10',
    number: 77,
    prefix: 'E',
    status: 'served',
    counterId: 'c5',
    orderId: 'o3',
    stallId: 's2',
    createdAt: Date.now() - 1000 * 60 * 50,
    calledAt: Date.now() - 1000 * 60 * 40,
    servedAt: Date.now() - 1000 * 60 * 30,
    estimatedWaitTime: 0
  }
]
