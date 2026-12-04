import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { Pause, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import SkillsMap from '../components/Skills/SkillsMap'
import SkillPanel from '../components/Skills/SkillPanel'
import SkillsDirectory from '../components/Skills/SkillsDirectory'
import { DistrictIcon } from '../components/Skills/SkillLogo'
import { skillDistricts } from '../components/Skills/skillsModel'
import '../components/Skills/Skills.css'

gsap.registerPlugin(ScrollTrigger)

export default function Skills() {
  const pageRef = useRef(null)
  const mapRef = useRef(null)
  const lenisRef = useRef(null)
  const [selectedId, setSelectedId] = useState(skillDistricts[0].id)
  const [focusRequest, setFocusRequest] = useState(0)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  const selected = skillDistricts.find(district => district.id === selectedId)
  const motionPaused = paused || !!reducedMotion

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    pageRef.current.querySelector('h1')?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true, prevent: node => document.body.style.overflow === 'hidden' || !!node.closest('[data-lenis-prevent], [role="dialog"]') })
    lenisRef.current = lenis
    const tick = time => lenis.raf(time * 1000)
    function syncScrollLock() { if (document.body.style.overflow === 'hidden') lenis.stop(); else lenis.start() }
    const scrollLock = new MutationObserver(syncScrollLock)
    scrollLock.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    syncScrollLock()
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add(tick)
    const context = gsap.context(() => {
      pageRef.current.querySelectorAll('[data-skills-reveal]').forEach(element => {
        gsap.fromTo(element, { y: 22, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: element, start: 'top 87%', once: true } })
      })
    }, pageRef)
    return () => { context.revert(); scrollLock.disconnect(); gsap.ticker.remove(tick); lenis.off('scroll', ScrollTrigger.update); lenis.destroy(); lenisRef.current = null }
  }, [reducedMotion])

  function selectDistrict(id) {
    setSelectedId(id)
    setFocusRequest(value => value + 1)
  }

  function locate(id) {
    selectDistrict(id)
    if (lenisRef.current) lenisRef.current.scrollTo(mapRef.current, { offset: -24, duration: 1 })
    else mapRef.current.scrollIntoView({ behavior: 'auto', block: 'start' })
    mapRef.current.querySelector('[role="region"]')?.focus({ preventScroll: true })
  }

  return (
    <div ref={pageRef} className="bg-vice-dark font-body text-vice-cream">
      <header data-skills-reveal className="mx-auto max-w-7xl px-6 pb-9 pt-28 sm:px-12 lg:px-16 lg:pt-32">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h1 tabIndex={-1} className="m-0 font-[family-name:var(--hero-display)] text-8xl leading-[0.85] tracking-[-0.025em] focus:outline-none sm:text-9xl">Skills<span className="text-vice-pink">.</span></h1>
          <div className="max-w-md"><p className="m-0 text-2xl text-vice-blush sm:text-3xl">Know the territory.</p><p className="mb-0 mt-3 text-sm leading-7 text-vice-cream/70">Five districts. A toolkit of {skillDistricts.reduce((count, district) => count + district.technologies.length, 0)} skills. Explore the map to discover what I build with.</p></div>
        </div>
      </header>

      <section ref={mapRef} aria-label="Skill map and district details" className="px-4 pb-16 sm:px-8 lg:px-12">
        <div className="mx-auto max-w-400 overflow-hidden rounded-2xl border border-vice-cream/15">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-vice-cream/15 bg-vice-panel px-4 py-3 sm:px-6">
            <nav aria-label="Skill districts" className="flex flex-wrap gap-1">
              {skillDistricts.map(district => <button key={district.id} onClick={() => selectDistrict(district.id)} aria-pressed={selectedId === district.id} className={`inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full px-3 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vice-blue motion-reduce:transition-none ${selectedId === district.id ? 'bg-vice-blush text-vice-dark' : 'text-vice-cream/70 hover:bg-vice-cream/5 hover:text-vice-cream'}`}><DistrictIcon id={district.id} size={15} strokeWidth={1.5} aria-hidden="true" /><span>{district.name}</span></button>)}
            </nav>
            <button onClick={() => setPaused(!paused)} disabled={!!reducedMotion} aria-pressed={motionPaused} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/20 px-4 text-xs text-vice-cream/80 transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none">{motionPaused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{motionPaused ? 'Map paused' : 'Pause the map'}</span></button>
          </div>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(290px,360px)]">
            <SkillsMap selected={selected} onSelect={selectDistrict} focusRequest={focusRequest} paused={motionPaused} reducedMotion={reducedMotion} />
            <SkillPanel district={selected} reducedMotion={reducedMotion} />
          </div>
          <div className="flex flex-col justify-between gap-2 border-t border-vice-cream/15 bg-vice-panel px-5 py-4 text-xs leading-6 text-vice-cream/60 sm:flex-row"><p id="skills-map-help" className="m-0">Drag to explore. Use + / − to zoom. Keyboard: arrows to pan, Home to reset.</p><p className="m-0">Leonida-inspired portfolio map</p></div>
        </div>
      </section>
      <SkillsDirectory onLocate={locate} />
    </div>
  )
}
