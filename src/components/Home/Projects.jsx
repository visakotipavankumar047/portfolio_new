import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'motion/react'
import { FolderOpen, Globe2, Pause, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { homeProjects } from '../../constants/projects'
import GamingAtmosphere from '../Projects/GamingAtmosphere'

gsap.registerPlugin(ScrollTrigger)
const MotionLink = motion.create(Link)

const artwork = {
  'mosaic-spaces': { src: 'mosaic.jpg', alt: 'Warm oak interiors and a sunlit living room from Mosaic Spaces', width: 1600, height: 893 },
  ronin: { src: 'ronin.webp', alt: 'The illuminated Japanese temple and crimson moon from RŌNIN', width: 1586, height: 992 },
  clipsquad: { src: 'clipsquad.webp', alt: 'Friends celebrating a gaming moment from the ClipSquad homepage', width: 1942, height: 809 },
}

// Crop individual leaves from the original Ronin transparent artwork using SVG viewBoxes.
const leafCrops = [[105, 22, 65, 62], [240, 40, 85, 66], [32, 110, 100, 100], [176, 130, 66, 65], [345, 127, 80, 64], [442, 178, 125, 70]]

function ProjectArtwork({ project, paused, wide }) {
  const frameRef = useRef(null)
  const controllerRef = useRef(null)
  const image = artwork[project.slug]

  useEffect(() => {
    const frame = frameRef.current
    let visible = false
    let motionPaused = false
    const animations = []
    const context = gsap.context(() => {
      const photo = frame.querySelector('[data-project-photo]')
      gsap.set(photo, { scale: 1.03, transformOrigin: project.slug === 'ronin' ? '55% 50%' : '50% 50%' })
      animations.push(gsap.to(photo, {
        scale: project.slug === 'clipsquad' ? 1.1 : 1.075,
        xPercent: project.slug === 'mosaic-spaces' ? 1 : -1,
        yPercent: -0.5, duration: project.slug === 'ronin' ? 16 : 12,
        repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true,
      }))

      frame.querySelectorAll('[data-maple-leaf]').forEach((leaf, index) => {
        const duration = 9 + index % 5
        const position = ((index * 37 + 11) % 100) / 100
        const timeline = gsap.timeline({ paused: true, repeat: -1, repeatRefresh: true })
        timeline.set(leaf, { x: () => frame.clientWidth * position, y: -65, rotation: index * 43, opacity: 0 })
          .to(leaf, { y: () => frame.clientHeight + 65, duration, ease: 'none' }, 0)
          .to(leaf, { x: () => frame.clientWidth * position + 55, duration: duration / 2, ease: 'sine.inOut' }, 0)
          .to(leaf, { x: () => frame.clientWidth * position - 35, duration: duration / 2, ease: 'sine.inOut' }, duration / 2)
          .to(leaf, { rotation: index * 43 + (index % 2 ? 200 : -170), rotationY: index % 2 ? 160 : -140, duration, ease: 'sine.inOut' }, 0)
          .to(leaf, { opacity: 0.9, duration: 0.8 }, 0)
          .to(leaf, { opacity: 0, duration: 0.8 }, duration - 0.8)
        timeline.progress((index * 0.137) % 1)
        animations.push(timeline)
      })
    }, frame)

    function sync() {
      animations.forEach(animation => {
        if (visible && !document.hidden && !motionPaused) animation.play()
        else animation.pause()
      })
    }
    controllerRef.current = value => { motionPaused = value; sync() }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(frame)
    const resize = new ResizeObserver(() => animations.slice(1).forEach(animation => animation.invalidate()))
    resize.observe(frame)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      resize.disconnect()
      document.removeEventListener('visibilitychange', sync)
      controllerRef.current = null
      context.revert()
    }
  }, [project.slug])

  useEffect(() => { controllerRef.current?.(paused) }, [paused])

  return (
    <figure className="m-0 min-w-0">
      <div ref={frameRef} className={`relative isolate overflow-hidden rounded-xl bg-vice-nav ${wide ? 'aspect-4/3 sm:aspect-16/8' : 'aspect-4/3 sm:aspect-16/11'}`}>
        <img data-project-photo src={`/images/projects/${image.src}`} alt={image.alt} width={image.width} height={image.height}
          loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
        {project.slug === 'clipsquad' && <GamingAtmosphere paused={paused} />}
        {project.slug === 'ronin' && (
          <div className="pointer-events-none absolute inset-0 overflow-hidden [perspective:700px]" aria-hidden="true">
            {Array.from({ length: 12 }, (_, index) => (
              <div key={index} data-maple-leaf className="absolute left-0 top-0 aspect-square opacity-0" style={{ width: `${20 + index % 4 * 7}px` }}>
                <svg viewBox={leafCrops[index % leafCrops.length].join(' ')} className="h-full w-full overflow-hidden" focusable="false">
                  <image href="/images/projects/maple-leaves.webp" width="1536" height="1024" />
                </svg>
              </div>
            ))}
          </div>
        )}
      </div>
      <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-xs leading-5 text-vice-cream/60"><span>{project.subtitle}</span><span>{project.category}</span></figcaption>
    </figure>
  )
}

