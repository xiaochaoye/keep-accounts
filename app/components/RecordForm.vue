<script setup lang="ts">
import { useCategorySelect } from '~/composables/useCategorySelect'
import { useRecordForm } from '~/composables/useRecordForm'

const emit = defineEmits<{
  'submit-success': []
}>()

const {
  selectedCategory,
  isDropdownOpen,
  searchQuery,
  highlightedIndex,
  categorySearch,
  filteredCategories,
  selectedCategoryObj,
  toggleDropdown,
  closeDropdown,
  selectCategory,
  handleSelectKeydown,
  handleSearchKeydown
} = useCategorySelect()

const {
  amount,
  note,
  isSubmitting,
  showSuccess,
  showError,
  isOnline,
  pendingRecords,
  amountInput,
  noteInput,
  submitRecord,
  retrySync,
  handleAmountPaste,
  handleAmountInput,
  handleAmountKeydown,
  handleNoteKeydown
} = useRecordForm()

// 分类选择后聚焦金额输入
function onSelectCategory(value: string) {
  selectCategory(value)
  nextTick(() => {
    amountInput.value?.focus()
  })
}

// 金额 Enter 提交
function onAmountKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    e.preventDefault()
    doSubmit()
  } else {
    handleAmountKeydown(e)
  }
}

// 备注 Enter 提交
function onNoteKeydown(e: KeyboardEvent) {
  if (e.key === 'Enter') {
    e.preventDefault()
    doSubmit()
  } else {
    handleNoteKeydown(e)
  }
}

async function doSubmit() {
  await submitRecord(
    selectedCategory.value,
    selectedCategoryObj.value?.name || '其他'
  )
  if (showSuccess.value) {
    emit('submit-success')
  }
}

// 暴露 focus 方法供外部调用
function focusAmount() {
  amountInput.value?.focus()
}

defineExpose({ focusAmount, selectedCategory })
</script>

<template>
  <div class="form-card">
    <!-- 网络异常提示 -->
    <Transition name="error-fade">
      <div
        v-if="showError"
        class="error-banner"
      >
        <span class="error-text">
          <span>⚠️</span>
          <span>网络异常，已暂存，稍后重试</span>
        </span>
        <button
          class="retry-btn"
          @click="retrySync"
        >
          重试同步
        </button>
      </div>
    </Transition>

    <!-- 分类选择 -->
    <div class="form-group">
      <label class="form-label">分类</label>
      <div class="custom-select relative">
        <div
          class="select-trigger"
          tabindex="0"
          @click="toggleDropdown"
          @keydown="handleSelectKeydown"
        >
          <span>{{ selectedCategoryObj?.icon }} {{ selectedCategoryObj?.name }}</span>
          <span
            class="arrow"
            :class="{ 'rotate-180': isDropdownOpen }"
          >▼</span>
        </div>
        <Transition name="dropdown">
          <div
            v-show="isDropdownOpen"
            class="select-dropdown"
          >
            <div class="select-search">
              <input
                ref="categorySearch"
                v-model="searchQuery"
                type="text"
                placeholder="搜索分类..."
                autocomplete="off"
                @keydown="handleSearchKeydown"
              >
            </div>
            <div class="select-options">
              <div
                v-for="(cat, idx) in filteredCategories"
                :key="cat.value"
                class="select-option"
                :class="{ highlighted: highlightedIndex === idx }"
                @click="onSelectCategory(cat.value)"
              >
                <span>{{ cat.icon }} {{ cat.name }}</span>
                <span class="shortcut">{{ cat.shortcut.toUpperCase() }}</span>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </div>

    <!-- 金额输入 -->
    <div class="form-group">
      <label class="form-label">金额</label>
      <div class="amount-input-wrapper">
        <span class="currency-symbol">¥</span>
        <input
          ref="amountInput"
          v-model="amount"
          type="text"
          class="form-input amount"
          placeholder="0.00"
          inputmode="decimal"
          autocomplete="off"
          @paste="handleAmountPaste"
          @input="handleAmountInput"
          @keydown="onAmountKeydown"
        >
      </div>
    </div>

    <!-- 备注输入 -->
    <div class="form-group">
      <label class="form-label">
        备注 <span style="color: var(--color-text-muted); font-weight: 400;">(可选)</span>
      </label>
      <input
        ref="noteInput"
        v-model="note"
        type="text"
        class="form-input note"
        placeholder="可选：星巴克拿铁"
        autocomplete="off"
        @keydown="onNoteKeydown"
      >
    </div>

    <!-- 提交按钮 -->
    <button
      class="submit-btn"
      :disabled="isSubmitting"
      @click="doSubmit"
    >
      <span class="btn-icon">✅</span>
      <span>记一笔</span>
    </button>

    <!-- 成功反馈 -->
    <Transition name="success">
      <div
        v-if="showSuccess"
        class="success-feedback"
      >
        <div class="checkmark">
          ✓
        </div>
        <div class="feedback-text">
          已记录！
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.form-card {
  width: 100%;
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-border);
  border-radius: 16px;
  padding: 32px;
  box-shadow: 0 8px 32px var(--color-shadow);
  position: relative;
  overflow: hidden;
}

