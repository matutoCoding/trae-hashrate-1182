import React, { useMemo } from 'react'
import { View, Text } from '@tarojs/components'
import Taro, { useRouter } from '@tarojs/taro'
import dayjs from 'dayjs'
import styles from './index.module.scss'
import { useOrderStore } from '@/store/orderStore'
import { useLedgerStore } from '@/store/ledgerStore'

const statusMap: Record<string, { label: string }> = {
  pending: { label: '待支付' },
  preparing: { label: '制作中' },
  ready: { label: '待取餐' },
  served: { label: '已完成' },
  cancelled: { label: '已取消' }
}

const OrderDetailPage: React.FC = () => {
  const router = useRouter()
  const orderId = router.params.id
  const { getOrderById } = useOrderStore()
  const { entries } = useLedgerStore()

  const order = useMemo(() => {
    return getOrderById(orderId || '')
  }, [getOrderById, orderId])

  const ledgerEntry = useMemo(() => {
    return entries.find(e => e.orderId === orderId)
  }, [entries, orderId])

  if (!order) {
    return (
      <View className={styles.pageContainer}>
        <Text>订单不存在</Text>
      </View>
    )
  }

  return (
    <View className={styles.pageContainer}>
      <View className={styles.orderHeader}>
        <Text className={styles.orderStatus}>
          {statusMap[order.status]?.label || order.status}
        </Text>
        <Text className={styles.orderNo}>订单号：{order.orderNo}</Text>
        <Text className={styles.orderAmount}>¥{order.totalAmount.toFixed(2)}</Text>
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>{order.stallName}</Text>
        {order.items.map(item => (
          <View key={item.id} className={styles.itemRow}>
            <Text className={styles.itemName}>{item.name}</Text>
            <View>
              <Text className={styles.itemPrice}>¥{item.price}</Text>
              <Text className={styles.itemQty}> ×{item.quantity}</Text>
            </View>
          </View>
        ))}
      </View>

      <View className={styles.card}>
        <Text className={styles.cardTitle}>订单信息</Text>
        <View className={styles.infoRow}>
          <Text className={styles.infoLabel}>下单时间</Text>
          <Text className={styles.infoValue}>{dayjs(order.createdAt).format('YYYY-MM-DD HH:mm:ss')}</Text>
        </View>
        {order.paidAt && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>支付时间</Text>
            <Text className={styles.infoValue}>{dayjs(order.paidAt).format('YYYY-MM-DD HH:mm:ss')}</Text>
          </View>
        )}
        {order.servedAt && (
          <View className={styles.infoRow}>
            <Text className={styles.infoLabel}>完成时间</Text>
            <Text className={styles.infoValue}>{dayjs(order.servedAt).format('YYYY-MM-DD HH:mm:ss')}</Text>
          </View>
        )}
      </View>

      <View className={`${styles.card} ${styles.commissionSection}`}>
        <View className={styles.commissionBadge}>
          <Text className={styles.commissionBadgeText}>
            {ledgerEntry?.tierLabel || '分账明细'}
          </Text>
        </View>
        <View className={styles.commissionRow}>
          <Text className={styles.commissionLabel}>订单金额</Text>
          <Text className={styles.commissionAmount}>¥{order.totalAmount.toFixed(2)}</Text>
        </View>
        <View className={styles.commissionRow}>
          <Text className={styles.commissionLabel}>
            抽成比例 ({(order.commissionRate * 100).toFixed(1)}%)
          </Text>
          <Text className={`${styles.commissionAmount} ${styles.platformCommission}`}>
            -¥{order.platformCommission.toFixed(2)}
          </Text>
        </View>
        <View className={`${styles.commissionRow} ${styles.totalRow}`}>
          <Text className={styles.commissionLabel}>档口实收</Text>
          <Text className={`${styles.commissionAmount} ${styles.stallIncome}`}>
            ¥{order.stallIncome.toFixed(2)}
          </Text>
        </View>
      </View>
    </View>
  )
}

export default OrderDetailPage
