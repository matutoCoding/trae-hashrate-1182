import React, { useMemo } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import dayjs from 'dayjs'
import styles from './index.module.scss'
import { stalls } from '@/data/stalls'
import { useLedgerStore } from '@/store/ledgerStore'

const StallSettingPage: React.FC = () => {
  const router = useRouter()
  const stallId = router.params.id
  const { getStallSales, getEntriesByStall } = useLedgerStore()

  const stall = useMemo(() => {
    return stalls.find(s => s.id === stallId)
  }, [stallId])

  const salesData = useMemo(() => {
    if (!stallId) return null
    return getStallSales(stallId)
  }, [stallId, getStallSales])

  const stallEntries = useMemo(() => {
    if (!stallId) return []
    return getEntriesByStall(stallId).slice(0, 5)
  }, [stallId, getEntriesByStall])

  if (!stall || !salesData) {
    return (
      <View className={styles.pageContainer}>
        <Text>档口不存在</Text>
      </View>
    )
  }

  return (
    <View className={styles.pageContainer}>
      <View className={styles.stallHeader}>
        <View className={styles.stallInfo}>
          <Image className={styles.stallImage} src={stall.image} mode="aspectFill" />
          <View>
            <Text className={styles.stallName}>{stall.name}</Text>
            <Text className={styles.stallCategory}>{stall.category} · {stall.description}</Text>
          </View>
        </View>
        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>¥{salesData.monthlySales.toLocaleString()}</Text>
            <Text className={styles.statLabel}>本月销售额</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{salesData.orderCount}</Text>
            <Text className={styles.statLabel}>订单数</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{(salesData.currentTier.rate * 100).toFixed(1)}%</Text>
            <Text className={styles.statLabel}>抽成比例</Text>
          </View>
        </View>
      </View>

      <View className={styles.content}>
        <View className={styles.card}>
          <Text className={styles.cardTitle}>阶梯抽成进度</Text>
          <View className={styles.tierProgress}>
            <View className={styles.tierLabels}>
              <Text className={styles.currentTier}>当前档位：{salesData.currentTier.label}</Text>
              {salesData.nextTier && (
                <Text className={styles.nextTier}>下一目标：{salesData.nextTier.label}</Text>
              )}
            </View>
            <View className={styles.progressTrack}>
              <View
                className={styles.progressFill}
                style={{ width: `${salesData.progressToNext}%` }}
              />
            </View>
            <Text className={styles.progressTip}>
              {salesData.nextTier && salesData.nextTier.maxSales !== null
                ? `再销售¥${(salesData.nextTier.minSales - salesData.monthlySales).toLocaleString()}升级，抽成降至${(salesData.nextTier.rate * 100).toFixed(1)}%`
                : '已达最高档位'}
            </Text>
          </View>

          <View className={styles.tierList}>
            {stall.commissionTiers.map((tier, index) => (
              <View
                key={tier.id}
                className={`${styles.tierItem} ${index <= stall.currentTierIndex ? styles.active : ''}`}
              >
                <View className={styles.tierLeft}>
                  <View className={styles.tierDot} />
                  <View className={styles.tierInfo}>
                    <Text className={styles.tierName}>{tier.label}</Text>
                    <Text className={styles.tierRange}>
                      {tier.maxSales !== null
                        ? `月销 ¥${tier.minSales.toLocaleString()} - ¥${tier.maxSales.toLocaleString()}`
                        : `月销 ¥${tier.minSales.toLocaleString()}+`}
                    </Text>
                  </View>
                </View>
                <Text className={styles.tierRate}>抽成 {(tier.rate * 100).toFixed(1)}%</Text>
              </View>
            ))}
          </View>
        </View>

        <View className={styles.recentOrders}>
          <Text className={styles.orderTitle}>最近分账</Text>
          {stallEntries.length > 0 ? (
            stallEntries.map(entry => (
              <View key={entry.id} className={styles.card}>
                <View style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16rpx' }}>
                  <Text style={{ fontSize: '28rpx', fontWeight: '600', color: '#1d2129' }}>{entry.orderNo}</Text>
                  <Text style={{ fontSize: '22rpx', padding: '4rpx 12rpx', background: 'rgba(139,92,246,0.15)', color: '#8B5CF6', borderRadius: '999rpx' }}>{entry.tierLabel}</Text>
                </View>
                <View style={{ fontSize: '24rpx', color: '#86909C', marginBottom: '16rpx' }}>
                  {dayjs(entry.createdAt).format('MM-DD HH:mm')}
                </View>
                <View style={{ display: 'flex', justifyContent: 'space-between', paddingTop: '16rpx', borderTop: '1rpx solid #f2f3f5' }}>
                  <Text style={{ fontSize: '28rpx', fontWeight: '600', color: '#1d2129' }}>¥{entry.orderAmount.toFixed(2)}</Text>
                  <Text style={{ fontSize: '24rpx', color: '#86909C' }}>
                    平台 <Text style={{ color: '#F53F3F', fontWeight: '600' }}>¥{entry.platformCommission.toFixed(2)}</Text>
                    {'  '}· 档口 <Text style={{ color: '#2EC4B6', fontWeight: '600' }}>¥{entry.stallIncome.toFixed(2)}</Text>
                  </Text>
                </View>
              </View>
            ))
          ) : (
            <View className={styles.emptyState}>
              <Text className={styles.emptyText}>暂无分账记录</Text>
            </View>
          )}
        </View>
      </View>
    </View>
  )
}

export default StallSettingPage
