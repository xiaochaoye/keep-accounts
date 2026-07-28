import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Transaction {
  id: number
  category: string
  categoryName: string
  amount: number
  note: string
  timestamp: string
}

export interface CategoryTrend {
  name: string
  value: number
}

export interface DailyTrend {
  date: string
  label: string
  amount: number
}

export const useTransactionStore = defineStore(
  'keep-accounts',
  () => {
    // State
    const transactions = ref<Transaction[]>([])
    const selectedPlatform = ref<string>('feishu')
    const hasSeenGuide = ref(false)
    const lastSyncTime = ref<string>('')

    // Computed
    const todayCount = computed(() => {
      const today = new Date().toDateString()
      return transactions.value.filter(t => new Date(t.timestamp).toDateString() === today).length
    })

    const todayTotal = computed(() => {
      const today = new Date().toDateString()
      return transactions.value
        .filter(t => new Date(t.timestamp).toDateString() === today)
        .reduce((sum, t) => sum + t.amount, 0)
    })

    // 今日各分类消费分布（环形图数据）
    const todayCategoryTrend = computed<CategoryTrend[]>(() => {
      const today = new Date().toDateString()
      const todayTx = transactions.value.filter(t => new Date(t.timestamp).toDateString() === today)
      const map = new Map<string, number>()
      for (const t of todayTx) {
        map.set(t.categoryName, (map.get(t.categoryName) || 0) + t.amount)
      }
      return Array.from(map.entries()).map(([name, value]) => ({ name, value: Math.round(value * 100) / 100 }))
    })

    // 近7天每日支出趋势（折线图数据）
    const last7DaysTrend = computed<DailyTrend[]>(() => {
      const days: DailyTrend[] = []
      const now = new Date()
      for (let i = 6; i >= 0; i--) {
        const d = new Date(now)
        d.setDate(d.getDate() - i)
        const dateStr = d.toDateString()
        const label = `${d.getMonth() + 1}/${d.getDate()}`
        const amount = transactions.value
          .filter(t => new Date(t.timestamp).toDateString() === dateStr)
          .reduce((sum, t) => sum + t.amount, 0)
        days.push({ date: dateStr, label, amount: Math.round(amount * 100) / 100 })
      }
      return days
    })

    // Actions
    function addTransaction(record: Transaction) {
      transactions.value = [...transactions.value, record]
    }

    function setPlatform(platform: string) {
      selectedPlatform.value = platform
    }

    function markGuideSeen() {
      hasSeenGuide.value = true
    }

    function setLastSyncTime(time: string) {
      lastSyncTime.value = time
    }

    return {
      transactions,
      selectedPlatform,
      hasSeenGuide,
      lastSyncTime,
      todayCount,
      todayTotal,
      todayCategoryTrend,
      last7DaysTrend,
      addTransaction,
      setPlatform,
      markGuideSeen,
      setLastSyncTime
    }
  },
  {
    persist: {
      storage: piniaPluginPersistedstate.localStorage()
    }
  }
)
