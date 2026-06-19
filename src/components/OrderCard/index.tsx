import React from 'react'
import { View, Text } from '@tarojs/components'
import Taro from '@tarojs/taro'
import dayjs from 'dayjs'
import classnames from 'classnames'
import styles from './index.module.scss'
import { Order } from '@/types/order'

interface OrderCardProps {
  order: Order
  onClick?: () => void
  showCommission?: boolean
}

const statusConfig = {
  pending: { label: '待支付', color: 'var(--color-text-tertiary)' },
  preparing: { label: '制作中', color: 'var(--color-warning)' },
  ready: { label: '待取餐', color: 'var(--color-primary)' },
  served: { label: '已完成', color: 'var(--color-success)' },
  cancelled: { label: '已取消', color: 'var(--color-text-disabled)' }
}

const OrderCard: React.FC<OrderCardProps> = ({ order, onClick, showCommission }) => {
  const status = statusConfig[order.status]

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      Taro.navigateTo({
        url: `/pages/order-detail/index?id=${order.id}`
      })
    }
  }

  return (
    <View className={styles.orderCard} onClick={handleClick}>
      <View className={styles.cardHeader}>
        <View className={styles.orderInfo}>
          <Text className={styles.orderNo}>{order.orderNo}</Text>
          <Text className={styles.orderTime}>{dayjs(order.createdAt).format('MM-DD HH:mm')}</Text>
        </View>
        <View
          className={styles.statusBadge}
          style={{ backgroundColor: status.color + '20', color: status.color }}
        >
          <Text className={styles.statusText}>{status.label}</Text>
        </View>
      </View>

      <View className={styles.cardBody}>
        <View className={styles.stallRow}>
          <Text className={styles.stallName}>{order.stallName}</Text>
          <View className={styles.itemCount}>
            <Text className={styles.itemCountText}>共{order.items.length}件商品</Text>
          </View>
        </View>

        <View className={styles.itemList}>
          {order.items.slice(0, 2).map(item => (
            <View key={item.id} className={styles.itemRow}>
              <Text className={styles.itemName}>
                {item.name} ×{item.quantity}
              </Text>
              <Text className={styles.itemPrice}>¥{item.price * item.quantity}</Text>
            </View>
          ))}
          {order.items.length > 2 && (
            <Text className={styles.moreItems}>...等{order.items.length}件</Text>
          )}
        </View>
      </View>

      <View className={styles.cardFooter}>
        {showCommission ? (
          <View className={styles.commissionRow}>
            <View className={styles.commissionItem}>
              <Text className={styles.commissionLabel}>订单金额</Text>
              <Text className={styles.commissionValue}>¥{order.totalAmount.toFixed(2)}</Text>
            </View>
            <View className={styles.commissionItem}>
              <Text className={styles.commissionLabel}>平台抽成({(order.commissionRate * 100).toFixed(1)}%)</Text>
              <Text className={classnames(styles.commissionValue, styles.commissionColor)}>
                -¥{order.platformCommission.toFixed(2)}
              </Text>
            </View>
            <View className={styles.commissionItem}>
              <Text className={styles.commissionLabel}>档口收入</Text>
              <Text className={classnames(styles.commissionValue, styles.incomeColor)}>
                ¥{order.stallIncome.toFixed(2)}
              </Text>
            </View>
          </View>
        ) : (
          <View className={styles.totalRow}>
            <Text className={styles.totalLabel}>合计</Text>
            <Text className={styles.totalAmount}>¥{order.totalAmount.toFixed(2)}</Text>
          </View>
        )}
      </View>
    </View>
  )
}

export default OrderCard
