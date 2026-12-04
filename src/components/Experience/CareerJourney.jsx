import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { journey, journeyFrame } from './experienceModel'
import CareerCar from './CareerCar'
import CareerChapter from './CareerChapter'
import CareerNavigation from './CareerNavigation'

gsap.registerPlugin(ScrollTrigger)

export default function CareerJourney({ reducedMotion, lenisRef, controllerRef }) {
  const rootRef = useRef(null)
  const stageRef = useRef(null)
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const [activeId, setActiveId] = useState(journey[0].id)
  const active = journey.find(experience => experience.id === activeId)

  useEffect(() => {
    const stage = stageRef.current
    const viewport = viewportRef.current
    const track = trackRef.current
    let tween
    let lastIndex = -1
    let alive = true
    function applyProgress(progress) {
      const frame = journeyFrame(progress, viewport.clientWidth)
      stage.style.setProperty('--car-travel', `${frame.carTravel}vw`)
      stage.style.setProperty('--wheel-turn', `${frame.wheelTurn}deg`)
      stage.style.setProperty('--road-offset', `${frame.roadOffset}px`)
      if (frame.activeIndex !== lastIndex) {
        lastIndex = frame.activeIndex
        setActiveId(journey[frame.activeIndex].id)
      }
    }
    const context = gsap.context(() => {
      if (!reducedMotion) {
        tween = gsap.fromTo(track, { x: () => journeyFrame(0, viewport.clientWidth).x }, {
          x: 0, ease: 'none',
          onUpdate() { applyProgress(this.progress()) },
          scrollTrigger: {
            trigger: stage, start: 'top top',
            end: () => `+=${(journey.length - 1) * Math.max(window.innerHeight, viewport.clientWidth * 0.85)}`,
            pin: true, scrub: 0.65, anticipatePin: 1, invalidateOnRefresh: true,
          },
        })
      }
    }, rootRef)
    function nativeScroll() {
      if (reducedMotion) {
        const progress = viewport.scrollLeft / Math.max(1, viewport.scrollWidth - viewport.clientWidth)
        const index = journeyFrame(progress, viewport.clientWidth).activeIndex
        if (index !== lastIndex) { lastIndex = index; setActiveId(journey[index].id) }
      }
    }
    viewport.addEventListener('scroll', nativeScroll, { passive: true })
    controllerRef.current = {
      navigateTo(id) {
        const index = journey.findIndex(experience => experience.id === id)
        if (index < 0) return
        const target = track.querySelector(`#${id}-heading`)
        function focus() { if (alive) target?.focus({ preventScroll: true }) }
        if (reducedMotion) {
          setActiveId(id)
          viewport.scrollTo({ left: index * viewport.clientWidth, behavior: 'instant' })
          stage.scrollIntoView({ block: 'start', behavior: 'instant' })
          requestAnimationFrame(focus)
        } else {
          const trigger = tween.scrollTrigger
          const position = trigger.start + (trigger.end - trigger.start) * index / (journey.length - 1)
          if (lenisRef.current) lenisRef.current.scrollTo(position, { duration: 1.2, onComplete: focus })
          else { window.scrollTo(0, position); requestAnimationFrame(focus) }
        }
      },
    }
    document.fonts.ready.then(() => { if (alive) ScrollTrigger.refresh() })
    return () => {
      alive = false
      viewport.removeEventListener('scroll', nativeScroll)
      controllerRef.current = null
      context.revert()
    }
  }, [reducedMotion, lenisRef, controllerRef])

  return (
    <section ref={rootRef} aria-label="Horizontal career journey" className="relative">
      <div ref={stageRef} className="career-stage relative grid h-svh grid-rows-[minmax(8rem,25svh)_minmax(0,1fr)_auto] overflow-hidden">
        <div className="relative border-b border-vice-cream/15">
          <div className="career-top-road absolute inset-x-0 bottom-0 h-9 border-t border-vice-blue/40 bg-vice-dark/90"><div className="career-road-markings absolute inset-x-0 top-1/2 h-0.5 opacity-40" /></div>
          <div className="career-drive-car pointer-events-none absolute bottom-5 left-[8%] w-[clamp(12rem,24vw,22rem)] max-w-[48vw]"><CareerCar /></div>
          <p className="absolute right-6 top-6 m-0 text-right text-xs leading-6 text-vice-cream/65 sm:right-12">{active.startDate}<br /><span className="text-vice-blush">{journey.indexOf(active) + 1} / {journey.length}</span></p>
        </div>
        <div ref={viewportRef} className={`career-viewport min-h-0 ${reducedMotion ? 'overflow-x-auto snap-x snap-mandatory' : 'overflow-hidden'}`}>
          <div ref={trackRef} style={{ width: `${journey.length * 100}%` }} className={`career-track flex h-full ${reducedMotion ? 'flex-row' : 'flex-row-reverse'}`}>
            {journey.map(experience => <CareerChapter key={experience.id} experience={experience} active={activeId === experience.id} slideCount={journey.length} reducedMotion={reducedMotion} />)}
          </div>
        </div>
        <CareerNavigation active={active} onNavigate={id => controllerRef.current?.navigateTo(id)} />
      </div>
    </section>
  )
}
