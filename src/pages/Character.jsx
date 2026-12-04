import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import CharacterHero from '../components/Character/CharacterHero'
import CharacterStory from '../components/Character/CharacterStory'
import CharacterPrinciples from '../components/Character/CharacterPrinciples'
import CharacterInterests from '../components/Character/CharacterInterests'
import CharacterSocials from '../components/Character/CharacterSocials'
import '../components/Character/Character.css'

gsap.registerPlugin(ScrollTrigger)

export default function Character() {
  const pageRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  const motionPaused = paused || !!reducedMotion

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    pageRef.current.querySelector('h1')?.focus({ preventScroll: true })
  }, [])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      if (paused) return
      pageRef.current.querySelectorAll('[data-character-reveal]').forEach(element => {
        gsap.fromTo(element, { y: 24, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', clearProps: 'all',
          scrollTrigger: { trigger: element, start: 'top 88%', once: true },
        })
      })
      gsap.fromTo(pageRef.current.querySelector('[data-character-portrait]'), { rotateY: -4, y: 0 }, {
        rotateY: 2, y: 35, ease: 'none',
        scrollTrigger: { trigger: pageRef.current.querySelector('.character-hero'), start: 'top top', end: 'bottom top', scrub: 1 },
      })
    })
    return () => media.revert()
  }, [paused])

  return (
    <div ref={pageRef} className="font-body">
      <CharacterHero paused={motionPaused} onToggle={() => setPaused(!paused)} reducedMotion={reducedMotion} />
      <CharacterStory />
      <CharacterPrinciples />
      <CharacterInterests />
      <CharacterSocials paused={motionPaused} />
    </div>
  )
}
