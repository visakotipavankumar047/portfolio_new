import assert from 'node:assert/strict'
import { test } from 'node:test'
import { fetchWeather, interpretWeather, weatherUrl } from './weather.js'

const current = (code, isDay = 1) => ({ weather_code: code, is_day: isDay, temperature_2m: 23.6, wind_speed_10m: 26 })

test('clear skies retain the day/night flag and temperature', () => {
  assert.deepEqual(interpretWeather(current(0)), { condition: 'clear', isNight: false, temperature: 24, windKmh: 26, label: 'Clear skies' })
  assert.equal(interpretWeather(current(1, 0)).isNight, true)
})

test('WMO rain, snow, storms, clouds, and fog select the correct scene', () => {
  for (const code of [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82]) assert.equal(interpretWeather(current(code)).condition, 'rain')
  for (const code of [71, 73, 75, 77, 85, 86]) assert.equal(interpretWeather(current(code, 0)).condition, 'snow')
  for (const code of [95, 96, 97, 99]) assert.equal(interpretWeather(current(code)).condition, 'storm')
  for (const code of [2, 3]) assert.equal(interpretWeather(current(code)).condition, 'cloudy')
  for (const code of [45, 48]) assert.equal(interpretWeather(current(code)).condition, 'fog')
})

test('malformed or unsupported weather cannot become a false clear-sky report', () => {
  for (const value of [null, {}, current(999), current(0, 3), { ...current(0), wind_speed_10m: -1 }, { ...current(0), temperature_2m: null }]) {
    assert.throws(() => interpretWeather(value))
  }
})

test('the weather request only transmits rounded coordinates and explicit units', () => {
  const url = new URL(weatherUrl(51.507351, -0.127758))
  assert.equal(url.origin, 'https://api.open-meteo.com')
  assert.equal(url.searchParams.get('latitude'), '51.51')
  assert.equal(url.searchParams.get('longitude'), '-0.13')
  assert.equal(url.searchParams.get('wind_speed_unit'), 'kmh')
  assert.equal(url.searchParams.get('timezone'), 'auto')
  assert.throws(() => weatherUrl(91, 0))
  assert.throws(() => weatherUrl(0, Infinity))
})

test('successful service responses are interpreted and cancellation is forwarded', async context => {
  const controller = new AbortController()
  context.mock.method(globalThis, 'fetch', async (url, options) => {
    assert.equal(options.signal, controller.signal)
    assert.match(url, /latitude=51.51/)
    return { ok: true, json: async () => ({ current: current(73, 0) }) }
  })
  const weather = await fetchWeather(51.507, -0.128, controller.signal)
  assert.equal(weather.condition, 'snow')
  assert.equal(weather.isNight, true)
})

test('service errors and malformed JSON responses reject for the sunset fallback', async context => {
  context.mock.method(globalThis, 'fetch', async () => ({ ok: false }))
  await assert.rejects(fetchWeather(0, 0), /unavailable/)
  globalThis.fetch.mock.mockImplementation(async () => ({ ok: true, json: async () => ({ current: {} }) }))
  await assert.rejects(fetchWeather(0, 0), /Invalid weather/)
})
