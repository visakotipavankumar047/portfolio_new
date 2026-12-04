import { Link } from 'react-router-dom'
import { useEffect, useRef } from 'react'
import { BrainCircuit, Code2, FolderOpen, Layers3, Network, Pause, PenTool, Play, Smartphone } from 'lucide-react'
import { motion } from 'motion/react'
import { aboutPage } from '../../constants/aboutme'
import CharacterBackdrop from './CharacterBackdrop'

const MotionLink = motion.create(Link)
const roleIcons = [Code2, PenTool, Layers3, Network, BrainCircuit, Smartphone]

export default function CharacterHero({ paused, onToggle, reducedMotion }) {
  const heroRef = useRef(null)

  useEffect(() => {
    const hero = heroRef.current
    let visible = false
    function sync() { hero.dataset.moving = String(visible && !document.hidden) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(hero)
    document.addEventListener('visibilitychange', sync)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [])

  return (
    <section ref={heroRef} className="character-hero relative isolate overflow-hidden bg-vice-dark px-6 pb-16 pt-28 text-vice-cream sm:px-12 lg:px-16 lg:pb-20 lg:pt-24" data-paused={paused} data-moving="false" aria-labelledby="character-title">
      <CharacterBackdrop paused={paused} />
      <button onClick={onToggle} disabled={!!reducedMotion} aria-pressed={paused}
        className="absolute right-6 top-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/25 bg-vice-dark/75 px-4 text-xs transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60 sm:right-12 lg:right-16">
        {paused ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused ? 'Motion paused' : 'Pause the scene'}</span>
      </button>
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:min-h-[calc(100svh_-_14rem)] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
        <div className="min-w-0">
          <h1 id="character-title" tabIndex={-1} data-character-reveal className="m-0 max-w-[8ch] text-balance font-[family-name:var(--hero-display)] text-7xl leading-[0.82] tracking-[-0.025em] focus:outline-none sm:text-8xl xl:text-9xl">{aboutPage.name}<span className="text-vice-blush">.</span></h1>
          <p data-character-reveal className="mb-0 mt-6 max-w-md text-xl leading-snug text-vice-blush sm:text-2xl">{aboutPage.title}</p>
          <p data-character-reveal className="mb-0 mt-4 max-w-xl text-base leading-7 text-vice-cream/85">{aboutPage.introduction}</p>
          <ul data-character-reveal aria-label="Professional roles" className="mb-0 mt-5 flex list-none flex-wrap gap-x-5 gap-y-3 p-0 text-xs leading-5 text-vice-cream/75">
            {aboutPage.roles.map((role, index) => {
              const Icon = roleIcons[index % roleIcons.length]
              return <li key={role} className="inline-flex items-center gap-2"><Icon size={14} strokeWidth={1.5} className="text-vice-blue" aria-hidden="true" />{role}</li>
            })}
          </ul>
          <div data-character-reveal className="mt-6">
            <MotionLink to={aboutPage.buttons.primary.path} whileHover={paused ? undefined : { y: -3 }} whileTap={paused ? undefined : { scale: 0.98 }}
              className="inline-flex min-h-14 items-center gap-3 rounded-full bg-vice-blush px-6 py-4 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none"><FolderOpen size={18} strokeWidth={1.5} aria-hidden="true" /><span>{aboutPage.buttons.primary.label}</span></MotionLink>
          </div>
        </div>
        <figure className="m-0 mx-auto w-full max-w-lg [perspective:1200px]">
          <div data-character-portrait className="relative overflow-hidden rounded-lg bg-vice-nav [transform-style:preserve-3d]">
            <img className="character-portrait block aspect-4/5 h-auto w-full object-cover" src={aboutPage.image} alt={`${aboutPage.name} beside a sports car on a sunset-lit Vice City street`} width="1122" height="1402" fetchPriority="high" />
          </div>
          <figcaption className="mt-4 flex justify-between gap-4 text-xs leading-5 text-vice-cream/65"><span>{aboutPage.name}</span><span>{aboutPage.subtitle}</span></figcaption>
        </figure>
      </div>
    </section>
  )
}
