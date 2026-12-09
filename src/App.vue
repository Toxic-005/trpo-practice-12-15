<script setup>
import { computed, onMounted, ref } from 'vue'
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import { filtersFor, loadItems, prepareItem, scenarios } from './catalogData.js'
import { selectItems } from './itemFilter.js'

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

onMounted(reload)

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
</script>

<template>
  <main class="page">
    <h1>Каталог задач</h1>
    <section class="panel" aria-label="Фильтры каталога">
      <FilterPanel v-model:query="query" v-model:filter="filter" :filters="filters" />
    </section>

    <form class="panel" novalidate @submit.prevent="addItem">
      <h2>Новая запись</h2>
      <div class="controls">
        <label>
          Название
          <input v-model="title" required :disabled="loading || !!error"
            :aria-invalid="!!titleError" :aria-describedby="titleError ? 'title-error' : undefined"
            @input="titleError = ''">
        </label>
        <button type="submit" :disabled="loading || !!error">Добавить</button>
      </div>
      <p v-if="titleError" id="title-error" class="error" role="alert">{{ titleError }}</p>
    </form>

    <section aria-label="Результаты каталога" :aria-busy="loading">
      <p v-if="loading" role="status">Загружаем записи…</p>
      <div v-else-if="error" class="panel">
        <p class="error" role="alert">{{ error }}</p>
        <button type="button" class="secondary" @click="reload">Повторить загрузку</button>
      </div>
      <p v-else-if="!itemCount" role="status">По текущим условиям записей нет.</p>
      <template v-else>
        <p role="status">Найдено: {{ itemCount }} из {{ items.length }}</p>
        <ItemList :items="visibleItems" @remove="removeItem" />
      </template>
    </section>

    <aside class="panel" aria-label="Проверка состояний">
      <label>
        Сценарий проверки
        <select v-model="scenario" :disabled="loading" @change="reload">
          <option v-for="example in scenarios" :key="example.id" :value="example.id">
            {{ example.title }}
          </option>
        </select>
      </label>
    </aside>
  </main>
</template>
