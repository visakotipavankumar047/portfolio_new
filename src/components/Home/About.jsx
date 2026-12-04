import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { UserRound } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { homeAbout } from '../../constants/about'
import { profile } from '../../constants/profile'
import './About.css'

gsap.registerPlugin(ScrollTrigger)
const MotionLink = motion.create(Link)

export default function About() {
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    let visible = false
    function sync() { section.dataset.moving = String(visible && !document.hidden) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(section)
    document.addEventListener('visibilitychange', sync)

    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(section.querySelectorAll('[data-about-reveal]'), { y: 28, opacity: 0.65 }, {
        y: 0, opacity: 1, duration: 0.9, stagger: 0.1, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: section, start: 'top 78%', once: true },
      })
    })
    return () => {
      media.revert()
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
    }
  }, [])

  return (
    <section ref={sectionRef} id="about" aria-labelledby="home-about-title" data-moving="false"
      className="relative isolate overflow-hidden border-t border-vice-cream/10 bg-vice-nav px-6 py-24 font-body text-vice-cream sm:px-12 sm:py-28 lg:px-16 lg:py-36">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="about-palm about-palm-left" />
        <div className="about-palm about-palm-right" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-20 xl:gap-28">
        <figure data-about-reveal className="m-0 mx-auto w-full max-w-lg lg:mx-0">
          <div className="relative overflow-hidden rounded-lg bg-vice-dark">
            <img src="/images/aboutme/aboutme1.png" alt={`Illustrated portrait of ${profile.name} on a neon-lit Vice City street`}
              width="1122" height="1402" loading="lazy" decoding="async" className="block aspect-4/5 h-auto w-full object-cover" />
          </div>
          <figcaption className="mt-5 flex flex-wrap items-start justify-between gap-3 border-t border-vice-cream/15 pt-5">
            <span className="text-sm leading-6">{profile.name}<span className="block text-xs text-vice-cream/65">{profile.title}</span></span>
            <span className="pt-1 text-xs leading-5 text-vice-cream/65">{homeAbout.subtitle}</span>
          </figcaption>
        </figure>

        <div className="min-w-0">
          <h2 id="home-about-title" data-about-reveal className="m-0 max-w-[10ch] text-balance font-[family-name:var(--hero-display)] text-7xl leading-[0.88] tracking-[-0.025em] sm:text-8xl xl:text-9xl">{homeAbout.title}</h2>
          <h3 data-about-reveal className="mb-0 mt-9 max-w-sm text-2xl font-normal leading-snug text-vice-blush sm:text-3xl">{homeAbout.highlight}</h3>
          <p data-about-reveal className="mb-0 mt-6 max-w-xl text-base leading-8 text-vice-cream/80">{homeAbout.description}</p>
          <p data-about-reveal className="mb-0 mt-7 max-w-md text-lg leading-8 text-vice-cream">{homeAbout.tagline}</p>
          <div data-about-reveal className="mt-9">
            <MotionLink to={homeAbout.button.path} whileHover={reducedMotion ? undefined : { y: -3 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-vice-blush px-7 py-4 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">
              <UserRound size={18} strokeWidth={1.5} aria-hidden="true" /><span>{homeAbout.button.label}</span>
            </MotionLink>
          </div>
        </div>
      </div>
    </section>
  )
}
