import { Order } from '@/types/order'
import { LedgerEntry } from '@/types/ledger'

export const orders: Order[] = [
  {
    id: 'o1',
    orderNo: 'FS20260620001',
    items: [
      { id: 'i1', name: '麻婆豆腐', price: 28, quantity: 1, stallId: 's1', stallName: '川味小厨' },
      { id: 'i2', name: '回锅肉', price: 38, quantity: 1, stallId: 's1', stallName: '川味小厨' },
      { id: 'i3', name: '米饭', price: 3, quantity: 2, stallId: 's1', stallName: '川味小厨' }
    ],
    totalAmount: 72,
    platformCommission: 8.64,
    stallIncome: 63.36,
    commissionRate: 0.12,
    status: 'ready',
    stallId: 's1',
    stallName: '川味小厨',
    counterId: 'c1',
    queueNumberId: 'q1',
    createdAt: Date.now() - 1000 * 60 * 15
  },
  {
    id: 'o2',
    orderNo: 'FS20260620002',
    items: [
      { id: 'i4', name: '炸鸡全家桶', price: 88, quantity: 1, stallId: 's6', stallName: '韩式炸鸡' },
      { id: 'i5', name: '可乐', price: 8, quantity: 2, stallId: 's6', stallName: '韩式炸鸡' }
    ],
    totalAmount: 104,
    platformCommission: 10.4,
    stallIncome: 93.6,
    commissionRate: 0.1,
    status: 'preparing',
    stallId: 's6',
    stallName: '韩式炸鸡',
    counterId: 'c3',
    queueNumberId: 'q2',
    createdAt: Date.now() - 1000 * 60 * 8
  },
  {
    id: 'o3',
    orderNo: 'FS20260620003',
    items: [
      { id: 'i6', name: '叉烧饭', price: 32, quantity: 1, stallId: 's2', stallName: '粤式茶餐厅' }
    ],
    totalAmount: 32,
    platformCommission: 4.8,
    stallIncome: 27.2,
    commissionRate: 0.15,
    status: 'served',
    stallId: 's2',
    stallName: '粤式茶餐厅',
    counterId: 'c5',
    queueNumberId: 'q3',
    createdAt: Date.now() - 1000 * 60 * 45,
    servedAt: Date.now() - 1000 * 60 * 30
  },
  {
    id: 'o4',
    orderNo: 'FS20260620004',
    items: [
      { id: 'i7', name: '豚骨拉面', price: 36, quantity: 1, stallId: 's3', stallName: '日式拉面屋' },
      { id: 'i8', name: '溏心蛋', price: 6, quantity: 1, stallId: 's3', stallName: '日式拉面屋' }
    ],
    totalAmount: 42,
    platformCommission: 6.3,
    stallIncome: 35.7,
    commissionRate: 0.15,
    status: 'served',
    stallId: 's3',
    stallName: '日式拉面屋',
    counterId: 'c6',
    queueNumberId: 'q4',
    createdAt: Date.now() - 1000 * 60 * 60,
    servedAt: Date.now() - 1000 * 60 * 48
  },
  {
    id: 'o5',
    orderNo: 'FS20260620005',
    items: [
      { id: 'i9', name: '牛肉面', price: 25, quantity: 1, stallId: 's4', stallName: '西北面馆' }
    ],
    totalAmount: 25,
    platformCommission: 4.5,
    stallIncome: 20.5,
    commissionRate: 0.18,
    status: 'ready',
    stallId: 's4',
    stallName: '西北面馆',
    counterId: null,
    queueNumberId: null,
    createdAt: Date.now() - 1000 * 60 * 5
  },
  {
    id: 'o6',
    orderNo: 'FS20260620006',
    items: [
      { id: 'i10', name: '鸡胸沙拉', price: 38, quantity: 1, stallId: 's5', stallName: '轻食沙拉' }
    ],
    totalAmount: 38,
    platformCommission: 6.84,
    stallIncome: 31.16,
    commissionRate: 0.18,
    status: 'preparing',
    stallId: 's5',
    stallName: '轻食沙拉',
    counterId: null,
    queueNumberId: null,
    createdAt: Date.now() - 1000 * 60 * 3
  }
]

