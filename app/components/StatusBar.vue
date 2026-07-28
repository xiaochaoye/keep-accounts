<script setup lang="ts">
defineProps<{
  todayCount: number
  todayTotal: number
  platformName: string
  lastSyncTime: string
}>()

function formatAmount(val: number): string {
  return `¥${val.toFixed(0)}`
}
</script>

<template>
  <div class="status-bar">
    <div class="status-left">
      <span>今日已记 <span>{{ todayCount }}</span> 笔</span>
      <span class="status-divider">|</span>
      <span>总支出 <span class="status-amount">{{ formatAmount(todayTotal) }}</span></span>
    </div>
    <div
      class="status-right group"
      :title="`最后同步: ${lastSyncTime || '未同步'}`"
    >
      <span class="sync-icon">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      </span>
      <span class="sync-text">synced to {{ platformName }}</span>
      <div class="sync-tooltip">
        最后同步: <span>{{ lastSyncTime || '未同步' }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.status-bar {
  width: 100%;
  max-width: 600px;
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 13px;
  color: var(--color-text-secondary);
  border-bottom: 1px solid var(--color-border);
  margin-top: 20px;
  animation: fadeInDown 0.5s ease-out;
}

.status-left {
  display: flex;
  align-items: center;
  gap: 8px;
}

.status-divider {
  color: var(--color-text-muted);
}

.status-amount {
  color: var(--color-text-primary);
  font-weight: 500;
  font-family: 'Space Mono', monospace;
}

.status-right {
  display: flex;
  align-items: center;
  gap: 6px;
  cursor: pointer;
  position: relative;
  padding: 4px 8px;
  border-radius: 8px;
  transition: background 150ms ease;
}

.status-right:hover {
  background: var(--color-bg-secondary);
}

.sync-icon {
  width: 16px;
  height: 16px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.sync-icon svg {
  width: 100%;
  height: 100%;
}

.sync-text {
  color: var(--color-success);
}

.sync-tooltip {
  position: absolute;
  top: calc(100% + 8px);
  right: 0;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  padding: 8px 12px;
  font-size: 12px;
  color: var(--color-text-secondary);
  white-space: nowrap;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-4px);
  transition: all 150ms ease;
  z-index: 100;
  box-shadow: 0 4px 12px var(--color-shadow);
}

.status-right:hover .sync-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}
</style>
