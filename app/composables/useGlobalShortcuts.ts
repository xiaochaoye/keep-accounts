import { onMounted, onUnmounted } from 'vue'

const SHORTCUTS: Record<string, string> = {
  z: 'breakfast', l: 'lunch', d: 'dinner',
  j: 'transport', k: 'coffee', g: 'shopping',
  y: 'entertainment', q: 'other'
}

export function useGlobalShortcuts(onTrigger: (category: string) => void) {
  function handleGlobalShortcut(e: KeyboardEvent) {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return

    const key = e.key.toLowerCase()
    if (SHORTCUTS[key] && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault()
      onTrigger(SHORTCUTS[key])
    }
  }

  onMounted(() => {
    document.addEventListener('keydown', handleGlobalShortcut)
  })

  onUnmounted(() => {
    document.removeEventListener('keydown', handleGlobalShortcut)
  })
}