export const ledgerEntries: LedgerEntry[] = [
  {
    id: 'l1',
    orderId: 'o1',
    orderNo: 'FS20260620001',
    stallId: 's1',
    stallName: '川味小厨',
    orderAmount: 72,
    commissionRate: 0.12,
    platformCommission: 8.64,
    stallIncome: 63.36,
    createdAt: Date.now() - 1000 * 60 * 15,
    commissionTierId: 't4',
    tierLabel: '精选档'
  },
  {
    id: 'l2',
    orderId: 'o2',
    orderNo: 'FS20260620002',
    stallId: 's6',
    stallName: '韩式炸鸡',
    orderAmount: 104,
    commissionRate: 0.1,
    platformCommission: 10.4,
    stallIncome: 93.6,
    createdAt: Date.now() - 1000 * 60 * 8,
    commissionTierId: 't5',
    tierLabel: '钻石档'
  },
  {
    id: 'l3',
    orderId: 'o3',
    orderNo: 'FS20260620003',
    stallId: 's2',
    stallName: '粤式茶餐厅',
    orderAmount: 32,
    commissionRate: 0.15,
    platformCommission: 4.8,
    stallIncome: 27.2,
    createdAt: Date.now() - 1000 * 60 * 45,
    commissionTierId: 't3',
    tierLabel: '优质档'
  },
  {
    id: 'l4',
    orderId: 'o4',
    orderNo: 'FS20260620004',
    stallId: 's3',
    stallName: '日式拉面屋',
    orderAmount: 42,
    commissionRate: 0.15,
    platformCommission: 6.3,
    stallIncome: 35.7,
    createdAt: Date.now() - 1000 * 60 * 60,
    commissionTierId: 't3',
    tierLabel: '优质档'
  },
  {
    id: 'l5',
    orderId: 'o5',
    orderNo: 'FS20260620005',
    stallId: 's4',
    stallName: '西北面馆',
    orderAmount: 25,
    commissionRate: 0.18,
    platformCommission: 4.5,
    stallIncome: 20.5,
    createdAt: Date.now() - 1000 * 60 * 5,
    commissionTierId: 't2',
    tierLabel: '成长档'
  },
  {
    id: 'l6',
    orderId: 'o6',
    orderNo: 'FS20260620006',
    stallId: 's5',
    stallName: '轻食沙拉',
    orderAmount: 38,
    commissionRate: 0.18,
    platformCommission: 6.84,
    stallIncome: 31.16,
    createdAt: Date.now() - 1000 * 60 * 3,
    commissionTierId: 't2',
    tierLabel: '成长档'
  },
  {
    id: 'l7',
    orderId: 'o7',
    orderNo: 'FS20260619089',
    stallId: 's1',
    stallName: '川味小厨',
    orderAmount: 56,
    commissionRate: 0.12,
    platformCommission: 6.72,
    stallIncome: 49.28,
    createdAt: Date.now() - 1000 * 60 * 60 * 5,
    commissionTierId: 't4',
    tierLabel: '精选档'
  },
  {
    id: 'l8',
    orderId: 'o8',
    orderNo: 'FS20260619088',
    stallId: 's6',
    stallName: '韩式炸鸡',
    orderAmount: 156,
    commissionRate: 0.1,
    platformCommission: 15.6,
    stallIncome: 140.4,
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
    commissionTierId: 't5',
    tierLabel: '钻石档'
  },
  {
    id: 'l9',
    orderId: 'o9',
    orderNo: 'FS20260619087',
    stallId: 's2',
    stallName: '粤式茶餐厅',
    orderAmount: 88,
    commissionRate: 0.15,
    platformCommission: 13.2,
    stallIncome: 74.8,
    createdAt: Date.now() - 1000 * 60 * 60 * 10,
    commissionTierId: 't3',
    tierLabel: '优质档'
  },
  {
    id: 'l10',
    orderId: 'o10',
    orderNo: 'FS20260619086',
    stallId: 's4',
    stallName: '西北面馆',
    orderAmount: 42,
    commissionRate: 0.18,
    platformCommission: 7.56,
    stallIncome: 34.44,
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
    commissionTierId: 't2',
    tierLabel: '成长档'
  }
]
