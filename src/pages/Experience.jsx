import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'
import { ArrowDown, ArrowUpRight, CloudRain, Mail, Pause, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { experiencePage } from '../constants/experiencedetails'
import { socials } from '../constants/socials'
import { journey } from '../components/Experience/experienceModel'
import RoadScene from '../components/Experience/RoadScene'
import CareerJourney from '../components/Experience/CareerJourney'
import '../components/Experience/Experience.css'

gsap.registerPlugin(ScrollTrigger)

export default function ExperiencePage() {
  const pageRef = useRef(null)
  const lenisRef = useRef(null)
  const sceneRef = useRef(null)
  const journeyRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const [rain, setRain] = useState(true)
  const reducedMotion = useReducedMotion()
  const email = socials.find(social => social.url.startsWith('mailto:'))

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    pageRef.current.querySelector('h1')?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, prevent: node => !!node.closest('[data-lenis-prevent], [role="dialog"]') })
    lenisRef.current = lenis
    const tick = time => lenis.raf(time * 1000)
    function syncLock() { if (document.body.style.overflow === 'hidden') lenis.stop(); else lenis.start() }
    const observer = new MutationObserver(syncLock)
    observer.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    syncLock()
    gsap.ticker.add(tick)
    lenis.on('scroll', ScrollTrigger.update)
    return () => { observer.disconnect(); gsap.ticker.remove(tick); lenis.off('scroll', ScrollTrigger.update); lenis.destroy(); lenisRef.current = null }
  }, [reducedMotion])

  return (
    <div ref={pageRef} className="career-page relative isolate font-body text-vice-cream">
      <RoadScene paused={paused || !!reducedMotion} rain={rain} pageRef={pageRef} sceneRef={sceneRef} />
      <header className="relative mx-auto flex min-h-[75svh] max-w-5xl flex-col items-center justify-center gap-10 px-6 pb-16 pt-28 text-center sm:px-12 lg:px-16 lg:pt-32">
        <div className="flex flex-col items-center gap-6">
          <h1 tabIndex={-1} className="m-0 max-w-[13ch] text-balance font-[family-name:var(--hero-display)] text-[clamp(3rem,9vw,6rem)] leading-[0.9] tracking-[-0.025em] focus:outline-none ">{experiencePage.title}</h1>
          <div className="max-w-2xl"><p className="m-0 text-xl leading-snug text-vice-blush sm:text-2xl">{experiencePage.highlight}</p><p className="mb-0 mt-5 text-sm leading-7 text-vice-cream/85">{experiencePage.description}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button onClick={() => setPaused(value => !value)} disabled={!!reducedMotion} aria-pressed={paused || !!reducedMotion} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/30 bg-vice-nav/80 px-4 text-xs hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60">{paused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}{reducedMotion ? 'Reduced motion' : paused ? 'Resume atmosphere' : 'Pause atmosphere'}</button>
              <button onClick={() => setRain(value => !value)} aria-pressed={rain} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/30 bg-vice-nav/80 px-4 text-xs hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue"><CloudRain size={15} aria-hidden="true" />{rain ? 'Rain on' : 'Rain off'}</button>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <a href={`#${journey[0].id}`} onClick={event => { event.preventDefault(); journeyRef.current?.navigateTo(journey[0].id) }} className="inline-flex min-h-12 items-center gap-3 rounded-full border border-vice-cream/30 bg-vice-nav/85 px-6 text-sm hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Scroll to explore<ArrowDown size={17} aria-hidden="true" /></a>
          <p className="m-0 max-w-44 text-right text-xs leading-6 text-vice-cream/70">Four roles.<br />One continuous journey.</p>
        </div>
      </header>

      <CareerJourney reducedMotion={!!reducedMotion} lenisRef={lenisRef} controllerRef={journeyRef} />

      <section data-career-reveal className="border-t border-vice-cream/20 bg-vice-nav px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-20">
          <div><h2 className="m-0 max-w-[12ch] font-[family-name:var(--hero-display)] text-6xl leading-none sm:text-7xl">{experiencePage.philosophy.title}</h2><p className="mb-0 mt-6 max-w-prose text-base leading-8 text-vice-cream/75">{experiencePage.philosophy.description}</p></div>
          <div className="self-center"><p className="m-0 text-2xl leading-snug text-vice-blush">{experiencePage.callToAction.title}</p><p className="mb-0 mt-5 text-sm leading-7 text-vice-cream/75">{experiencePage.callToAction.description}</p><div className="mt-7 flex flex-wrap gap-3"><Link to="/projects" className="inline-flex min-h-12 items-center gap-3 rounded-full bg-vice-blush px-6 text-sm text-vice-dark hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Explore my projects<ArrowUpRight size={17} aria-hidden="true" /></Link>{email && <a href={email.url} className="inline-flex min-h-12 items-center gap-3 rounded-full border border-vice-cream/30 px-6 text-sm hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue"><Mail size={16} aria-hidden="true" />Start a conversation</a>}</div></div>
        </div>
      </section>
    </div>
  )
}