export default function Projects() {
  const sectionRef = useRef(null)
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const media = gsap.matchMedia()
    media.add('(prefers-reduced-motion: no-preference)', () => {
      sectionRef.current.querySelectorAll('[data-project-reveal]').forEach(element => {
        gsap.fromTo(element, { y: 28, opacity: 0.65 }, {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', clearProps: 'all',
          scrollTrigger: { trigger: element, start: 'top 85%', once: true },
        })
      })
    })
    return () => media.revert()
  }, [])

  return (
    <section id="projects" ref={sectionRef} aria-labelledby="home-projects-title" className="overflow-hidden border-t border-vice-cream/10 bg-vice-dark px-6 py-24 font-body text-vice-cream sm:px-12 sm:py-28 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <header data-project-reveal className="grid items-end gap-8 pb-14 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-20 lg:pb-20">
          <h2 id="home-projects-title" className="m-0 max-w-[13ch] text-balance font-[family-name:var(--hero-display)] text-7xl leading-[0.9] tracking-[-0.025em] sm:text-8xl xl:text-9xl">{homeProjects.title}</h2>
          <div className="max-w-md">
            <p className="m-0 text-xl leading-snug text-vice-blush">{homeProjects.highlight}</p>
            <p className="mb-0 mt-5 text-base leading-8 text-vice-cream/75">{homeProjects.description}</p>
            <button onClick={() => setPaused(!paused)} disabled={!!reducedMotion} aria-pressed={paused || !!reducedMotion}
              className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/25 px-4 text-xs transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60 motion-reduce:transition-none">
              {paused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused || reducedMotion ? 'Previews paused' : 'Pause previews'}</span>
            </button>
          </div>
        </header>

        <div className="space-y-20 sm:space-y-28">
          {homeProjects.projects.map((project, index) => (
            <article key={project.id} aria-labelledby={`${project.id}-title`} data-project-reveal
              className={`grid items-center gap-8 border-t border-vice-cream/15 pt-9 lg:gap-12 ${index === 0 ? 'lg:grid-cols-2' : index === 2 ? 'lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]' : 'lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]'}`}>
              <div className={index === 0 ? 'lg:col-span-2' : index === 2 ? 'lg:order-2' : ''}>
                <ProjectArtwork project={project} paused={paused || !!reducedMotion} wide={index === 0} />
              </div>
              <div className={`min-w-0 ${index === 2 ? 'lg:order-1' : ''}`}>
                <h3 id={`${project.id}-title`} className="m-0 font-[family-name:var(--hero-display)] text-5xl leading-none tracking-[-0.02em] sm:text-6xl">{project.title}</h3>
                <p className="mb-0 mt-4 text-xl leading-snug text-vice-blush">{project.tagline}</p>
                <p className="mb-0 mt-5 max-w-xl text-base leading-8 text-vice-cream/75">{project.description}</p>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-vice-blush px-6 py-3 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">
                  <Globe2 size={18} strokeWidth={1.5} aria-hidden="true" /><span>Visit live site</span><span className="sr-only">: {project.title} (opens in a new tab)</span>
                </a>
                {index !== 0 && <ul aria-label={`${project.title} technologies`} className="mb-0 mt-7 flex list-none flex-wrap gap-x-5 gap-y-2 border-t border-vice-cream/15 p-0 pt-5 text-xs leading-5 text-vice-cream/65">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>}
              </div>
              {index === 0 && <div className="self-end lg:pb-2"><p className="m-0 text-sm text-vice-cream/80">{project.type}</p><ul aria-label={`${project.title} technologies`} className="mb-0 mt-4 flex list-none flex-wrap gap-x-5 gap-y-3 p-0 text-sm leading-6 text-vice-cream/65">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></div>}
            </article>
          ))}
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-6 border-t border-vice-cream/15 pt-9 sm:flex-row sm:items-center">
          <p className="m-0 text-sm text-vice-cream/65">{homeProjects.subtitle}</p>
          <MotionLink to={homeProjects.button.path} whileHover={reducedMotion ? undefined : { y: -2 }} whileTap={reducedMotion ? undefined : { scale: 0.98 }}
            className="inline-flex min-h-14 items-center gap-3 rounded-full border border-vice-cream/25 px-6 py-4 text-sm transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">
            <FolderOpen size={18} strokeWidth={1.5} aria-hidden="true" /><span>{homeProjects.button.label}</span>
          </MotionLink>
        </footer>
      </div>
    </section>
  )
}
