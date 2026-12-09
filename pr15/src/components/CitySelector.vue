<script setup>
defineProps({
  cities: { type: Array, required: true },
  cityName: { type: String, required: true },
  offline: { type: Boolean, required: true },
  loading: { type: Boolean, required: true },
})
defineEmits(['update:cityName', 'update:offline', 'refresh'])
</script>

<template>
  <form class="controls" @submit.prevent="$emit('refresh')">
    <label>
      Город
      <select :value="cityName" :disabled="loading" @change="$emit('update:cityName', $event.target.value)">
        <option value="">Выберите город</option>
        <option v-for="city in cities" :key="city.name" :value="city.name">{{ city.name }}</option>
      </select>
    </label>
    <label class="mode">
      <input type="checkbox" :checked="offline" :disabled="loading"
        @change="$emit('update:offline', $event.target.checked)">
      Демонстрация без сети
    </label>
    <button type="submit" :disabled="loading || !cityName">Обновить прогноз</button>
  </form>
</template>
