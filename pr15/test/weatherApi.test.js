import assert from 'node:assert/strict'
import test from 'node:test'
import { fetchForecast, forecastUrl, normalizeForecast } from '../src/weatherApi.js'
import fields from '../src/data/api_fields.json' with { type: 'json' }
import payload from '../src/data/mock_forecast.json' with { type: 'json' }

const city = { latitude: 55.7558, longitude: 37.6176, timezone: 'Europe/Moscow' }

test('URL uses the selected city and the dataset field lists', () => {
  const { searchParams } = forecastUrl(city, fields)
  assert.equal(searchParams.get('latitude'), String(city.latitude))
  assert.equal(searchParams.get('longitude'), String(city.longitude))
  assert.equal(searchParams.get('timezone'), city.timezone)
  assert.equal(searchParams.get('current'), fields.current.join(','))
  assert.equal(searchParams.get('daily'), fields.daily.join(','))
})

test('normalizes the three days of the original offline sample', () => {
  const forecast = normalizeForecast(payload)
  assert.equal(forecast.current.temperature, 12.4)
  assert.equal(forecast.current.time, null)
  assert.equal(forecast.days.length, 3)
  assert.deepEqual(forecast.days[0], { date: '2026-09-16', code: 3, maximum: 15, minimum: 7 })
})

test('zero temperature and calm wind remain valid', () => {
  const current = { ...payload.current, temperature_2m: 0, wind_speed_10m: 0 }
  assert.equal(normalizeForecast({ ...payload, current }).current.temperature, 0)
})

test('empty arrays give empty state; missing fields give a format error', () => {
  const daily = Object.fromEntries(Object.keys(payload.daily).map(key => [key, []]))
  assert.equal(normalizeForecast({ ...payload, daily }), null)
  assert.throws(() => normalizeForecast({ current: payload.current }), /обязательных полей/)
})

test('network errors are translated', async () => {
  const request = async () => { throw new TypeError('network failure') }
  await assert.rejects(() => fetchForecast(city, fields, undefined, request), /подключиться/)
})

test('HTTP errors are handled before JSON is read', async () => {
  const request = async () => ({ ok: false, status: 503 })
  await assert.rejects(() => fetchForecast(city, fields, undefined, request), /HTTP 503/)
})

test('malformed JSON has a separate error message', async () => {
  const request = async () => new Response('{broken')
  await assert.rejects(() => fetchForecast(city, fields, undefined, request), /некорректный JSON/)
})
