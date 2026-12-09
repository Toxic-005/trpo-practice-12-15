import { onScopeDispose, ref } from 'vue'
import { fetchForecast, normalizeForecast } from './weatherApi.js'

export function useWeather(fields, mockForecast) {
  const data = ref(null)
  const loading = ref(false)
  const error = ref('')
  const updatedAt = ref(null)
  let pending

  function reset() {
    pending?.abort()
    pending = undefined
    loading.value = false
    data.value = null
    error.value = ''
    updatedAt.value = null
  }

  async function load(city, offline) {
    if (loading.value || !city) return
    reset()

    const request = new AbortController()
    pending = request
    loading.value = true
    try {
      const forecast = offline
        ? normalizeForecast(mockForecast)
        : await fetchForecast(city, fields, request.signal)
      if (pending !== request) return
      data.value = forecast
      if (forecast) updatedAt.value = new Date()
    } catch (failure) {
      if (pending === request) error.value = failure.message
    } finally {
      if (pending === request) {
        loading.value = false
        pending = undefined
      }
    }
  }

  onScopeDispose(reset)
  return { data, loading, error, updatedAt, load, reset }
}
