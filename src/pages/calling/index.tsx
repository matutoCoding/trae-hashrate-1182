import React, { useMemo } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import dayjs from 'dayjs'
import styles from './index.module.scss'
import { useQueueStore } from '@/store/queueStore'
import StatCard from '@/components/StatCard'
import CounterCard from '@/components/CounterCard'

const CallingPage: React.FC = () => {
  const { counters, queueNumbers, callNextNumber, markAsServed, transferQueueNumber, toggleCounterStatus, refreshLoadBalance } = useQueueStore()

  const stats = useMemo(() => {
    const waiting = queueNumbers.filter(q => q.status === 'waiting').length
    const calling = queueNumbers.filter(q => q.status === 'calling').length
    const served = queueNumbers.filter(q => q.status === 'served').length
    const activeCounters = counters.filter(c => c.status !== 'offline').length
    return { waiting, calling, served, activeCounters }
  }, [queueNumbers, counters])

  const currentCalling = useMemo(() => {
    return queueNumbers.find(q => q.status === 'calling')
  }, [queueNumbers])

  const waitingList = useMemo(() => {
    return queueNumbers
      .filter(q => q.status === 'waiting')
      .sort((a, b) => a.number - b.number)
      .slice(0, 8)
  }, [queueNumbers])

  const handleCallNext = () => {
    if (currentCalling?.counterId) {
      callNextNumber(currentCalling.counterId)
      Taro.showToast({ title: '已叫下一位', icon: 'success' })
    } else if (counters.some(c => c.waitingCount > 0)) {
      const availableCounter = counters.find(c => c.waitingCount > 0)
      if (availableCounter) {
        callNextNumber(availableCounter.id)
        Taro.showToast({ title: '已叫下一位', icon: 'success' })
      }
    } else {
      Taro.showToast({ title: '暂无等待中的号码', icon: 'none' })
    }
  }

  const handleMarkServed = () => {
    if (currentCalling) {
      markAsServed(currentCalling.id)
      Taro.showToast({ title: '已确认取餐', icon: 'success' })
    }
  }

  const handleTransfer = (queueId: string) => {
    Taro.showActionSheet({
      itemList: counters.filter(c => c.status !== 'offline').map(c => c.name),
      success: (res) => {
        const targetCounter = counters.filter(c => c.status !== 'offline')[res.tapIndex]
        if (targetCounter) {
          transferQueueNumber(queueId, targetCounter.id)
          Taro.showToast({ title: `已调剂至${targetCounter.name}`, icon: 'success' })
          console.log('[CallingPage] 跨窗口调剂:', queueId, '→', targetCounter.id)
        }
      }
    })
  }

  const handleToggleCounter = (counterId: string) => {
    toggleCounterStatus(counterId)
    refreshLoadBalance()
  }

  return (
    <View className={styles.pageContainer}>
      <View className={styles.statsRow}>
        <StatCard title="等待中" value={stats.waiting} unit="人" color="warning" />
        <StatCard title="叫号中" value={stats.calling} unit="人" color="primary" />
        <StatCard title="已完成" value={stats.served} unit="人" color="success" />
        <StatCard title="在线窗口" value={stats.activeCounters} unit="个" color="commission" />
      </View>

      {currentCalling && (
        <View className={styles.countersSection}>
          <View className={styles.currentCalling}>
            <Text className={styles.callingLabel}>📢 正在叫号</Text>
            <Text className={styles.callingNumber}>
              {currentCalling.prefix}{String(currentCalling.number).padStart(3, '0')}
            </Text>
            <Text className={styles.callingCounter}>
              {counters.find(c => c.id === currentCalling.counterId)?.name || '取餐口'}
            </Text>
            <View className={styles.callActions}>
              <Button className={`${styles.actionBtn} ${styles.markServedBtn}`} onClick={handleMarkServed}>
                确认取餐
              </Button>
              <Button className={`${styles.actionBtn} ${styles.callNextBtn}`} onClick={handleCallNext}>
                叫下一位
              </Button>
            </View>
          </View>
        </View>
      )}

      <View className={styles.countersSection}>
        <View className={styles.sectionHeader}>
          <Text className={styles.sectionTitle}>取餐口管理</Text>
          <Button className={styles.refreshBtn} onClick={refreshLoadBalance}>
            刷新负载
          </Button>
        </View>
        {counters.map(counter => (
          <View key={counter.id} className={styles.counterListItem}>
            <View className={styles.counterInfo}>
              <Text className={styles.counterName}>{counter.name}</Text>
              <View className={styles.counterStats}>
                <Text className={styles.counterStat}>
                  等待 <Text className={styles.counterStatValue}>{counter.waitingCount}</Text>
                </Text>
                <Text className={styles.counterStat}>
                  已服务 <Text className={styles.counterStatValue}>{counter.totalServed}</Text>
                </Text>
                <Text className={styles.counterStat}>
                  均时 <Text className={styles.counterStatValue}>{counter.avgWaitTime}分</Text>
                </Text>
              </View>
            </View>
            <View className={styles.counterActions}>
              <Button
                className={`${styles.miniBtn} ${styles.primaryMiniBtn}`}
                onClick={() => callNextNumber(counter.id)}
              >
                叫号
              </Button>
              <Button
                className={`${styles.miniBtn} ${styles.ghostMiniBtn}`}
                onClick={() => handleToggleCounter(counter.id)}
              >
                {counter.status === 'offline' ? '启用' : '暂停'}
              </Button>
            </View>
          </View>
        ))}
      </View>

      <View className={styles.queueListSection}>
        <Text className={styles.queueListTitle}>等待队列</Text>
        {waitingList.length > 0 ? (
          waitingList.map(qn => {
            const counter = counters.find(c => c.id === qn.counterId)
            return (
              <View key={qn.id} className={styles.queueItem}>
                <Text className={styles.queueNumber}>
                  {qn.prefix}{String(qn.number).padStart(3, '0')}
                </Text>
                <View className={styles.queueInfo}>
                  <Text className={styles.queueStall}>
                    {counter?.name || '待分配'}
                  </Text>
                  <Text className={styles.queueTime}>
                    {dayjs(qn.createdAt).format('HH:mm')}取号 · 预计等待 {qn.estimatedWaitTime} 分钟
                  </Text>
                </View>
                <Button
                  className={styles.transferBtn}
                  onClick={() => handleTransfer(qn.id)}
                >
                  调剂
                </Button>
              </View>
            )
          })
        ) : (
          <View style={{ padding: '40rpx 0', textAlign: 'center' }}>
            <Text style={{ color: 'var(--color-text-tertiary)', fontSize: '24rpx' }}>暂无等待中的号码</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default CallingPage
