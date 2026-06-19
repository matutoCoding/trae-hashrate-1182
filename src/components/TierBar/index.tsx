import React from 'react'
import { View, Text } from '@tarojs/components'
import styles from './index.module.scss'
import { CommissionTier } from '@/types/ledger'

interface TierBarProps {
  tiers: CommissionTier[]
  currentTierIndex: number
  currentSales: number
}

const TierBar: React.FC<TierBarProps> = ({ tiers, currentTierIndex, currentSales }) => {
  const currentTier = tiers[currentTierIndex]
  const nextTier = tiers[currentTierIndex + 1]

  let progressPercent = 100
  if (nextTier && nextTier.maxSales !== null) {
    const tierRange = nextTier.minSales - currentTier.minSales
    const progress = currentSales - currentTier.minSales
    progressPercent = Math.min(100, Math.max(0, (progress / tierRange) * 100))
  }

  return (
    <View className={styles.tierBar}>
      <View className={styles.tierHeader}>
        <View className={styles.currentTierInfo}>
          <Text className={styles.tierLabel}>当前档位</Text>
          <Text className={styles.tierName}>{currentTier.label}</Text>
          <Text className={styles.tierRate}>抽成 {(currentTier.rate * 100).toFixed(1)}%</Text>
        </View>
        {nextTier && (
          <View className={styles.nextTierInfo}>
            <Text className={styles.nextTierLabel}>下一目标</Text>
            <Text className={styles.nextTierName}>{nextTier.label}</Text>
            <Text className={styles.nextTierRate}>抽成 {(nextTier.rate * 100).toFixed(1)}%</Text>
          </View>
        )}
      </View>

      <View className={styles.progressContainer}>
        <View className={styles.progressTrack}>
          <View
            className={styles.progressFill}
            style={{ width: `${progressPercent}%` }}
          />
        </View>
        <View className={styles.progressLabels}>
          <Text className={styles.progressLabel}>¥{currentTier.minSales.toLocaleString()}</Text>
          {nextTier && nextTier.maxSales !== null ? (
            <Text className={styles.progressLabel}>¥{nextTier.minSales.toLocaleString()}</Text>
          ) : (
            <Text className={styles.progressLabel}>已达最高档</Text>
          )}
        </View>
      </View>

      {nextTier && nextTier.maxSales !== null && (
        <View className={styles.progressTip}>
          <Text className={styles.tipText}>
            再销售 ¥{(nextTier.minSales - currentSales).toLocaleString()} 即可升级至 {nextTier.label}
          </Text>
        </View>
      )}

      <View className={styles.tierList}>
        {tiers.map((tier, index) => (
          <View
            key={tier.id}
            className={`${styles.tierItem} ${index <= currentTierIndex ? styles.tierActive : ''}`}
          >
            <View className={styles.tierDot} />
            <View className={styles.tierContent}>
              <Text className={styles.tierItemName}>{tier.label}</Text>
              <Text className={styles.tierItemRange}>
                {tier.maxSales !== null
                  ? `¥${tier.minSales.toLocaleString()} - ¥${tier.maxSales.toLocaleString()}`
                  : `¥${tier.minSales.toLocaleString()}+`}
              </Text>
              <Text className={styles.tierItemRate}>抽成 {(tier.rate * 100).toFixed(1)}%</Text>
            </View>
          </View>
        ))}
      </View>
    </View>
  )
}

export default TierBar
