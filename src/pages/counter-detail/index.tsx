import React, { useMemo } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import dayjs from 'dayjs'
import styles from './index.module.scss'
import { useQueueStore } from '@/store/queueStore'

const statusMap: Record<string, { label: string }> = {
  idle: { label: '空闲' },
  calling: { label: '叫号中' },
  busy: { label: '繁忙' },
  offline: { label: '离线' }
}

const CounterDetailPage: React.FC = () => {
  const router = useRouter()
  const counterId = router.params.id
  const { counters, queueNumbers, callNextNumber, markAsServed, toggleCounterStatus } = useQueueStore()

  const counter = useMemo(() => {
    return counters.find(c => c.id === counterId)
  }, [counters, counterId])

  const counterQueueNumbers = useMemo(() => {
    return queueNumbers
      .filter(q => q.counterId === counterId)
      .sort((a, b) => {
        const statusOrder = { calling: 0, waiting: 1, served: 2, cancelled: 3 }
        return (statusOrder[a.status] ?? 0) - (statusOrder[b.status] ?? 0)
      })
  }, [queueNumbers, counterId])

  const callingNumber = counterQueueNumbers.find(q => q.status === 'calling')

  if (!counter) {
    return (
      <View className={styles.pageContainer}>
        <Text>取餐口不存在</Text>
      </View>
    )
  }

  return (
    <View className={styles.pageContainer}>
      <View className={styles.counterHeader}>
        <Text className={styles.counterNumber}>{counter.number}号</Text>
        <Text className={styles.counterName}>{counter.name}</Text>
        <View className={styles.counterStatus}>
          <Text className={styles.counterStatusText}>
            {statusMap[counter.status]?.label || counter.status}
          </Text>
        </View>
      </View>

      <View className={styles.statsGrid}>
        <View className={styles.statBox}>
          <Text className={styles.statValue}>{counter.waitingCount}</Text>
          <Text className={styles.statLabel}>等待中</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statValue}>{counter.avgWaitTime}</Text>
          <Text className={styles.statLabel}>平均等待(分)</Text>
        </View>
        <View className={styles.statBox}>
          <Text className={styles.statValue}>{counter.totalServed}</Text>
          <Text className={styles.statLabel}>已服务</Text>
        </View>
      </View>

      <Text className={styles.sectionTitle}>排队列表</Text>
      <View className={styles.queueList}>
        {counterQueueNumbers.length > 0 ? (
          counterQueueNumbers.map(qn => (
            <View key={qn.id} className={styles.queueItem}>
              <Text className={styles.queueNum}>
                {qn.prefix}{String(qn.number).padStart(3, '0')}
              </Text>
              <View className={styles.queueStatus}>
                <Text
                  className={`${styles.queueStatusTag} ${
                    qn.status === 'calling'
                      ? styles.callingTag
                      : qn.status === 'waiting'
                      ? styles.waitingTag
                      : styles.servedTag
                  }`}
                >
                  {qn.status === 'calling' ? '叫号中' : qn.status === 'waiting' ? '等待中' : '已取餐'}
                </Text>
                <Text className={styles.queueTime}>
                  {dayjs(qn.createdAt).format('HH:mm')}取号
                  {qn.status === 'waiting' && ` · 预计${qn.estimatedWaitTime}分钟`}
                </Text>
              </View>
              {qn.status === 'calling' && (
                <Button
                  className={`${styles.actionBtn} ${styles.ghostBtn}`}
                  style={{ flex: 'none', width: '140rpx', height: '64rpx', fontSize: '24rpx', marginLeft: '16rpx' }}
                  onClick={() => markAsServed(qn.id)}
                >
                  确认取餐
                </Button>
              )}
            </View>
          ))
        ) : (
          <View style={{ padding: '48rpx 0', textAlign: 'center' }}>
            <Text style={{ color: 'var(--color-text-tertiary)', fontSize: '24rpx' }}>暂无排队号码</Text>
          </View>
        )}
      </View>

      <View className={styles.actionsRow}>
        <Button
          className={`${styles.actionBtn} ${styles.ghostBtn}`}
          onClick={() => toggleCounterStatus(counter.id)}
        >
          {counter.status === 'offline' ? '启用取餐口' : '暂停服务'}
        </Button>
        <Button
          className={`${styles.actionBtn} ${styles.primaryBtn}`}
          onClick={() => {
            callNextNumber(counter.id)
            Taro.showToast({ title: '已叫下一位', icon: 'success' })
          }}
        >
          叫下一位
        </Button>
      </View>
    </View>
  )
}

export default CounterDetailPage
