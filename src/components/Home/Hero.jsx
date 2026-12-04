import { useEffect, useRef, useState } from 'react'
import { CarFront, Cloud, CloudFog, CloudLightning, CloudRain, LocateFixed, Moon, Pause, Play, Snowflake, Sun, Wind } from 'lucide-react'
import { useLocalWeather } from './useLocalWeather'
import './Hero.css'

const artwork = '/images/vice-city/'
// Window positions are registered to the skyline artwork, not the viewport.
const windows = [
  [1.9, 23.5], [2.8, 25.2], [4.1, 27.1], [5.2, 29.1], [1.9, 31],
  [3.9, 33], [7.1, 45.5], [11.5, 37], [14.7, 41.5], [15.7, 46.2],
  [85.9, 42.3], [87.1, 44.4], [91.8, 28.5], [93.6, 30.6], [95.6, 23.1],
  [97.8, 26.8], [98.8, 31.7], [93.8, 35.8], [90.4, 54.3], [95.2, 57.6],
]

function Boulevard({ motion, cruising, surfaceRef, weather }) {
  const sceneRef = useRef(null)
  const isNight = weather?.isNight ?? false
  const condition = weather?.condition ?? 'clear'
  const precipitation = condition === 'snow' ? 'snow' : ['rain', 'storm'].includes(condition) ? 'rain' : null

  useEffect(() => {
    const scene = sceneRef.current
    const surface = surfaceRef.current
    let visible = true
    function sync() {
      scene.dataset.running = String(motion && visible && !document.hidden)
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(surface)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [motion, surfaceRef])

  return (
    <div className="hero-scene" ref={sceneRef} data-running={motion} data-cruising={cruising}
      data-night={isNight} data-weather={condition} data-windy={(weather?.windKmh ?? 0) >= 22} aria-hidden="true">
      <div className="scene-panorama">
        <img className="skyline-art" src={`${artwork}skyline.png`} alt="" width="1536" height="1024" fetchPriority="high" />
        {isNight && <img className="skyline-art skyline-night" src={`${artwork}skyline-night.png`} alt="" width="1536" height="1024" />}
        <div className="weather-sky-tint" />
        <div className="city-windows">
          {windows.map(([left, top], i) => <span className="window-light" key={i} style={{ left: `${left}%`, top: `${top}%`, '--delay': `${-i * 0.73}s`, '--duration': `${3.1 + i % 5}s` }} />)}
        </div>
      </div>
      {(condition === 'cloudy' || condition === 'fog' || precipitation) && <div className="weather-haze" />}
      <div className="air-particles">
        {Array.from({ length: 24 }, (_, i) => (
          <span className="air-particle" key={i} style={{
            top: `${35 + (i * 17) % 49}%`,
            '--air-duration': `${12 + i % 7 * 1.5}s`,
            '--air-delay': `${-i * 3.7}s`,
          }} />
        ))}
      </div>
      <div className="palm palm-back-left"><div className="palm-sway"><img src={`${artwork}palm.png`} alt="" /></div></div>
      <div className="palm palm-back-right"><div className="palm-sway"><img src={`${artwork}palm.png`} alt="" /></div></div>
      <div className="palm palm-front-left"><div className="palm-sway"><img src={`${artwork}palm.png`} alt="" /></div></div>
      <div className="palm palm-front-right"><div className="palm-sway"><img src={`${artwork}palm.png`} alt="" /></div></div>
      <div className="car-position"><div className="car-cruise"><img className="sports-car-art" src={`${artwork}sports-car.png`} alt="" /></div></div>
      {precipitation && (
        <div className={`weather-precipitation weather-${precipitation}`}>
          {Array.from({ length: precipitation === 'snow' ? 42 : 64 }, (_, i) => (
            <span key={i} className="weather-particle" style={{
              left: `${(i * 37 + 7) % 109 - 4}%`,
              '--fall-duration': `${precipitation === 'snow' ? 6 + i % 7 : 0.7 + i % 5 * 0.15}s`,
              '--fall-delay': `${-i * 0.43}s`,
              '--snow-size': `${3 + i % 4}px`,
            }} />
          ))}
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const heroRef = useRef(null)
  const [motion, setMotion] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [cruising, setCruising] = useState(false)
  const { weather, status, message, requestLocation } = useLocalWeather()
  const weatherIcons = { clear: weather?.isNight ? Moon : Sun, cloudy: Cloud, fog: CloudFog, rain: CloudRain, snow: Snowflake, storm: CloudLightning }
  const WeatherIcon = weather ? weatherIcons[weather.condition] : LocateFixed

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const change = () => setMotion(!preference.matches)
    preference.addEventListener('change', change)
    return () => preference.removeEventListener('change', change)
  }, [])

  return (
    <section className="vice-hero" ref={heroRef} aria-labelledby="hero-title" id="home" data-night={weather?.isNight ?? false}>
      <Boulevard motion={motion} cruising={cruising} surfaceRef={heroRef} weather={weather} />
      <div className="hero-scrim" aria-hidden="true" />
      <header className="hero-header">
        <div className="hero-weather">
          <button className="motion-toggle weather-toggle" onClick={requestLocation} disabled={status === 'loading'} aria-busy={status === 'loading'} aria-describedby="weather-privacy"
            title="Uses approximate location for local weather. Location is not stored.">
            <WeatherIcon size={15} aria-hidden="true" />
            <span>{status === 'loading' ? 'Finding local weather…' : weather ? `${weather.label} · ${weather.temperature}°C` : 'Use local weather'}</span>
          </button>
          <span id="weather-privacy" className="sr-only">Uses your approximate location for local weather. Your location is not stored.</span>
          {message && <span className="weather-message" role="status">{message}</span>}
        </div>
        <button className="motion-toggle" onClick={() => setMotion(!motion)} aria-pressed={!motion}
          aria-label={motion ? 'Pause scene animation' : 'Resume scene animation'}>
          {motion ? <Pause size={14} /> : <Play size={14} />}<span>Motion {motion ? 'on' : 'off'}</span>
        </button>
      </header>
      <div className="hero-content">
        <h1 className="hero-title" id="hero-title"><span>Creative</span><span>developer<span className="title-period">.</span></span></h1>
        <p className="hero-intro">A little imagination. A whole lot of possibility.</p>
      </div>
      <footer className="hero-footer">
        <button className="cruise-button" aria-pressed={cruising} disabled={!motion} onClick={() => setCruising(!cruising)}>
          <CarFront size={19} strokeWidth={1.5} aria-hidden="true" /><span>{cruising ? 'Slow it down' : 'Pick up the pace'}</span>
        </button>
        <div className="breeze-hint"><Wind size={21} strokeWidth={1.3} aria-hidden="true" /><span>{!motion ? 'A quiet moment' : weather ? `${weather.isNight ? 'Moonlit' : 'Sunlit'} streets. A steady breeze.` : 'A coastal breeze. An endless sunset.'}</span></div>
      </footer>
    </section>
  )
}
