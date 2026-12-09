<script>
import FilterPanel from './components/FilterPanel.vue'
import ItemList from './components/ItemList.vue'
import { filters, loadItems, prepareItem, scenarios } from './catalogData.js'

export default {
  components: { FilterPanel, ItemList },
  data() {
    return {
      items: [],
      filter: 'all',
      filters,
      query: '',
      title: '',
      titleError: '',
      loading: true,
      error: '',
      scenario: scenarios[0].id,
      scenarios,
    }
  },
  computed: {
    visibleItems() {
      const query = this.query.trim().toLocaleLowerCase('ru')
      return this.items.filter(item => item.title.toLocaleLowerCase('ru').includes(query)
        && (this.filter === 'all' || this.filter === item.status))
    },
    itemCount() {
      return this.visibleItems.length
    },
  },
  mounted() {
    void this.reload()
  },
  methods: {
    async reload() {
      this.loading = true
      this.error = ''
      try {
        this.items = await loadItems(this.scenario)
      } catch (failure) {
        this.items = []
        this.error = failure.message
      } finally {
        this.loading = false
      }
    },
    addItem() {
      const title = this.title.trim()
      if (!title) {
        this.titleError = 'Введите название записи.'
        return
      }
      this.items = [...this.items, prepareItem({ id: crypto.randomUUID(), title, status: 'new' })]
      this.query = ''
      this.filter = 'all'
      this.title = ''
      this.titleError = ''
    },
    removeItem(id) {
      this.items = this.items.filter(item => item.id !== id)
    },
  },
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
