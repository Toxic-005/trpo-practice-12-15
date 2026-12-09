<script setup>
import { computed } from 'vue'
import { describeWeather } from '../weatherData.js'

const props = defineProps({ days: { type: Array, required: true } })
const forecast = computed(() => props.days.map(day => ({ ...day, conditions: describeWeather(day.code) })))
</script>

<template>
  <section aria-labelledby="forecast-title">
    <h2 id="forecast-title">Прогноз по дням</h2>
    <ul class="cards">
      <li v-for="day in forecast" :key="day.date" class="card">
        <h3><time :datetime="day.date">{{ day.date }}</time></h3>
        <p><span aria-hidden="true">{{ day.conditions.icon }}</span> {{ day.conditions.label }}</p>
        <p>Макс. {{ day.maximum }} °C · Мин. {{ day.minimum }} °C</p>
      </li>
    </ul>
  </section>
</template>
