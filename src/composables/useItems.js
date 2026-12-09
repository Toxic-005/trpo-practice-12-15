import { computed, ref } from 'vue'
import { filtersFor, loadItems, prepareItem, scenarios } from '../catalogData.js'
import { selectItems } from '../itemFilter.js'

export function useItems() {
  const items = ref([])
  const filter = ref('all')
  const query = ref('')
  const title = ref('')
  const titleError = ref('')
  const loading = ref(true)
  const error = ref('')
  const scenario = ref(scenarios[0].id)
  const filters = computed(() => filtersFor(scenario.value))
  const visibleItems = computed(() => selectItems(items.value, query.value, filter.value))
  const itemCount = computed(() => visibleItems.value.length)

  async function reload() {
    filter.value = 'all'
    loading.value = true
    error.value = ''
    try {
      items.value = await loadItems(scenario.value)
    } catch (failure) {
      items.value = []
      error.value = failure.message
    } finally {
      loading.value = false
    }
  }

  function addItem() {
    const name = title.value.trim()
    if (!name) {
      titleError.value = 'Введите название записи.'
      return
    }
    items.value = [...items.value, prepareItem({ id: crypto.randomUUID(), title: name, status: 'new' })]
    query.value = ''
    filter.value = 'all'
    title.value = ''
    titleError.value = ''
  }

  function removeItem(id) {
    items.value = items.value.filter(item => item.id !== id)
  }

  return {
    items, filter, query, title, titleError, loading, error, scenario, scenarios, filters,
    visibleItems, itemCount, reload, addItem, removeItem,
  }
}
