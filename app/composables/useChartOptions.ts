import { computed } from 'vue'

const categoryColors = ['#6366f1', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#f97316']

export function useChartOptions() {
  const store = useTransactionStore()

  const pieOption = computed(() => {
    const data = store.todayCategoryTrend
    if (data.length === 0) {
      return null
    }
    return {
      tooltip: {
        trigger: 'item',
        formatter: '{b}: ¥{c} ({d}%)',
        backgroundColor: 'rgba(30,30,30,0.9)',
        borderColor: 'rgba(255,255,255,0.1)',
        textStyle: { color: '#fff', fontSize: 13 }
      },
      legend: {
        orient: 'horizontal',
        bottom: 0,
        textStyle: { color: '#999', fontSize: 11 },
        itemWidth: 10,
        itemHeight: 10,
        itemGap: 8
      },
      series: [{
        type: 'pie',
        radius: ['42%', '70%'],
        center: ['50%', '45%'],
        avoidLabelOverlap: true,
        itemStyle: {
          borderRadius: 6,
        },
        label: {
          show: false
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 14,
            fontWeight: 'bold',
            color: '#fff'
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0,0,0,0.3)'
          }
        },
        data: data.map((item, i) => ({
          name: item.name,
          value: item.value,
          itemStyle: { color: categoryColors[i % categoryColors.length] }
        }))
      }]
    }
  })

  const lineOption = computed(() => {
    const data = store.last7DaysTrend
    const hasData = data.some(d => d.amount > 0)
    if (!hasData) {
      return null
    }
    return {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          const p = params[0]
          return p ? `${p.name}<br/>支出: ¥${p.value.toFixed(2)}` : ''
        },
        backgroundColor: 'rgba(30,30,30,0.9)',
        borderColor: 'rgba(255,255,255,0.1)',
        textStyle: { color: '#fff', fontSize: 13 }
      },
      grid: {
        left: 40,
        right: 12,
        top: 12,
        bottom: 24
      },
      xAxis: {
        type: 'category',
        data: data.map(d => d.label),
        axisLine: { lineStyle: { color: '#333' } },
        axisTick: { show: false },
        axisLabel: { color: '#999', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        splitLine: { lineStyle: { color: 'rgba(255,255,255,0.05)' } },
        axisLabel: {
          color: '#999',
          fontSize: 11,
          formatter: (v: number) => v > 0 ? `¥${v}` : '0'
        }
      },
      series: [{
        type: 'line',
        data: data.map(d => d.amount),
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          width: 3,
          color: '#6366f1'
        },
        itemStyle: {
          color: '#6366f1',
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0, y: 0, x2: 0, y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(99,102,241,0.3)' },
              { offset: 1, color: 'rgba(99,102,241,0.02)' }
            ]
          }
        }
      }]
    }
  })

  return { pieOption, lineOption }
}
