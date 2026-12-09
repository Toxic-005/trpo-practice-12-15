<script>
export default {
  props: {
    query: { type: String, required: true },
    filter: { type: String, required: true },
    filters: { type: Array, required: true },
  },
  emits: ['update:query', 'update:filter'],
}
</script>

<template>
  <div class="controls">
    <label>
      Поиск по названию
      <input type="search" :value="query" @input="$emit('update:query', $event.target.value)">
    </label>
    <label>
      Статус
      <select :value="filter" @change="$emit('update:filter', $event.target.value)">
        <option v-for="option in filters" :key="option.id" :value="option.id">
          {{ option.title }}
        </option>
      </select>
    </label>
  </div>
</template>
