import { ref, computed, nextTick } from 'vue'

export interface Category {
  value: string
  name: string
  icon: string
  shortcut: string
}

export const categories: Category[] = [
  { value: 'breakfast', name: '早餐', icon: '🍳', shortcut: 'z' },
  { value: 'lunch', name: '午餐', icon: '🍱', shortcut: 'l' },
  { value: 'dinner', name: '晚餐', icon: '🍜', shortcut: 'd' },
  { value: 'transport', name: '交通', icon: '🚌', shortcut: 'j' },
  { value: 'coffee', name: '咖啡', icon: '☕', shortcut: 'k' },
  { value: 'shopping', name: '购物', icon: '🛍️', shortcut: 'g' },
  { value: 'entertainment', name: '娱乐', icon: '🎮', shortcut: 'y' },
  { value: 'other', name: '其他', icon: '📦', shortcut: 'q' }
]

export function useCategorySelect(onSelect?: (value: string) => void) {
  const selectedCategory = ref('other')
  const isDropdownOpen = ref(false)
  const searchQuery = ref('')
  const highlightedIndex = ref(-1)
  const categorySearch = ref<HTMLInputElement | null>(null)

  const filteredCategories = computed(() => {
    if (!searchQuery.value) return categories
    const q = searchQuery.value.toLowerCase()
    return categories.filter(c =>
      c.name.includes(q)
      || c.shortcut === q
    )
  })

  const selectedCategoryObj = computed(() =>
    categories.find(c => c.value === selectedCategory.value)
  )

  function toggleDropdown() {
    isDropdownOpen.value = !isDropdownOpen.value
    if (isDropdownOpen.value) {
      searchQuery.value = ''
      highlightedIndex.value = -1
      nextTick(() => {
        categorySearch.value?.focus()
      })
    }
  }

  function closeDropdown() {
    isDropdownOpen.value = false
    highlightedIndex.value = -1
  }

  function selectCategory(value: string) {
    selectedCategory.value = value
    closeDropdown()
    onSelect?.(value)
    nextTick(() => {
      // 聚焦由外部控制
    })
  }

  function handleSelectKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      toggleDropdown()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (!isDropdownOpen.value) {
        isDropdownOpen.value = true
      }
    }
  }

  function handleSearchKeydown(e: KeyboardEvent) {
    const visible = filteredCategories.value
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      highlightedIndex.value = (highlightedIndex.value + 1) % visible.length
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      highlightedIndex.value = highlightedIndex.value <= 0 ? visible.length - 1 : highlightedIndex.value - 1
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (highlightedIndex.value >= 0 && visible[highlightedIndex.value]) {
        const cat = visible[highlightedIndex.value]
        if (cat) {
          selectCategory(cat.value)
        }
      } else if (visible.length > 0) {
        const cat = visible[0]
        if (cat) {
          selectCategory(cat.value)
        }
      }
    } else if (e.key === 'Escape') {
      closeDropdown()
    }
  }

  return {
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
  }
}
