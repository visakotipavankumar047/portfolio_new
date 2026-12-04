import { useCallback, useEffect, useRef, useState } from 'react'
import { fetchWeather } from './weather'

const refreshInterval = 15 * 60 * 1000

export function useLocalWeather() {
  const [weather, setWeather] = useState(null)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const coordinates = useRef(null)
  const request = useRef(null)
  const mounted = useRef(false)
  const lastRefresh = useRef(0)

  const update = useCallback(async position => {
    request.current?.abort()
    const controller = new AbortController()
    request.current = controller
    const timeout = setTimeout(() => controller.abort(), 12000)
    lastRefresh.current = Date.now()
    if (mounted.current) setStatus('loading')
    try {
      const result = await fetchWeather(position.latitude, position.longitude, controller.signal)
      if (mounted.current && request.current === controller && !controller.signal.aborted) {
        setWeather(result)
        setStatus('ready')
        setMessage('')
      }
    } catch {
      if (mounted.current && request.current === controller) {
        setWeather(null)
        setStatus('error')
        setMessage('Weather unavailable. Showing the sunset scene.')
      }
    } finally { clearTimeout(timeout) }
  }, [])

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation || !window.isSecureContext) {
      setStatus('error')
      setMessage('Local weather needs location access on HTTPS or localhost.')
      return
    }
    setStatus('loading')
    setMessage('')
    navigator.geolocation.getCurrentPosition(position => {
      if (!mounted.current) return
      coordinates.current = { latitude: position.coords.latitude, longitude: position.coords.longitude }
      update(coordinates.current)
    }, error => {
      if (!mounted.current) return
      coordinates.current = null
      setWeather(null)
      setStatus('error')
      setMessage(error.code === 1 ? 'Location not shared. Enjoy the sunset scene.' : 'Location unavailable. Showing the sunset scene.')
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: refreshInterval })
  }, [update])

  useEffect(() => {
    mounted.current = true
    let active = true
    // Reuse an existing permission; never prompt a new visitor automatically.
    navigator.permissions?.query({ name: 'geolocation' }).then(permission => {
      if (active && permission.state === 'granted') requestLocation()
    }).catch(() => {})
    function refresh() {
      if (!document.hidden && coordinates.current && Date.now() - lastRefresh.current >= refreshInterval) update(coordinates.current)
    }
    const timer = setInterval(refresh, refreshInterval)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      active = false
      mounted.current = false
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
      request.current?.abort()
      request.current = null
    }
  }, [update, requestLocation])

  return { weather, status, message, requestLocation }
}
