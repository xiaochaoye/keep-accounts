<script setup lang="ts">
import type RecordForm from '~/components/RecordForm.vue'
import { useGlobalShortcuts } from '~/composables/useGlobalShortcuts'

const store = useTransactionStore()

const platforms = [
  { value: 'feishu', name: '飞书多维表格', icon: '📋', url: 'https://www.feishu.cn', disabled: false },
  { value: 'tencent', name: '腾讯文档', icon: '📊', url: 'https://docs.qq.com', disabled: true },
  { value: 'dingtalk', name: '钉钉文档', icon: '📎', url: 'https://www.dingtalk.com', disabled: true }
]

const currentPlatform = computed(() =>
  platforms.find(p => p.value === store.selectedPlatform) || platforms[0]
)

const showTrendModal = ref(false)
const showGuide = ref(false)
const recordFormRef = ref<InstanceType<typeof RecordForm> | null>(null)

// 全局快捷键
useGlobalShortcuts((category) => {
  if (recordFormRef.value) {
    recordFormRef.value.selectedCategory = category
  }
  nextTick(() => {
    recordFormRef.value?.focusAmount()
  })
})

// 初始化：客户端挂载后判断是否显示引导弹窗
// SSR 预渲染时 showGuide 必须为 false（否则水合不匹配）
// 用 watch 监听 store.hasSeenGuide，确保 persist 插件恢复数据后也能正确响应
onMounted(() => {
  if (!store.hasSeenGuide) {
    showGuide.value = true
  } else {
    recordFormRef.value?.focusAmount()
  }
})

// 防御：persist 插件异步恢复后 hasSeenGuide 从 false 变为 true 时，关闭引导
watch(() => store.hasSeenGuide, (seen) => {
  if (seen && showGuide.value) {
    showGuide.value = false
    nextTick(() => {
      recordFormRef.value?.focusAmount()
    })
  }
})

// 引导完成
function onGuideComplete() {
  nextTick(() => {
    recordFormRef.value?.focusAmount()
  })
}

// 点击外部关闭下拉
function onClickOutside(e: MouseEvent) {
  const target = e.target as HTMLElement
  if (!target.closest('.custom-select')) {
    // 下拉关闭逻辑已由各组件内部管理
  }
}
</script>

<template>
  <div
    class="min-h-screen flex flex-col items-center"
    @click="onClickOutside"
  >
    <!-- 顶部状态栏 -->
    <StatusBar
      :today-count="store.todayCount"
      :today-total="store.todayTotal"
      :platform-name="currentPlatform?.name ?? '飞书多维表格'"
      :last-sync-time="store.lastSyncTime || ''"
    />

    <!-- 主内容区 -->
    <div class="main-container">
      <!-- Logo -->
      <div class="logo">
        <h1>轻记账</h1>
        <p>3 秒记账，专注当下</p>
      </div>

      <!-- 表单卡片 -->
      <RecordForm ref="recordFormRef" />
    </div>

    <!-- 右下角悬浮按钮 -->
    <FabButton
      icon="📊"
      label="看趋势"
      @click="showTrendModal = true"
    />

    <!-- 趋势模态窗口 -->
    <TrendModal
      v-model:show="showTrendModal"
      :platform-name="currentPlatform?.name ?? '飞书多维表格'"
      :platform-url="currentPlatform?.url ?? 'https://www.feishu.cn'"
    />

    <!-- 首次引导弹窗 -->
    <GuideModal
      v-model:show="showGuide"
      :platforms="platforms"
      @guide-complete="onGuideComplete"
    />
  </div>
</template>

<style scoped>
.main-container {
  width: 100%;
  max-width: 500px;
  padding: 48px 24px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  animation: fadeInUp 0.6s ease-out 0.1s both;
}

.logo {
  text-align: center;
  margin-bottom: 8px;
}

.logo h1 {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: -0.5px;
  background: linear-gradient(135deg, var(--color-text-primary) 0%, var(--color-text-secondary) 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.logo p {
  font-size: 14px;
  color: var(--color-text-muted);
  margin-top: 4px;
  font-weight: 300;
}

@media (max-width: 640px) {
  .main-container {
    padding: 32px 16px;
  }
}
</style>
