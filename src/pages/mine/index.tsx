import React, { useMemo } from 'react'
import { View, Text, Button } from '@tarojs/components'
import Taro from '@tarojs/taro'
import styles from './index.module.scss'
import { useOrderStore } from '@/store/orderStore'
import { useLedgerStore } from '@/store/ledgerStore'

const MinePage: React.FC = () => {
  const { orders } = useOrderStore()
  const { getTotalStats, getAllStallSales } = useLedgerStore()

  const stats = useMemo(() => {
    const totalStats = getTotalStats()
    const todayOrders = orders.filter(o => {
      const today = new Date()
      const orderDate = new Date(o.createdAt)
      return orderDate.toDateString() === today.toDateString()
    }).length
    return {
      totalOrders: orders.length,
      todayOrders,
      totalSales: totalStats.totalSales,
      totalIncome: totalStats.totalStallIncome
    }
  }, [orders, getTotalStats])

  const menuItems = [
    { icon: '📋', label: '我的订单', path: '' },
    { icon: '🏪', label: '档口管理', path: '' },
    { icon: '💰', label: '提现管理', path: '' },
    { icon: '📊', label: '数据统计', path: '' },
    { icon: '⚙️', label: '系统设置', path: '' },
    { icon: 'ℹ️', label: '关于我们', path: '' }
  ]

  return (
    <View className={styles.pageContainer}>
      <View className={styles.profileHeader}>
        <View className={styles.avatar}>
          <Text className={styles.avatarText}>管</Text>
        </View>
        <Text className={styles.userName}>美食广场管理员</Text>
        <Text className={styles.userRole}>运营管理账号</Text>
      </View>

      <View className={styles.statsSection}>
        <View className={styles.statsCard}>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{stats.todayOrders}</Text>
            <Text className={styles.statLabel}>今日订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>{stats.totalOrders}</Text>
            <Text className={styles.statLabel}>累计订单</Text>
          </View>
          <View className={styles.statItem}>
            <Text className={styles.statValue}>¥{Math.round(stats.totalIncome).toLocaleString()}</Text>
            <Text className={styles.statLabel}>累计收入</Text>
          </View>
        </View>
      </View>

      <View className={styles.menuSection}>
        <Text className={styles.menuTitle}>功能菜单</Text>
        <View className={styles.menuList}>
          {menuItems.map((item, index) => (
            <View
              key={index}
              className={styles.menuItem}
              onClick={() => {
                if (item.path) {
                  Taro.navigateTo({ url: item.path })
                } else {
                  Taro.showToast({ title: '功能开发中', icon: 'none' })
                }
              }}
            >
              <Text className={styles.menuIcon}>{item.icon}</Text>
              <Text className={styles.menuLabel}>{item.label}</Text>
              <Text className={styles.menuArrow}>›</Text>
            </View>
          ))}
        </View>
      </View>
    </View>
  )
}

export default MinePage
