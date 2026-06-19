import { Counter, LoadBalanceResult } from '@/types/queue'

export const findOptimalCounter = (
  counters: Counter[],
  stallId?: string
): LoadBalanceResult => {
  console.log('[LoadBalance] 开始计算最优取餐口, stallId:', stallId)

  const availableCounters = counters.filter(c => c.status !== 'offline')
  console.log('[LoadBalance] 可用取餐口数量:', availableCounters.length)

  if (availableCounters.length === 0) {
    return { counterId: '', reason: '暂无可用取餐口', score: 0 }
  }

  let targetCounters = availableCounters
  if (stallId) {
    const stallCounters = availableCounters.filter(c => c.stallId === stallId)
    if (stallCounters.length > 0) {
      targetCounters = stallCounters
    } else {
      console.log('[LoadBalance] 当前档口无专属取餐口，启用跨窗口调剂')
    }
  }

  const scored = targetCounters.map(counter => {
    let score = 100

    if (counter.status === 'idle') {
      score += 50
    } else if (counter.status === 'calling') {
      score += 20
    } else if (counter.status === 'busy') {
      score -= 30
    }

    score -= counter.waitingCount * 8
    score -= counter.avgWaitTime * 3

    if (stallId && counter.stallId !== stallId) {
      score -= 15
    }

    return {
      counterId: counter.id,
      score,
      counter
    }
  })

  scored.sort((a, b) => b.score - a.score)
  const best = scored[0]

  let reason = ''
  if (best.counter.status === 'idle') {
    reason = `${best.counter.name}当前空闲，可立即取餐`
  } else if (best.counter.waitingCount === 0) {
    reason = `${best.counter.name}无需排队`
  } else {
    reason = `${best.counter.name}排队${best.counter.waitingCount}人，预计${best.counter.avgWaitTime * best.counter.waitingCount}分钟`
  }

  console.log('[LoadBalance] 最优取餐口:', best.counter.name, '得分:', best.score, '原因:', reason)

  return {
    counterId: best.counterId,
    reason,
    score: best.score
  }
}

export const redistributeQueue = (
  sourceCounterId: string,
  targetCounterId: string,
  counters: Counter[]
): Counter[] => {
  console.log('[LoadBalance] 跨窗口调剂: 从', sourceCounterId, '调剂到', targetCounterId)
  return counters.map(c => {
    if (c.id === sourceCounterId && c.waitingCount > 0) {
      return { ...c, waitingCount: c.waitingCount - 1 }
    }
    if (c.id === targetCounterId) {
      return { ...c, waitingCount: c.waitingCount + 1 }
    }
    return c
  })
}
