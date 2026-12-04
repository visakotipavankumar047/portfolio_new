import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { Mail, Pause, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { navigation } from '../constants/navigation'
import { socials } from '../constants/socials'
import { profile } from '../constants/profile'
import './Footer.css'

gsap.registerPlugin(ScrollTrigger)

const buildings = [
  { height: 40, rows: 3, columns: 3 }, { height: 63, rows: 5, columns: 4 },
  { height: 82, rows: 7, columns: 4 }, { height: 51, rows: 4, columns: 5 },
  { height: 68, rows: 5, columns: 3 }, { height: 95, rows: 8, columns: 5 },
  { height: 56, rows: 4, columns: 4 }, { height: 77, rows: 6, columns: 3 },
  { height: 48, rows: 3, columns: 5 }, { height: 88, rows: 7, columns: 4 },
  { height: 60, rows: 5, columns: 3 },
]

export default function Footer() {
  const footerRef = useRef(null)
  const sceneRef = useRef(null)
  const controllerRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  const email = socials.find(social => social.url.startsWith('mailto:'))

  useEffect(() => {
    const scene = sceneRef.current
    const windows = [...scene.querySelectorAll('.footer-window')]
    windows.forEach((window, index) => window.classList.toggle('is-lit', index % 7 === 0))
    let visible = false
    let motionPaused = false
    let previous = 0
    let timer
    function lightWindow() {
      previous = (previous + 1 + Math.floor(Math.random() * (windows.length - 1))) % windows.length
      windows[previous].classList.toggle('is-lit')
      timer = setTimeout(lightWindow, 650 + Math.random() * 1100)
    }
    function sync() {
      clearTimeout(timer)
      const moving = visible && !document.hidden && !motionPaused
      scene.dataset.moving = String(moving)
      if (moving) lightWindow()
    }
    controllerRef.current = value => { motionPaused = value; sync() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(scene)
    document.addEventListener('visibilitychange', sync)
    return () => {
      clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      controllerRef.current = null
      windows.forEach(window => window.classList.remove('is-lit'))
    }
  }, [])

  useEffect(() => { controllerRef.current?.(paused || !!reducedMotion) }, [paused, reducedMotion])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(footerRef.current.querySelectorAll('[data-footer-reveal]'), { y: 20, opacity: 0.65 }, {
        y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: footerRef.current, start: 'top 85%', once: true },
      })
    })
    return () => media.revert()
  }, [])

  return (
    <footer ref={footerRef} aria-labelledby="footer-title" className="relative isolate overflow-hidden border-t border-vice-cream/15 bg-vice-nav pt-20 font-body text-vice-cream sm:pt-24">
      <div className="relative z-10 mx-auto max-w-7xl px-6 sm:px-12 lg:px-16">
        <div data-footer-reveal className="grid items-end gap-8 border-b border-vice-cream/15 pb-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-16">
          <h2 id="footer-title" className="m-0 max-w-[14ch] text-balance font-[family-name:var(--hero-display)] text-6xl leading-[0.9] tracking-[-0.025em] sm:text-7xl lg:text-8xl">Your next mission starts here<span className="text-vice-pink">.</span></h2>
          <div className="lg:pb-1">
            <p className="m-0 max-w-xs text-base leading-7 text-vice-cream/75">Have a project in mind?<br />Let’s build something worth exploring.</p>
            {email && <motion.a href={email.url} whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              className="mt-6 inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-vice-blush px-7 py-4 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none"><Mail size={18} strokeWidth={1.5} aria-hidden="true" /><span>Let’s talk</span></motion.a>}
          </div>
        </div>

        <div data-footer-reveal className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.65fr)_minmax(0,1fr)] lg:gap-16">
          <div className="sm:col-span-2 lg:col-span-1">
            <Link to="/" aria-label="Vice, home" className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">
              <img src="/logo.png" alt="Vice" width="1254" height="1254" loading="lazy" className="size-24 object-contain mix-blend-screen" />
            </Link>
            <p className="mb-0 mt-4 text-sm leading-7 text-vice-cream/75">{profile.tagline}</p>
            <p className="mb-0 mt-1 text-xs leading-6 text-vice-cream/60">{profile.name}<br />{profile.title}</p>
          </div>

          <nav aria-labelledby="footer-pages-title">
            <h3 id="footer-pages-title" className="m-0 text-base font-normal">Explore the city</h3>
            <ul className="mb-0 mt-4 grid list-none grid-cols-2 gap-x-6 gap-y-1 p-0 sm:grid-cols-1">
              {navigation.map(page => <li key={page.id}><Link to={page.path} className="inline-flex min-h-11 items-center rounded text-sm text-vice-cream/70 underline-offset-4 transition-colors hover:text-vice-blush hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">{page.label}</Link></li>)}
            </ul>
          </nav>

          <nav aria-labelledby="footer-socials-title" className="min-w-0">
            <h3 id="footer-socials-title" className="m-0 text-base font-normal">Find me around</h3>
            <ul className="mb-0 mt-5 space-y-5 p-0">
              {socials.map(social => {
                const Icon = social.icon
                return (
                  <li key={social.id} className="list-none">
                    <a href={social.url} target={social.external ? '_blank' : undefined} rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={`${social.ariaLabel}${social.external ? ' (opens in a new tab)' : ''}`}
                      style={{ '--social-hover': social.hoverColor }}
                      className="group inline-flex min-h-11 max-w-full items-start gap-3 rounded transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">
                      <Icon size={19} strokeWidth={1.5} className="mt-0.5 shrink-0 text-vice-cream/70 transition-colors group-hover:text-[var(--social-hover)] motion-reduce:transition-none" aria-hidden="true" />
                      <span className="min-w-0"><span className="block text-sm text-vice-cream group-hover:underline group-hover:underline-offset-4">{social.name}</span><span className="mt-1 block break-words text-xs leading-5 text-vice-cream/65 [overflow-wrap:anywhere]">{social.username}</span></span>
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>
        </div>
      </div>

      <div ref={sceneRef} data-moving="false" className="footer-city-scene pointer-events-none relative h-52 overflow-hidden sm:h-64" aria-hidden="true">
        <div className="footer-city-far absolute inset-x-0 bottom-0 flex h-3/4 items-end gap-1 opacity-35">
          {buildings.map((building, index) => <div key={index} className="footer-building relative flex-1" style={{ height: `${buildings[(index + 4) % buildings.length].height}%` }} />)}
        </div>
        <div className="footer-city-near absolute -inset-x-2 bottom-0 flex h-full items-end gap-1 sm:gap-2">
          {buildings.map((building, index) => (
            <div key={index} className="footer-building relative min-w-0 flex-1" style={{ height: `${building.height}%` }}>
              <div className="absolute inset-x-[20%] -top-2 h-2 border-t border-vice-blue/30 bg-vice-palm" />
              <div className="grid h-full gap-x-1 gap-y-2 px-1.5 pb-3 pt-5 sm:gap-x-2 sm:gap-y-3 sm:px-3" style={{ gridTemplateColumns: `repeat(${building.columns}, minmax(0, 1fr))`, gridTemplateRows: `repeat(${building.rows}, minmax(0, 1fr))` }}>
                {Array.from({ length: building.rows * building.columns }, (_, window) => <span key={window} className="footer-window" />)}
              </div>
            </div>
          ))}
        </div>
        <div className="footer-palm footer-palm-left" /><div className="footer-palm footer-palm-right" />
      </div>

      <div className="relative z-10 border-t border-vice-cream/15 bg-vice-nav px-6 py-6 sm:px-12 lg:px-16">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 text-xs leading-6 text-vice-cream/65 sm:flex-row sm:items-center">
          <p className="m-0">© {new Date().getFullYear()} {profile.name}.</p>
          <button onClick={() => setPaused(!paused)} disabled={!!reducedMotion} aria-pressed={paused || !!reducedMotion}
            className="inline-flex min-h-11 cursor-pointer items-center gap-2 self-start rounded-full border border-vice-cream/20 px-4 text-vice-cream/80 transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none sm:self-auto">
            {paused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused || reducedMotion ? 'City paused' : 'Pause the city'}</span>
          </button>
        </div>
      </div>
    </footer>
  )
}
