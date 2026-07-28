<script setup lang="ts">
import { useChartOptions } from '~/composables/useChartOptions'

defineProps<{
  show: boolean
  platformName: string
  platformUrl: string
}>()

const emit = defineEmits<{
  'update:show': [value: boolean]
}>()

const { pieOption, lineOption } = useChartOptions()

function close() {
  emit('update:show', false)
}
</script>

<template>
  <Transition name="modal">
    <div
      v-if="show"
      class="modal-overlay"
      @click="close"
    >
      <div
        class="modal-content"
        @click.stop
      >
        <div class="modal-header">
          <h2 class="modal-title">
            消费趋势
          </h2>
          <button
            class="modal-close"
            @click="close"
          >
            ×
          </button>
        </div>
        <div class="charts-grid">
          <div class="chart-card">
            <h3>今日消费分布</h3>
            <div class="chart-container">
              <client-only>
                <v-chart
                  v-if="pieOption"
                  :option="pieOption"
                  autoresize
                  class="chart-instance"
                />
                <div
                  v-else
                  class="chart-empty"
                >
                  <div class="empty-icon">🍩</div>
                  <div class="empty-text">今日暂无消费记录</div>
                </div>
              </client-only>
            </div>
          </div>
          <div class="chart-card">
            <h3>近7天支出趋势</h3>
            <div class="chart-container">
              <client-only>
                <v-chart
                  v-if="lineOption"
                  :option="lineOption"
                  autoresize
                  class="chart-instance"
                />
                <div
                  v-else
                  class="chart-empty"
                >
                  <div class="empty-icon">📈</div>
                  <div class="empty-text">近7天暂无消费记录</div>
                </div>
              </client-only>
            </div>
          </div>
        </div>
        <div class="modal-footer">
          <a
            :href="platformUrl"
            target="_blank"
            class="open-sheet-btn"
          >
            <span>📋</span>
            <span>打开{{ platformName }}</span>
          </a>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal-content {
  width: 90%;
  max-width: 851px;
  max-height: 100vh;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 32px;
  overflow-y: auto;
  box-shadow: 0 24px 64px var(--color-shadow);
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}

.modal-title {
  font-size: 20px;
  font-weight: 700;
}

.modal-close {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: none;
  background: var(--color-bg-tertiary);
  color: var(--color-text-secondary);
  font-size: 20px;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 150ms ease;
  font-family: inherit;
}

.modal-close:hover {
  background: var(--color-danger);
  color: white;
}

.charts-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  margin-bottom: 24px;
}

.chart-card {
  background: var(--color-bg-tertiary);
  border-radius: 12px;
  padding: 20px;
  border: 1px solid var(--color-border);
}

.chart-card h3 {
  font-size: 14px;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 16px;
}

.chart-container {
  width: 100%;
  height: 200px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.chart-instance {
  width: 100%;
  height: 100%;
}

.chart-empty {
  text-align: center;
  color: var(--color-text-muted);
  font-size: 14px;
}

.chart-empty .empty-icon {
  font-size: 48px;
  margin-bottom: 8px;
  opacity: 0.5;
}

.chart-empty .empty-text {
  font-size: 13px;
}

.modal-footer {
  display: flex;
  justify-content: center;
  padding-top: 16px;
  border-top: 1px solid var(--color-border);
}

.open-sheet-btn {
  padding: 12px 24px;
  background: transparent;
  border: 1px solid var(--color-accent);
  border-radius: 12px;
  color: var(--color-accent);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  transition: all 150ms ease;
  font-family: inherit;
  text-decoration: none;
}

.open-sheet-btn:hover {
  background: var(--color-accent);
  color: white;
}

@media (max-width: 640px) {
  .charts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
