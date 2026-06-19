import React, { useMemo } from 'react'
import { View, Text, Image } from '@tarojs/components'
import Taro from '@tarojs/taro'
import dayjs from 'dayjs'
import styles from './index.module.scss'
import { useLedgerStore } from '@/store/ledgerStore'
import { stalls } from '@/data/stalls'
import EmptyState from '@/components/EmptyState'

const LedgerPage: React.FC = () => {
  const { entries, getTotalStats, getAllStallSales } = useLedgerStore()
  const totalStats = getTotalStats()
  const allStallSales = getAllStallSales()

  const sortedStallSales = useMemo(() => {
    return [...allStallSales]
      .sort((a, b) => b.monthlySales - a.monthlySales)
      .map(salesData => {
        const stall = stalls.find(s => s.id === salesData.stallId)
        return stall ? { stall, salesData } : null
      })
      .filter(Boolean) as Array<{ stall: typeof stalls[0], salesData: typeof allStallSales[0] }>
  }, [allStallSales, stalls])

  const recentEntries = useMemo(() => {
    return [...entries]
      .sort((a, b) => b.createdAt - a.createdAt)
      .slice(0, 10)
  }, [entries])

  return (
    <View className={styles.pageContainer}>
      <View className={styles.statsHeader}>
        <Text className={styles.headerTitle}>对账中心</Text>
        <Text className={styles.headerSubtitle}>阶梯抽成，透明分账</Text>
        <View className={styles.totalCard}>
          <Text className={styles.totalLabel}>本月总营业额</Text>
          <Text className={styles.totalAmount}>¥{totalStats.totalSales.toLocaleString()}</Text>
          <View className={styles.breakdownRow}>
            <View className={styles.breakdownItem}>
              <Text className={styles.breakdownValue}>¥{totalStats.totalCommission.toFixed(2)}</Text>
              <Text className={styles.breakdownLabel}>平台抽成</Text>
            </View>
            <View className={styles.breakdownItem}>
              <Text className={styles.breakdownValue}>¥{totalStats.totalStallIncome.toFixed(2)}</Text>
              <Text className={styles.breakdownLabel}>档口收入</Text>
            </View>
            <View className={styles.breakdownItem}>
              <Text className={styles.breakdownValue}>{totalStats.totalOrders}</Text>
              <Text className={styles.breakdownLabel}>订单数</Text>
            </View>
          </View>
        </View>
      </View>

      <View className={styles.section}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>档口销量排行</Text>
        </View>

        {sortedStallSales.map(({ stall, salesData }) => {
          return (
            <View
              key={stall.id}
              className={styles.stallCard}
              onClick={() => {
                Taro.navigateTo({
                  url: `/pages/stall-setting/index?id=${stall.id}`
                })
              }}
            >
              <View className={styles.stallHeader}>
                <Image className={styles.stallImage} src={stall.image} mode="aspectFill" />
                <View className={styles.stallInfo}>
                  <Text className={styles.stallName}>{stall.name}</Text>
                  <Text className={styles.stallCategory}>{stall.category}</Text>
                </View>
                <View className={styles.stallTier}>
                  <Text className={styles.stallTierText}>{salesData.currentTier.label}</Text>
                </View>
              </View>
              <View className={styles.stallSales}>
                <View>
                  <Text className={styles.salesAmount}>¥{salesData.monthlySales.toLocaleString()}</Text>
                  <Text className={styles.salesLabel}>本月销售额 · {salesData.orderCount}单</Text>
                </View>
                <Text className={styles.commissionRate}>
                  抽成{(salesData.currentTier.rate * 100).toFixed(1)}%
                </Text>
              </View>
              <View className={styles.progressTrack}>
                <View
                  className={styles.progressFill}
                  style={{ width: `${salesData.progressToNext}%` }}
                />
              </View>
              <View className={styles.progressInfo}>
                <Text className={styles.progressInfoText}>¥{salesData.currentTier.minSales.toLocaleString()}</Text>
                {salesData.nextTier ? (
                  <Text className={styles.progressInfoText}>
                    距离¥{salesData.nextTier.minSales.toLocaleString()}升级
                  </Text>
                ) : (
                  <Text className={styles.progressInfoText}>已达最高档</Text>
                )}
              </View>
            </View>
          )
        })}
      </View>

      <View className={styles.ledgerList}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>分账明细</Text>
        </View>
        {recentEntries.length > 0 ? (
          recentEntries.map(entry => (
            <View
              key={entry.id}
              className={styles.ledgerItem}
              onClick={() => {
                Taro.navigateTo({
                  url: `/pages/order-detail/index?id=${entry.orderId}`
                })
              }}
            >
              <View className={styles.ledgerHeader}>
                <Text className={styles.ledgerOrderNo}>{entry.orderNo}</Text>
                <View className={styles.ledgerTier}>
                  <Text className={styles.ledgerTierText}>{entry.tierLabel}</Text>
                </View>
              </View>
              <Text className={styles.ledgerStall}>
                {entry.stallName} · {dayjs(entry.createdAt).format('MM-DD HH:mm')}
              </Text>
              <View className={styles.ledgerAmountRow}>
                <Text className={styles.ledgerAmount}>¥{entry.orderAmount.toFixed(2)}</Text>
                <Text className={styles.ledgerDetail}>
                  抽成{(entry.commissionRate * 100).toFixed(1)}% | 平台
                  <Text className={styles.ledgerCommission}> ¥{entry.platformCommission.toFixed(2)}</Text>
                  {'  '}· 档口 ¥{entry.stallIncome.toFixed(2)}
                </Text>
              </View>
            </View>
          ))
        ) : (
          <EmptyState title="暂无分账记录" description="完成订单后将在此处展示分账明细" />
        )}
      </View>
    </View>
  )
}

export default LedgerPage
