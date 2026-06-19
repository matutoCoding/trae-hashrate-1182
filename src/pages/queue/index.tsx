import React, { useState, useMemo } from 'react'
import { View, Text, ScrollView, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import classnames from 'classnames'
import styles from './index.module.scss'
import { useQueueStore } from '@/store/queueStore'
import { useOrderStore } from '@/store/orderStore'
import { useLedgerStore } from '@/store/ledgerStore'
import { stalls } from '@/data/stalls'
import { findOptimalCounter } from '@/utils/loadBalance'
import CounterCard from '@/components/CounterCard'
import QueueStatus from '@/components/QueueStatus'

const QueuePage: React.FC = () => {
  const { counters, queueNumbers, loadBalanceResult, setSelectedStall, takeNewNumber } = useQueueStore()
  const { createOrder } = useOrderStore()
  const { generateEntryFromOrder, entries } = useLedgerStore()
  const [selectedStall, setSelectedStallLocal] = useState<string | null>(null)

  const myQueueNumbers = useMemo(() => {
    return queueNumbers.filter(q => q.status === 'waiting' || q.status === 'calling').slice(0, 1)
  }, [queueNumbers])

  const filteredCounters = useMemo(() => {
    if (selectedStall) {
      return counters.filter(c => c.stallId === selectedStall)
    }
    return counters
  }, [counters, selectedStall])

  const handleSelectStall = (stallId: string | null) => {
    setSelectedStallLocal(stallId)
    setSelectedStall(stallId)
  }

  const handleTakeNumber = () => {
    if (!selectedStall) {
      Taro.showToast({ title: '请先选择档口', icon: 'none' })
      return
    }

    const activeCounters = counters.filter(c => c.status !== 'offline')
    if (activeCounters.length === 0) {
      Taro.showToast({ title: '暂时没有可用取餐口', icon: 'none', duration: 2000 })
      return
    }

    const lbResult = findOptimalCounter(counters, selectedStall)
    if (!lbResult.counterId) {
      Taro.showToast({ title: '暂时没有可用取餐口', icon: 'none', duration: 2000 })
      return
    }

    const stall = stalls.find(s => s.id === selectedStall)
    if (!stall) return

    const ledgerSalesForStall = entries
      .filter(e => e.stallId === stall.id)
      .reduce((sum, e) => sum + e.orderAmount, 0)
    const currentSales = stall.monthlySales + ledgerSalesForStall

    const mockItems = [
      {
        id: `item-${Date.now()}`,
        name: `${stall.category}招牌餐`,
        price: 35,
        quantity: 1,
        stallId: stall.id,
        stallName: stall.name
      }
    ]

    const order = createOrder({
      stallId: stall.id,
      stallName: stall.name,
      items: mockItems,
      currentSales
    })

    generateEntryFromOrder({
      orderId: order.id,
      orderNo: order.orderNo,
      stallId: stall.id,
      stallName: stall.name,
      orderAmount: order.totalAmount,
      currentSales
    })

    const queueNumber = takeNewNumber(stall.id, order.id)

    if (!queueNumber) {
      Taro.showToast({ title: '暂时没有可用取餐口', icon: 'none', duration: 2000 })
      return
    }

    Taro.showModal({
      title: '取号成功',
      content: `您的排队号是 ${queueNumber.prefix}${String(queueNumber.number).padStart(3, '0')}，请前往 ${loadBalanceResult?.reason || '推荐取餐口'}`,
      showCancel: false,
      confirmText: '知道了'
    })

    console.log('[QueuePage] 取号成功:', queueNumber.prefix + queueNumber.number, '订单号:', order.orderNo)
  }

  const recommendedCounterId = loadBalanceResult?.counterId
  const hasActiveCounters = counters.some(c => c.status !== 'offline')
  const canTakeNumber = !!selectedStall && hasActiveCounters

  return (
    <View className={styles.pageContainer}>
      <View className={styles.heroSection}>
        <Text className={styles.heroTitle}>美食广场取号</Text>
        <Text className={styles.heroSubtitle}>智能分配，快速取餐</Text>

        {myQueueNumbers.length > 0 ? (
          myQueueNumbers.map(qn => (
            <View key={qn.id} className={styles.myQueueCard}>
              <QueueStatus queueNumber={qn} showCounter />
            </View>
          ))
        ) : (
          <View className={styles.myQueueCard}>
            <Text className={styles.myQueueEmpty}>暂无排队号码，选择档口后取号</Text>
          </View>
        )}
      </View>

      <View className={styles.contentSection}>
        <Text className={styles.sectionTitle}>选择档口</Text>
        <ScrollView className={styles.stallScroll} scrollX enhanced showScrollbar={false}>
          <View className={styles.stallList}>
            <View
              className={classnames(styles.stallTag, !selectedStall && styles.active)}
              onClick={() => handleSelectStall(null)}
            >
              <Text className={styles.stallTagText}>全部</Text>
            </View>
            {stalls.map(stall => (
              <View
                key={stall.id}
                className={classnames(styles.stallTag, selectedStall === stall.id && styles.active)}
                onClick={() => handleSelectStall(stall.id)}
              >
                <Text className={styles.stallTagText}>{stall.name}</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {loadBalanceResult && (
          <View className={styles.balanceTip}>
            <Text className={styles.balanceTipText}>💡 {loadBalanceResult.reason}</Text>
          </View>
        )}

        <Text className={styles.sectionTitle}>取餐口状态</Text>
        <View className={styles.countersGrid}>
          {filteredCounters.map(counter => (
            <CounterCard
              key={counter.id}
              counter={counter}
              isRecommended={recommendedCounterId === counter.id}
            />
          ))}
        </View>
      </View>

      <View className={styles.bottomAction}>
        <Button
          className={classnames(styles.takeNumberBtn, !canTakeNumber && styles.disabled)}
          onClick={handleTakeNumber}
        >
          {!hasActiveCounters ? '暂无可用取餐口' : selectedStall ? '立即取号' : '请先选择档口'}
        </Button>
      </View>
    </View>
  )
}

export default QueuePage
