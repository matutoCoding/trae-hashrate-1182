import React from 'react'
import { View, Text } from '@tarojs/components'
import classnames from 'classnames'
import styles from './index.module.scss'
import { QueueNumber } from '@/types/queue'

interface QueueStatusProps {
  queueNumber: QueueNumber
  showCounter?: boolean
  size?: 'small' | 'medium' | 'large'
}

const statusConfig = {
  waiting: { label: '排队中', color: 'var(--color-primary)' },
  calling: { label: '叫号中', color: 'var(--color-warning)' },
  served: { label: '已取餐', color: 'var(--color-success)' },
  cancelled: { label: '已取消', color: 'var(--color-text-tertiary)' }
}

const QueueStatus: React.FC<QueueStatusProps> = ({ queueNumber, showCounter, size = 'medium' }) => {
  const status = statusConfig[queueNumber.status]

  return (
    <View className={classnames(styles.queueStatus, styles[size])}>
      <View className={styles.numberDisplay}>
        <Text className={styles.prefix}>{queueNumber.prefix}</Text>
        <Text className={styles.number}>{String(queueNumber.number).padStart(3, '0')}</Text>
      </View>

      <View
        className={styles.statusTag}
        style={{ backgroundColor: status.color + '20', color: status.color }}
      >
        <Text className={styles.statusText}>{status.label}</Text>
      </View>

      {queueNumber.status === 'waiting' && queueNumber.estimatedWaitTime > 0 && (
        <View className={styles.waitTime}>
          <Text className={styles.waitTimeText}>预计等待 {queueNumber.estimatedWaitTime} 分钟</Text>
        </View>
      )}

      {showCounter && queueNumber.counterId && (
        <View className={styles.counterInfo}>
          <Text className={styles.counterText}>分配至 {queueNumber.counterId.replace('c', '')}号取餐口</Text>
        </View>
      )}
    </View>
  )
}

export default QueueStatus
