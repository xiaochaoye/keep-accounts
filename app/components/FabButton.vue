<script setup lang="ts">
defineProps<{
  icon: string
  label: string
}>()

defineEmits<{
  click: []
}>()
</script>

<template>
  <button
    class="fab"
    @click="$emit('click')"
  >
    <span class="fab-icon">{{ icon }}</span>
    <span>{{ label }}</span>
  </button>
</template>

<style scoped>
.fab {
  position: fixed;
  bottom: 32px;
  right: 32px;
  padding: 14px 24px;
  background: var(--color-bg-tertiary);
  border: 1px solid var(--color-border);
  border-radius: 24px;
  color: var(--color-text-primary);
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
  box-shadow: 0 4px 16px var(--color-shadow);
  transition: all 200ms cubic-bezier(0.4, 0, 0.2, 1);
  font-family: inherit;
  z-index: 40;
  animation: fadeInUp 0.5s ease-out 0.3s both;
}

.fab:hover {
  transform: translateY(-3px) scale(1.02);
  box-shadow: 0 8px 24px var(--color-shadow);
  border-color: var(--color-accent);
}

.fab:active {
  transform: translateY(-1px) scale(0.98);
}

.fab-icon {
  font-size: 18px;
}
</style>
