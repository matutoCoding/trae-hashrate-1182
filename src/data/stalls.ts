import { CommissionTier } from '@/types/ledger'

export interface Stall {
  id: string
  name: string
  category: string
  image: string
  description: string
  monthlySales: number
  orderCount: number
  commissionTiers: CommissionTier[]
  currentTierIndex: number
}

export const defaultCommissionTiers: CommissionTier[] = [
  { id: 't1', minSales: 0, maxSales: 10000, rate: 0.2, label: '起步档' },
  { id: 't2', minSales: 10000, maxSales: 30000, rate: 0.18, label: '成长档' },
  { id: 't3', minSales: 30000, maxSales: 60000, rate: 0.15, label: '优质档' },
  { id: 't4', minSales: 60000, maxSales: 100000, rate: 0.12, label: '精选档' },
  { id: 't5', minSales: 100000, maxSales: null, rate: 0.1, label: '钻石档' }
]

export const stalls: Stall[] = [
  {
    id: 's1',
    name: '川味小厨',
    category: '川菜',
    image: 'https://picsum.photos/id/292/300/300',
    description: '地道川味，麻辣鲜香',
    monthlySales: 78500,
    orderCount: 1256,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 3
  },
  {
    id: 's2',
    name: '粤式茶餐厅',
    category: '粤菜',
    image: 'https://picsum.photos/id/312/300/300',
    description: '正宗粤式早茶点心',
    monthlySales: 45200,
    orderCount: 892,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 2
  },
  {
    id: 's3',
    name: '日式拉面屋',
    category: '日料',
    image: 'https://picsum.photos/id/326/300/300',
    description: '浓郁豚骨拉面',
    monthlySales: 52800,
    orderCount: 1034,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 2
  },
  {
    id: 's4',
    name: '西北面馆',
    category: '面食',
    image: 'https://picsum.photos/id/401/300/300',
    description: '手工拉面，劲道十足',
    monthlySales: 28900,
    orderCount: 756,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 1
  },
  {
    id: 's5',
    name: '轻食沙拉',
    category: '轻食',
    image: 'https://picsum.photos/id/431/300/300',
    description: '健康轻食，营养均衡',
    monthlySales: 15600,
    orderCount: 523,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 1
  },
  {
    id: 's6',
    name: '韩式炸鸡',
    category: '韩餐',
    image: 'https://picsum.photos/id/570/300/300',
    description: '酥脆炸鸡，多种口味',
    monthlySales: 125000,
    orderCount: 2108,
    commissionTiers: defaultCommissionTiers,
    currentTierIndex: 4
  }
]
