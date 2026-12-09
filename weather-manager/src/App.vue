<script setup>
import { computed, ref, watch } from 'vue'
import CitySelector from './components/CitySelector.vue'
import CurrentWeather from './components/CurrentWeather.vue'
import ForecastList from './components/ForecastList.vue'
import { useWeather } from './useWeather.js'
import { cities, fields, mockForecast } from './weatherData.js'

const cityName = ref('')
const offline = ref(false)
const city = computed(() => cities.find(option => option.name === cityName.value))
const { data, loading, error, updatedAt, load, reset } = useWeather(fields, mockForecast)
const localTime = new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' })

function refresh() {
  return load(city.value, offline.value)
}

watch([cityName, offline], () => {
  reset()
  void refresh()
})
</script>

<template>
  <main class="page">
    <h1>Погода по городам</h1>
    <section class="panel" aria-label="Настройки прогноза">
      <CitySelector v-model:city-name="cityName" v-model:offline="offline"
        :cities="cities" :loading="loading" @refresh="refresh" />
    </section>

    <p v-if="loading" role="status">Загружаем прогноз…</p>
    <p v-else-if="error" class="error" role="alert">{{ error }}</p>
    <p v-else-if="!city" role="status">Выберите город, чтобы увидеть прогноз.</p>
    <p v-else-if="!data" role="status">На ближайшие дни прогноз недоступен.</p>
    <template v-else>
      <p v-if="offline">Демонстрационные данные из сохранённого прогноза.</p>
      <p v-if="updatedAt" class="muted">
        Обновлено <time :datetime="updatedAt.toISOString()">{{ localTime.format(updatedAt) }}</time>
      </p>
      <CurrentWeather :city="city.name" :current="data.current" />
      <ForecastList :days="data.days" />
    </template>
  </main>
</template>
