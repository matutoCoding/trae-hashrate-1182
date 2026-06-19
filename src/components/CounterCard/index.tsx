import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { Counter } from '@/types/queue'

interface CounterCardProps {
  counter: Counter
  isRecommended?: boolean
  onClick?: () => void
}

const statusConfig = {
  idle: { label: '空闲', color: 'var(--color-success)' },
  calling: { label: '叫号中', color: 'var(--color-warning)' },
  busy: { label: '繁忙', color: 'var(--color-error)' },
  offline: { label: '离线', color: 'var(--color-text-tertiary)' }
}

const CounterCard: React.FC<CounterCardProps> = ({ counter, isRecommended, onClick }) => {
  const status = statusConfig[counter.status]

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      Taro.navigateTo({
        url: `/pages/counter-detail/index?id=${counter.id}`
      })
    }
  }

  return (
    <View
      className={classnames(styles.counterCard, isRecommended && styles.recommended)}
      onClick={handleClick}
    >
      {isRecommended && (
        <View className={styles.recommendBadge}>
          <Text className={styles.recommendBadgeText}>推荐</Text>
        </View>
      )}

      <View className={styles.cardHeader}>
        <View className={styles.counterName}>
          <Text className={styles.counterNumber}>{counter.number}</Text>
          <Text className={styles.counterLabel}>号取餐口</Text>
        </View>
        <View
          className={styles.statusBadge}
          style={{ backgroundColor: status.color + '20', color: status.color }}
        >
          <Text className={styles.statusText}>{status.label}</Text>
        </View>
      </View>

      <View className={styles.cardBody}>
        <View className={styles.currentNumberRow}>
          <Text className={styles.currentLabel}>当前叫号</Text>
          <Text className={styles.currentNumber}>
            {counter.currentNumber ? `${counter.prefix}${counter.currentNumber}` : '--'}
          </Text>
        </View>

        <View className={styles.statsRow}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{counter.waitingCount}</Text>
            <Text className={styles.statLabel}>等待</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{counter.avgWaitTime}</Text>
            <Text className={styles.statLabel}>分钟/单</Text>
          </View>
          <View className={styles.statDivider} />
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{counter.totalServed}</Text>
            <Text className={styles.statLabel}>已服务</Text>
          </View>
        </View>
      </View>
    </View>
  )
}

export default CounterCard