.form-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 3px;
  background: linear-gradient(90deg, var(--color-accent), transparent);
  opacity: 0.6;
}

.form-group {
  margin-bottom: 20px;
  position: relative;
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

/* 自定义下拉选择框 */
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

.select-search {
  padding: 12px 16px;
  border-bottom: 1px solid var(--color-border);
}

.select-search input {
  width: 100%;
  padding: 8px 12px;
  background: var(--color-bg-primary);
  border: 1px solid var(--color-border);
  border-radius: 8px;
  color: var(--color-text-primary);
  font-size: 14px;
  font-family: inherit;
  outline: none;
}

.select-search input:focus {
  border-color: var(--color-accent);
}

.select-search input::placeholder {
  color: var(--color-text-muted);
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

.select-option .shortcut {
  font-size: 11px;
  color: var(--color-text-muted);
  background: var(--color-bg-primary);
  padding: 2px 6px;
  border-radius: 4px;
  font-family: 'Space Mono', monospace;
}

.select-option:hover .shortcut,
.select-option.highlighted .shortcut {
  color: var(--color-accent);
  background: white;
}

/* 金额输入框 */
.amount-input-wrapper {
  position: relative;
  display: flex;
  align-items: center;
}

.currency-symbol {
  position: absolute;
  left: 16px;
  font-size: 18px;
  color: var(--color-text-muted);
  font-family: 'Space Mono', monospace;
  pointer-events: none;
  z-index: 2;
}

.form-input {
  width: 100%;
  padding: 14px 16px;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: 12px;
  color: var(--color-text-primary);
  font-size: 16px;
  font-family: inherit;
  outline: none;
  transition: all 150ms ease;
}

.form-input:hover {
  border-color: #4a4a4a;
}

.form-input:focus {
  border-color: var(--color-accent);
  box-shadow: 0 0 0 3px var(--color-accent-glow);
}

.form-input.amount {
  padding-left: 36px;
  font-family: 'Space Mono', monospace;
  font-size: 18px;
  font-weight: 700;
}

.form-input::placeholder {
  color: var(--color-text-muted);
  font-weight: 400;
}

.form-input.note {
  resize: none;
  min-height: 44px;
  line-height: 1.5;
}

/* 提交按钮 */
.submit-btn {
  width: 100%;
  padding: 16px 24px;
  background: linear-gradient(135deg, var(--color-accent) 0%, var(--color-accent-hover) 100%);
  border: none;
  border-radius: 24px;
  color: white;
  font-size: 17px;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  font-family: inherit;
  margin-top: 8px;
}

.submit-btn::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,0.15), transparent);
  transition: left 0.6s ease;
}

.submit-btn:hover::before {
  left: 100%;
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 24px var(--color-accent-glow);
}

.submit-btn:active {
  transform: translateY(0);
}

.submit-btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.submit-btn .btn-icon {
  font-size: 20px;
  transition: transform 150ms ease;
}

.submit-btn:hover .btn-icon {
  transform: scale(1.1);
}

/* 成功反馈 */
.success-feedback {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  background: var(--color-bg-secondary);
  border: 1px solid var(--color-success);
  border-radius: 16px;
  padding: 24px 40px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 10;
  box-shadow: 0 8px 32px var(--color-shadow);
  animation: successPop 1.2s ease-out forwards;
}

.success-feedback .checkmark {
  width: 48px;
  height: 48px;
  background: var(--color-success);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
}

.success-feedback .feedback-text {
  font-size: 16px;
  font-weight: 600;
  color: var(--color-success);
}

/* 网络异常提示 */
.error-banner {
  width: 100%;
  padding: 12px 16px;
  background: rgba(245, 158, 11, 0.1);
  border: 1px solid var(--color-warning);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 16px;
}

.error-banner .error-text {
  font-size: 13px;
  color: var(--color-warning);
  display: flex;
  align-items: center;
  gap: 8px;
}

.retry-btn {
  padding: 6px 14px;
  background: transparent;
  border: 1px solid var(--color-warning);
  border-radius: 8px;
  color: var(--color-warning);
  font-size: 13px;
  cursor: pointer;
  transition: all 150ms ease;
  font-family: inherit;
  white-space: nowrap;
}

.retry-btn:hover {
  background: var(--color-warning);
  color: var(--color-bg-primary);
}

@media (max-width: 640px) {
  .form-card {
    padding: 24px;
  }
}
</style>
