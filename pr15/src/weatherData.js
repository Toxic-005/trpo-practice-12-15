import cityCsv from './data/cities.csv?raw'
import codes from './data/weather_codes.json'
import fields from './data/api_fields.json'
import mockForecast from './data/mock_forecast.json'

const icons = { 0: '☀️', 1: '🌤️', 2: '⛅', 3: '☁️', 61: '🌧️' }
const [, ...rows] = cityCsv.trim().split(/\r?\n/)

export const cities = rows.map(row => {
  const [name, latitude, longitude, timezone] = row.split(';')
  return { name, latitude: Number(latitude), longitude: Number(longitude), timezone }
})

export function describeWeather(code) {
  return { icon: icons[code] ?? '🌡️', label: codes[code] ?? 'Код погоды ' + code }
}

export { fields, mockForecast }
