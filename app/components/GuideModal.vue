<script setup lang="ts">
import { categories } from '~/composables/useCategorySelect'

interface Platform {
  value: string
  name: string
  icon: string
  url: string
  disabled: boolean
}

const props = defineProps<{
  show: boolean
  platforms: Platform[]
}>()

const emit = defineEmits<{
  'update:show': [value: boolean]
  'guide-complete': [platform: string]
}>()

const store = useTransactionStore()

const guideSelectedPlatform = ref('feishu')
const isPlatformDropdownOpen = ref(false)

function handleGuideAction() {
  store.setPlatform(guideSelectedPlatform.value)
  store.markGuideSeen()
  emit('update:show', false)
  emit('guide-complete', guideSelectedPlatform.value)
}

function togglePlatformDropdown() {
  isPlatformDropdownOpen.value = !isPlatformDropdownOpen.value
}

function closePlatformDropdown() {
  isPlatformDropdownOpen.value = false
}

function selectPlatform(value: string) {
  guideSelectedPlatform.value = value
  store.setPlatform(value)
  closePlatformDropdown()
}
</script>

<template>
  <Transition name="guide">
    <div
      v-if="show"
      class="guide-overlay"
    >
      <div class="guide-content">
        <div class="guide-icon">
          🚀
        </div>
        <h2 class="guide-title">
          欢迎使用轻记账
        </h2>
        <p class="guide-desc">
          选择你要同步的云文档平台，开始高效记账之旅
        </p>
        <div class="guide-steps">
          <div class="guide-step">
            <span class="step-number">1</span>
            <span>选择云文档平台</span>
          </div>
          <div class="guide-step">
            <span class="step-number">2</span>
            <span>授权并选择要同步的表格</span>
          </div>
          <div class="guide-step">
            <span class="step-number">3</span>
            <span>开始记账，数据自动同步</span>
          </div>
        </div>
        <div class="platform-select-wrapper">
          <label class="form-label">选择同步平台</label>
          <div class="platform-select custom-select relative">
            <div
              class="select-trigger"
              tabindex="0"
              @click="togglePlatformDropdown"
            >
              <span>{{ platforms.find(p => p.value === guideSelectedPlatform)?.name }}</span>
              <span
                class="arrow"
                :class="{ 'rotate-180': isPlatformDropdownOpen }"
              >▼</span>
            </div>
            <Transition name="dropdown">
              <div
                v-show="isPlatformDropdownOpen"
                class="select-dropdown"
              >
                <div class="select-options">
                  <div
                    v-for="p in platforms"
                    :key="p.value"
                    class="select-option"
                    :class="{ 'is-disabled': p.disabled }"
                    @click="!p.disabled && selectPlatform(p.value)"
                  >
                    <span>{{ p.icon }} {{ p.name }}</span>
                    <span
                      v-if="p.disabled"
                      class="coming-soon"
                    >敬请期待</span>
                  </div>
                </div>
              </div>
            </Transition>
          </div>
        </div>
        <button
          class="guide-btn"
          @click="handleGuideAction"
        >
          授权并连接
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.guide-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
}

.guide-content {
  width: 90%;
  max-width: 420px;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 40px;
  text-align: center;
  box-shadow: 0 24px 64px var(--color-shadow);
}

.guide-icon {
  width: 64px;
  height: 64px;
  background: linear-gradient(135deg, var(--color-accent), var(--color-accent-hover));
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0 auto 20px;
  font-size: 28px;
}

.guide-title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 12px;
}

.guide-desc {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.6;
  margin-bottom: 24px;
}

.guide-steps {
  text-align: left;
  background: var(--color-bg-tertiary);
  border-radius: 12px;
  padding: 16px 20px;
  margin-bottom: 24px;
}

.guide-step {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 0;
  font-size: 14px;
  color: var(--color-text-secondary);
}

.guide-step:not(:last-child) {
  border-bottom: 1px solid var(--color-border);
}

.step-number {
  width: 24px;
  height: 24px;
  background: var(--color-accent);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;
  font-weight: 700;
  color: white;
  flex-shrink: 0;
}

.platform-select-wrapper {
  margin-bottom: 24px;
  text-align: left;
}

.platform-select-wrapper .form-label {
  margin-bottom: 8px;
}

.guide-btn {
  width: 100%;
  padding: 14px 24px;
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%);
  border: none;
  border-radius: 24px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
}

.guide-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--color-accent-glow);
}

/* 共用下拉样式（GuideModal 内部也需要） */
.custom-select {
  position: relative;
  width: 100%;
}

.select-trigger {
  width: 100%;
  padding: 14px 16px;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-text-primary);
  font-size: 16px;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: all 150ms ease;
  font-family: inherit;
}

.select-trigger:hover,
.select-trigger.active {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.select-trigger .arrow {
  transition: transform 150ms ease;
  color: var(--color-text-muted);
}

.select-trigger .arrow.rotate-180 {
  transform: rotate(180deg);
}

.select-dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  right: 0;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  max-height: 280px;
  overflow-y: auto;
  opacity: 1;
  z-index: 50;
  box-shadow: 0 8px 24px var(--color-shadow);
}

.select-options {
  padding: 4px;
}

.select-option {
  padding: 10px 16px;
  cursor: pointer;
  border-radius: 8px;
  transition: all 150ms ease;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
}

.select-option:hover,
.select-option.highlighted {
  background: var(--color-accent);
  color: white;
}

.select-option.is-disabled {
  opacity: 0.45;
  cursor: not-allowed;
}

.select-option.is-disabled:hover {
  background: transparent;
  color: inherit;
}

.coming-soon {
  font-size: 11px;
  color: var(--color-text-muted);
  background: var(--color-bg-primary);
  padding: 2px 8px;
  border-radius: 4px;
  white-space: nowrap;
}

.select-option.is-disabled:hover .coming-soon {
  color: var(--color-warning);
  background: rgba(245, 158, 11, 0.1);
}

.form-label {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: var(--color-text-secondary);
  margin-bottom: 8px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}
</style>
