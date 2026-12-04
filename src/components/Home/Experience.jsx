import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { AppWindow, BrainCircuit, BriefcaseBusiness, Building2, Check, Code2, Frame, Layers3, MapPin, MessageSquareText, MousePointer2, Network, Pause, PenTool, Play, Search, Smartphone } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { homeExperience } from '../../constants/experience'
import './Experience.css'

gsap.registerPlugin(ScrollTrigger)
const MotionLink = motion.create(Link)

const expertiseIcons = {
  'Frontend Development': Code2,
  'UI/UX Design': PenTool,
  'Full Stack Engineering': Layers3,
  'Full Stack Development': Layers3,
  'Artificial Intelligence': BrainCircuit,
  'Generative AI': Network,
  LLMs: MessageSquareText,
  RAG: Search,
  'Application Design': AppWindow,
  'Enterprise Applications': Building2,
  Wireframing: Frame,
  Prototyping: MousePointer2,
  'Responsive Design': Smartphone,
}

// Coordinates follow the window grids in the illustrated skyline.
const cityWindows = [
  [14.5, 37.4], [15.7, 39.6], [17.4, 43.1], [18.7, 45.3], [21.3, 49.6], [22.5, 53.2],
  [14.5, 45.3], [17.5, 51.8], [18.7, 56.7], [21.3, 39.6], [15.7, 56.7],
  [46.5, 23.5], [48.3, 26.0], [51.4, 26.0], [54.4, 28.5], [46.5, 32.4],
  [48.6, 36.6], [50.2, 39.0], [53.2, 41.0], [52.6, 45.7], [48.3, 50.9],
  [52.0, 54.4], [54.4, 57.0], [46.5, 59.4], [50.2, 47.4],
  [78.5, 31.2], [80.0, 36.1], [83.8, 42.1], [87.0, 48.3], [84.3, 54.6],
  [79.2, 52.4], [83.8, 28.0], [80.0, 46.3], [87.0, 57.0], [78.5, 59.2],
]

