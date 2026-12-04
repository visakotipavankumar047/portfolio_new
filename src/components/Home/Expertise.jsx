import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { BrainCircuit, Circle, CircleCheck, Code2, Database, PenTool, Smartphone } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { skills } from '../../constants/skills'

gsap.registerPlugin(ScrollTrigger)

const specialties = [
  {
    id: 'frontend', title: 'Frontend Developer', phrase: 'Interfaces with personality.',
    description: 'Responsive websites, interactive interfaces, and expressive web experiences built with React, Tailwind CSS, and motion.',
    logo: 'react', logoName: 'React', symbol: Code2, accent: 'text-vice-blue',
  },
  {
    id: 'design', title: 'UI/UX Designer', phrase: 'Thoughtful from the first click.',
    description: 'User interfaces, interactive prototypes, and design systems that bring clarity to the way people use a product.',
    logo: 'figma', logoName: 'Figma', symbol: PenTool, accent: 'text-vice-blush',
  },
  {
    id: 'backend', title: 'Full Stack Developer', phrase: 'The whole experience, connected.',
    description: 'Connected applications, APIs, and databases. Bringing the frontend and backend together in one complete product.',
    logo: 'nodedotjs', logoName: 'Node.js', symbol: Database, accent: 'text-vice-cream',
  },
  {
    id: 'ai', title: 'AI Engineer', phrase: 'Ideas meet intelligence.',
    description: 'Intelligent applications that combine machine learning, generative AI, large language models, and retrieval-augmented generation.',
    logo: 'python', logoName: 'Python', symbol: BrainCircuit, accent: 'text-vice-orange',
  },
  {
    id: 'mobile', title: 'Mobile & iOS Developer', phrase: 'Made for the palm of your hand.',
    description: 'Cross-platform apps with React Native and native iOS experiences with Swift and SwiftUI.',
    logo: 'swift', logoName: 'Swift', symbol: Smartphone, accent: 'text-vice-orange',
  },
]

export default function Expertise() {
  const [selected, setSelected] = useState(specialties[0].id)
  const sectionRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const active = specialties.find(specialty => specialty.id === selected)
  const technologies = skills.find(skill => skill.id === selected).technologies
  const Symbol = active.symbol

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(sectionRef.current.querySelectorAll('[data-expertise-reveal]'), { y: 24, opacity: 0.65 }, {
        y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: 'power3.out', clearProps: 'all',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 78%', once: true },
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section id="expertise" ref={sectionRef} aria-labelledby="expertise-title" className="overflow-hidden border-t border-vice-cream/10 bg-vice-dark px-6 py-24 font-body text-vice-cream sm:px-12 sm:py-28 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <header data-expertise-reveal className="flex flex-col justify-between gap-6 border-b border-vice-cream/15 pb-10 lg:flex-row lg:items-end lg:pb-14">
          <h2 id="expertise-title" className="m-0 font-[family-name:var(--hero-display)] text-7xl leading-[0.9] tracking-[-0.025em] sm:text-8xl lg:text-9xl">Expertise<span className="text-vice-pink">.</span></h2>
          <div className="max-w-sm lg:pb-1">
            <p className="m-0 text-2xl leading-snug text-vice-blush sm:text-3xl">My special abilities.</p>
            <p className="mb-0 mt-3 text-sm leading-7 text-vice-cream/70">From the first sketch to the final interaction.<br />Choose a specialty. Explore what I can build.</p>
          </div>
        </header>

        <div className="grid gap-10 pt-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20 lg:pt-14">
          <div data-expertise-reveal>
            <ul className="m-0 grid list-none grid-cols-2 gap-2 p-0 lg:grid-cols-1 lg:gap-1" aria-label="Choose an area of expertise">
              {specialties.map(specialty => {
                const isActive = specialty.id === selected
                return (
                  <li key={specialty.id} className={specialty.id === 'mobile' ? 'col-span-2 lg:col-span-1' : ''}>
                    <button onClick={() => setSelected(specialty.id)} aria-pressed={isActive} aria-controls="expertise-detail"
                      className={`relative flex h-full min-h-20 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 py-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vice-blue motion-reduce:transition-none sm:px-5 lg:min-h-24 ${isActive ? 'text-vice-cream' : 'text-vice-cream/65 hover:bg-vice-cream/5 hover:text-vice-cream'}`}>
                      {isActive && <motion.span layoutId="selected-expertise" className="absolute inset-0 rounded-xl bg-vice-cream/8" transition={{ duration: reducedMotion ? 0 : 0.3, ease: [0.22, 1, 0.36, 1] }} />}
                      <span className="relative min-w-0">
                        <span className="block text-sm leading-snug sm:text-lg lg:text-2xl">{specialty.title}</span>
                        <span className="mt-2 hidden text-xs leading-5 text-vice-cream/60 lg:block">{specialty.phrase}</span>
                      </span>
                      {isActive ? <CircleCheck size={19} strokeWidth={1.5} className="relative shrink-0 text-vice-blush" aria-hidden="true" /> : <Circle size={18} strokeWidth={1} className="relative shrink-0 text-vice-cream/30" aria-hidden="true" />}
                    </button>
                  </li>
                )
              })}
            </ul>
          </div>

          <div data-expertise-reveal id="expertise-detail" role="region" aria-label={`${active.title} capabilities`} className="min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={selected} initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : -8 }} transition={{ duration: reducedMotion ? 0 : 0.2 }}>
                <div className="relative flex h-56 items-center justify-center overflow-hidden rounded-xl bg-vice-nav sm:h-64 lg:h-72" aria-hidden="true">
                  <img src="/images/vice-city/skyline.png" alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover object-[center_60%] opacity-10" />
                  <div className="relative flex items-center gap-8 sm:gap-12">
                    <img src={`/images/expertise/${active.logo}.svg`} alt="" width="144" height="144" className="size-28 object-contain sm:size-36" />
                    <div className={`flex flex-col items-center gap-4 ${active.accent}`}>
                      <Symbol size={64} strokeWidth={1} />
                      <span className="text-xs text-vice-cream/75">{selected === 'mobile' ? 'Native iOS' : active.logoName}</span>
                    </div>
                  </div>
                  {selected === 'mobile' && <img src="/images/expertise/react.svg" alt="" width="36" height="36" className="absolute bottom-6 left-6 size-9" />}
                </div>

                <h3 className="mb-0 mt-7 text-2xl font-normal leading-snug sm:text-3xl">{active.phrase}</h3>
                <p aria-live="polite" className="mb-0 mt-4 min-h-21 max-w-xl text-base leading-7 text-vice-cream/75">{active.description}</p>
                <ul aria-label={`${active.title} technologies`} className="mb-0 mt-6 flex list-none flex-wrap gap-x-5 gap-y-3 border-t border-vice-cream/15 p-0 pt-5 text-xs leading-5 text-vice-cream/80 sm:text-sm">
                  {technologies.map(technology => <li key={technology}>{technology}</li>)}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
