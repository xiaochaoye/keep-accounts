import { ref, nextTick } from 'vue'
import type { Transaction } from '~/stores/transactions'

export function useRecordForm() {
  const store = useTransactionStore()

  const amount = ref('')
  const note = ref('')
  const isSubmitting = ref(false)
  const showSuccess = ref(false)
  const showError = ref(false)
  const isOnline = ref(true)
  const pendingRecords = ref<Transaction[]>([])

  const amountInput = ref<HTMLInputElement | null>(null)
  const noteInput = ref<HTMLInputElement | null>(null)

  function simulateApiCall(): Promise<void> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (Math.random() > 0.1) {
          resolve()
        } else {
          reject(new Error('Network error'))
        }
      }, 300)
    })
  }

  function onRecordSuccess() {
    showSuccess.value = true
    setTimeout(() => {
      showSuccess.value = false
      resetForm()
    }, 1200)
  }

  function resetForm() {
    amount.value = ''
    note.value = ''
    nextTick(() => {
      amountInput.value?.focus()
    })
  }

  async function submitRecord(selectedCategory: string, selectedCategoryName: string) {
    const parsedAmount = parseFloat(amount.value)
    if (isNaN(parsedAmount) || parsedAmount <= 0) {
      amountInput.value?.focus()
      return
    }

    isSubmitting.value = true

    const record: Transaction = {
      id: Date.now(),
      category: selectedCategory,
      categoryName: selectedCategoryName,
      amount: parsedAmount,
      note: note.value.trim(),
      timestamp: new Date().toISOString()
    }

    try {
      await simulateApiCall()
      store.addTransaction(record)
      store.setLastSyncTime(new Date().toLocaleString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
      }).replace(/\//g, '/'))
      onRecordSuccess()
    } catch {
      isOnline.value = false
      pendingRecords.value.push(record)
      showError.value = true
      onRecordSuccess()
    } finally {
      isSubmitting.value = false
    }
  }

  function retrySync() {
    if (pendingRecords.value.length === 0) {
      showError.value = false
      isOnline.value = true
      return
    }
    setTimeout(() => {
      pendingRecords.value = []
      isOnline.value = true
      store.setLastSyncTime(new Date().toLocaleString('zh-CN', {
        year: 'numeric', month: '2-digit', day: '2-digit',
        hour: '2-digit', minute: '2-digit'
      }).replace(/\//g, '/'))
      showError.value = false
    }, 800)
  }

  // 金额输入处理
  function handleAmountPaste(e: ClipboardEvent) {
    e.preventDefault()
    const pasted = e.clipboardData?.getData('text') || ''
    const cleaned = pasted.replace(/[¥$,\s]/g, '').replace(/[^\d.]/g, '')
    const parsed = parseFloat(cleaned)
    if (!isNaN(parsed) && parsed >= 0) {
      amount.value = parsed.toFixed(2)
    }
  }

  function handleAmountInput(e: Event) {
    const target = e.target as HTMLInputElement
    let value = target.value.replace(/[^\d.]/g, '')
    const parts = value.split('.')
    if (parts.length > 2) {
      value = parts[0] + '.' + parts.slice(1).join('')
    }
    if (parts[1] && parts[1].length > 2) {
      value = parts[0] + '.' + parts[1].slice(0, 2)
    }
    amount.value = value
  }

  function handleAmountKeydown(e: KeyboardEvent) {
    if (e.key === 'Tab' && !e.shiftKey) {
      e.preventDefault()
      noteInput.value?.focus()
    } else if (e.key === 'Enter') {
      e.preventDefault()
      // submitRecord 需要外部传入分类信息，通过返回的函数调用
    }
  }

  function handleNoteKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') {
      e.preventDefault()
    } else if (e.key === 'Tab' && e.shiftKey) {
      e.preventDefault()
      amountInput.value?.focus()
    }
  }

  function formatAmount(val: number): string {
    return `¥${val.toFixed(0)}`
  }

  return {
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
    resetForm,
    retrySync,
    handleAmountPaste,
    handleAmountInput,
    handleAmountKeydown,
    handleNoteKeydown,
    formatAmount
  }
}