export default function Experience() {
  const sectionRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const section = sectionRef.current
    const lights = [...section.querySelectorAll('.experience-window')]
    let visible = false
    let active = -1
    let timer
    function illuminate() {
      lights[active]?.classList.remove('is-lit')
      active = (active + 1 + Math.floor(Math.random() * (lights.length - 1))) % lights.length
      lights[active].classList.add('is-lit')
      timer = window.setTimeout(illuminate, 900 + Math.random() * 1300)
    }
    function sync() {
      window.clearTimeout(timer)
      const moving = visible && !document.hidden && !paused && !reducedMotion
      section.dataset.moving = String(moving)
      if (moving) illuminate()
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(section)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => {
      window.clearTimeout(timer)
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      lights.forEach(light => light.classList.remove('is-lit'))
    }
  }, [paused, reducedMotion])

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      sectionRef.current.querySelectorAll('[data-experience-reveal]').forEach(element => {
        gsap.fromTo(element, { y: 24, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.85, ease: 'power3.out', clearProps: 'all',
          scrollTrigger: { trigger: element, start: 'top 86%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section id="experience" ref={sectionRef} data-moving="false" aria-labelledby="home-experience-title"
      className="relative isolate overflow-clip border-t border-vice-cream/10 bg-vice-nav px-6 py-24 font-body text-vice-cream sm:px-12 sm:py-28 lg:px-16 lg:py-32">
      <div className="pointer-events-none absolute inset-0 overflow-clip" aria-hidden="true">
        <div className="sticky top-0 h-svh max-h-240">
          <div className="experience-city">
            <img src="/images/vice-city/experience-skyline.png" alt="" width="1536" height="1024" loading="lazy" decoding="async" className="h-full w-full object-fill" />
            {cityWindows.map(([left, top], index) => <span key={index} className="experience-window" style={{ left: `${left}%`, top: `${top}%` }} />)}
          </div>
          <div className="absolute inset-0 bg-linear-to-b from-vice-nav/90 via-vice-nav/45 to-vice-nav/90" />
        </div>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <header data-experience-reveal className="grid items-end gap-8 pb-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20 lg:pb-20">
          <h2 id="home-experience-title" className="m-0 max-w-[12ch] text-balance font-[family-name:var(--hero-display)] text-7xl leading-[0.9] tracking-[-0.025em] sm:text-8xl xl:text-9xl">{homeExperience.title}</h2>
          <div className="max-w-md">
            <p className="m-0 text-xl leading-snug text-vice-blush sm:text-2xl">{homeExperience.highlight}</p>
            <p className="mb-0 mt-5 text-base leading-8 text-vice-cream/85">{homeExperience.description}</p>
            <button onClick={() => setPaused(!paused)} disabled={!!reducedMotion} aria-pressed={paused || !!reducedMotion}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/25 bg-vice-nav/80 px-4 text-xs text-vice-cream transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none">
              {paused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused || reducedMotion ? 'City paused' : 'Pause city'}</span>
            </button>
          </div>
        </header>

        <ol className="m-0 list-none p-0">
          {homeExperience.experiences.map(experience => (
            <li key={experience.id} data-experience-reveal className="border-t border-vice-cream/20 bg-vice-nav/90 px-5 py-9 sm:px-8 sm:py-10 lg:px-10 lg:py-12">
              <article aria-labelledby={`${experience.id}-company`} className="grid gap-7 lg:grid-cols-[minmax(0,0.55fr)_minmax(0,1.45fr)] lg:gap-14">
                <div>
                  <p className="m-0 text-base leading-7">{experience.duration}</p>
                  <p className="mb-0 mt-2 flex items-center gap-2 text-sm text-vice-cream/70"><MapPin size={15} strokeWidth={1.5} aria-hidden="true" />{experience.location}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-vice-cream/70">
                    <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={14} strokeWidth={1.5} aria-hidden="true" />{experience.type}</span>
                    <span className="inline-flex items-center gap-1.5"><Check size={14} strokeWidth={1.5} aria-hidden="true" />{experience.status.toLowerCase()}</span>
                  </div>
                  <p className="mb-0 mt-5 text-xs text-vice-cream/60">{experience.mission}</p>
                </div>

                <div className="min-w-0">
                  <div className="flex items-center gap-4">
                    <Building2 size={28} strokeWidth={1.2} aria-hidden="true" className="shrink-0 text-vice-blush" />
                    <h3 id={`${experience.id}-company`} className="m-0 break-words text-2xl font-normal leading-tight sm:text-3xl">{experience.company}</h3>
                  </div>
                  <p className="mb-0 mt-4 text-xl leading-snug text-vice-blush sm:text-2xl">{experience.role}</p>
                  {experience.project && <p className="mb-0 mt-4 text-sm leading-6 text-vice-cream/80">Project: {experience.project}</p>}
                  <p className="mb-0 mt-5 max-w-3xl text-base leading-8 text-vice-cream/80">{experience.description}</p>
                  <ul aria-label={`Expertise at ${experience.company}`} className="mb-0 mt-6 flex list-none flex-wrap gap-x-5 gap-y-3 p-0">
                    {experience.expertise.map(expertise => {
                      const Icon = expertiseIcons[expertise] ?? Code2
                      return <li key={expertise} className="inline-flex items-center gap-2 text-xs leading-5 text-vice-cream/85"><Icon size={16} strokeWidth={1.5} className="shrink-0 text-vice-blue" aria-hidden="true" />{expertise}</li>
                    })}
                  </ul>
                </div>
              </article>
            </li>
          ))}
        </ol>

        <footer className="flex flex-col items-start justify-between gap-6 border-t border-vice-cream/20 bg-vice-nav/90 px-5 pb-8 pt-9 sm:flex-row sm:items-center sm:px-8 lg:px-10">
          <p className="m-0 text-sm text-vice-cream/70">{homeExperience.subtitle}</p>
          <MotionLink to={homeExperience.button.path} whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-vice-blush px-6 py-4 text-center text-xs leading-5 text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none sm:text-sm">
            <BriefcaseBusiness size={18} strokeWidth={1.5} aria-hidden="true" /><span>{homeExperience.button.label}</span>
          </MotionLink>
        </footer>
      </div>
    </section>
  )
}
