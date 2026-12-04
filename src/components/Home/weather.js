const rainCodes = new Set([51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82])
const snowCodes = new Set([71, 73, 75, 77, 85, 86])
const stormCodes = new Set([95, 96, 97, 99])
const labels = { clear: 'Clear skies', cloudy: 'Cloudy', fog: 'Fog', rain: 'Rain', snow: 'Snow', storm: 'Thunderstorm' }

// WMO codes and is_day: https://open-meteo.com/en/docs
export function interpretWeather(current) {
  if (!current || !Number.isInteger(current.weather_code) || ![0, 1].includes(current.is_day)
    || !Number.isFinite(current.temperature_2m) || !Number.isFinite(current.wind_speed_10m)
    || current.wind_speed_10m < 0) throw new Error('Invalid weather response')

  const code = current.weather_code
  let condition
  if (code === 0 || code === 1) condition = 'clear'
  else if (code === 2 || code === 3) condition = 'cloudy'
  else if (code === 45 || code === 48) condition = 'fog'
  else if (rainCodes.has(code)) condition = 'rain'
  else if (snowCodes.has(code)) condition = 'snow'
  else if (stormCodes.has(code)) condition = 'storm'
  else throw new Error('Unknown weather code')

  return {
    condition,
    isNight: current.is_day === 0,
    temperature: Math.round(current.temperature_2m),
    windKmh: current.wind_speed_10m,
    label: labels[condition],
  }
}

export function weatherUrl(latitude, longitude) {
  if (!Number.isFinite(latitude) || Math.abs(latitude) > 90 || !Number.isFinite(longitude) || Math.abs(longitude) > 180) {
    throw new Error('Invalid location')
  }
  // Only approximate coordinates leave the browser; location is never persisted.
  const query = new URLSearchParams({
    latitude: latitude.toFixed(2), longitude: longitude.toFixed(2),
    current: 'temperature_2m,is_day,weather_code,wind_speed_10m',
    wind_speed_unit: 'kmh', temperature_unit: 'celsius', timezone: 'auto', forecast_days: '1',
  })
  return `https://api.open-meteo.com/v1/forecast?${query}`
}

export async function fetchWeather(latitude, longitude, signal) {
  const response = await fetch(weatherUrl(latitude, longitude), { signal })
  if (!response.ok) throw new Error('Weather service unavailable')
  const data = await response.json()
  return interpretWeather(data.current)
}
