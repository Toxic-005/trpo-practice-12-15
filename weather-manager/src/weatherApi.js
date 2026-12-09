const dayFields = ['weather_code', 'temperature_2m_max', 'temperature_2m_min']

export function forecastUrl(city, fields) {
  const url = new URL('https://api.open-meteo.com/v1/forecast')
  url.searchParams.set('latitude', String(city.latitude))
  url.searchParams.set('longitude', String(city.longitude))
  url.searchParams.set('current', fields.current.join(','))
  url.searchParams.set('daily', fields.daily.join(','))
  url.searchParams.set('timezone', city.timezone)
  url.searchParams.set('forecast_days', '5')
  return url
}

export function normalizeForecast(payload) {
  const current = payload?.current
  const daily = payload?.daily
  if (!current || ![current.temperature_2m, current.weather_code, current.wind_speed_10m].every(Number.isFinite)
    || !Array.isArray(daily?.time)
    || !dayFields.every(field => Array.isArray(daily[field]) && daily[field].length === daily.time.length)) {
    throw new Error('В ответе нет обязательных полей прогноза.')
  }

  const days = daily.time.flatMap((date, index) => {
    const [code, maximum, minimum] = dayFields.map(field => daily[field][index])
    return typeof date === 'string' && [code, maximum, minimum].every(Number.isFinite)
      ? [{ date, code, maximum, minimum }]
      : []
  })

  if (!days.length) return null

  return {
    current: { time: current.time ?? null, temperature: current.temperature_2m,
      code: current.weather_code, wind: current.wind_speed_10m },
    days,
  }
}

export async function fetchForecast(city, fields, signal, request = fetch) {
  let response
  try {
    response = await request(forecastUrl(city, fields), { signal })
  } catch (failure) {
    if (failure.name === 'AbortError') throw failure
    throw new Error('Не удалось подключиться к Open-Meteo. Проверьте подключение к интернету.')
  }
  if (!response.ok) throw new Error('Open-Meteo вернул ошибку HTTP ' + response.status + '.')

  let payload
  try {
    payload = await response.json()
  } catch {
    throw new Error('Open-Meteo вернул некорректный JSON.')
  }
  return normalizeForecast(payload)
}
