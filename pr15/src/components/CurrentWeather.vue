<script setup>
import { computed } from 'vue'
import { describeWeather } from '../weatherData.js'

const props = defineProps({
  city: { type: String, required: true },
  current: { type: Object, required: true },
})
const conditions = computed(() => describeWeather(props.current.code))
</script>

<template>
  <section class="panel" aria-labelledby="current-title">
    <h2 id="current-title">Сейчас · {{ city }}</h2>
    <p class="temperature">{{ current.temperature }} °C</p>
    <p><span aria-hidden="true">{{ conditions.icon }}</span> {{ conditions.label }}</p>
    <p>Ветер {{ current.wind }} км/ч</p>
    <p v-if="current.time" class="muted">Местное время наблюдения
      <time :datetime="current.time">{{ current.time.replace('T', ' ') }}</time>
    </p>
  </section>
</template>
