import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'

interface StatCardProps {
  title: string
  value: string | number
  unit?: string
  trend?: string
  color?: 'primary' | 'success' | 'warning' | 'error' | 'commission'
  onClick?: () => void
}

const colorMap = {
  primary: 'var(--color-primary)',
  success: 'var(--color-success)',
  warning: 'var(--color-warning)',
  error: 'var(--color-error)',
  commission: 'var(--color-commission)'
}

const StatCard: React.FC<StatCardProps> = ({ title, value, unit, trend, color = 'primary', onClick }) => {
  const valueColor = colorMap[color]

  return (
    <View className={classnames(styles.statCard, onClick && styles.clickable)} onClick={onClick}>
      <Text className={styles.title}>{title}</Text>
      <View className={styles.valueRow}>
        <Text className={styles.value} style={{ color: valueColor }}>
          {typeof value === 'number' ? value.toLocaleString() : value}
        </Text>
        {unit && <Text className={styles.unit}>{unit}</Text>}
      </View>
      {trend && (
        <Text className={styles.trend}>{trend}</Text>
      )}
    </View>
  )
}

export default StatCard
