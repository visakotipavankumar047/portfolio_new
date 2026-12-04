import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { useReducedMotion } from 'motion/react'
import { Mail, Pause, Play } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'
import { projectsPage } from '../constants/projectsdetails'
import { socials } from '../constants/socials'
import { projectCatalog, projectForSlug, projectsForCategory } from '../components/Projects/projectCatalog'
import ProjectBackdrop from '../components/Projects/ProjectBackdrop'
import ProjectPicker from '../components/Projects/ProjectPicker'
import ProjectStage from '../components/Projects/ProjectStage'
import ProjectCaseStudy from '../components/Projects/ProjectCaseStudy'
import '../components/Projects/Projects.css'

gsap.registerPlugin(ScrollTrigger)

export default function ProjectsPage() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const pageRef = useRef(null)
  const studyRef = useRef(null)
  const lenisRef = useRef(null)
  const frameRef = useRef(null)
  const [previewId, setPreviewId] = useState(null)
  const [filter, setFilter] = useState('all')
  const [paused, setPaused] = useState(false)
  const reducedMotion = useReducedMotion()
  const project = projectForSlug(slug)
  const selected = project ?? projectCatalog[0]
  const category = filter === 'all' || selected.tags.includes(filter) ? filter : 'all'
  const visibleProjects = projectsForCategory(category)
  const preview = visibleProjects.find(item => item.id === previewId) ?? selected
  const email = socials.find(social => social.url.startsWith('mailto:'))

  useLayoutEffect(() => { window.scrollTo(0, 0); pageRef.current.querySelector('h1')?.focus({ preventScroll: true }) }, [])

  useEffect(() => {
    if (reducedMotion) return
    const lenis = new Lenis({ lerp: 0.08, smoothWheel: true, prevent: node => document.body.style.overflow === 'hidden' || !!node.closest('[data-lenis-prevent], [role="dialog"]') })
    lenisRef.current = lenis
    const tick = time => lenis.raf(time * 1000)
    function syncLock() { if (document.body.style.overflow === 'hidden') lenis.stop(); else lenis.start() }
    const lock = new MutationObserver(syncLock)
    lock.observe(document.body, { attributes: true, attributeFilter: ['style'] })
    syncLock()
    gsap.ticker.add(tick)
    lenis.on('scroll', ScrollTrigger.update)
    return () => { lock.disconnect(); gsap.ticker.remove(tick); lenis.off('scroll', ScrollTrigger.update); lenis.destroy(); lenisRef.current = null }
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) return
    const context = gsap.context(() => {
      pageRef.current.querySelectorAll('[data-archive-reveal]').forEach(element => {
        gsap.fromTo(element, { y: 22, opacity: 0.65 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out', clearProps: 'all', scrollTrigger: { trigger: element, start: 'top 87%', once: true } })
      })
    }, pageRef)
    return () => context.revert()
  }, [reducedMotion, selected.id])

  useEffect(() => () => cancelAnimationFrame(frameRef.current), [])

  function choose(item) {
    setPreviewId(null)
    navigate(item.detailsUrl)
    cancelAnimationFrame(frameRef.current)
    frameRef.current = requestAnimationFrame(() => {
      if (!studyRef.current) return
      if (lenisRef.current) lenisRef.current.scrollTo(studyRef.current, { offset: -24, duration: 1 })
      else studyRef.current.scrollIntoView({ behavior: 'auto', block: 'start' })
      studyRef.current.querySelector('h2')?.focus({ preventScroll: true })
    })
  }
  function changeCategory(nextCategory) {
    setFilter(nextCategory)
    setPreviewId(null)
    const matches = projectsForCategory(nextCategory)
    if (matches.length && !matches.some(item => item.id === selected.id)) navigate(matches[0].detailsUrl, { replace: true })
  }

  if (!project) return <div ref={pageRef} className="flex min-h-svh flex-col items-center justify-center gap-6 bg-vice-dark px-6 text-vice-cream"><h1 tabIndex={-1} className="text-4xl focus:outline-none">Mission not found.</h1><Link to="/projects" className="rounded-full border border-vice-cream/25 px-6 py-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Back to the archive</Link></div>

  return (
    <div ref={pageRef} data-theme={preview.slug} className="project-archive relative isolate overflow-clip font-body text-vice-cream">
      <ProjectBackdrop active={preview} paused={paused || !!reducedMotion} pageRef={pageRef} />
      <header className="mx-auto max-w-7xl px-6 pb-12 pt-28 sm:px-12 lg:px-16 lg:pb-16 lg:pt-32">
        <div data-archive-reveal className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
          <h1 tabIndex={-1} className="m-0 max-w-[12ch] text-balance font-[family-name:var(--hero-display)] text-7xl leading-[0.88] tracking-[-0.025em] focus:outline-none sm:text-8xl xl:text-9xl">{projectsPage.title}</h1>
          <div><p className="m-0 text-xl leading-snug text-vice-blush sm:text-2xl">{projectsPage.highlight}</p><p className="mb-0 mt-4 max-w-md text-sm leading-7 text-vice-cream/75">{projectsPage.description}</p><button onClick={() => setPaused(!paused)} disabled={!!reducedMotion} aria-pressed={paused || !!reducedMotion} className="mt-5 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/25 bg-vice-dark/50 px-4 text-xs transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue disabled:cursor-default disabled:opacity-60">{paused || reducedMotion ? <Play size={14} aria-hidden="true" /> : <Pause size={14} aria-hidden="true" />}<span>{paused || reducedMotion ? 'Scenes paused' : 'Pause the scenes'}</span></button></div>
        </div>
      </header>

      <section aria-label="Interactive project selection" className="mx-auto grid max-w-7xl gap-12 px-6 pb-20 sm:px-12 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-16 lg:px-16 lg:pb-28">
        <ProjectPicker projects={visibleProjects} selected={selected} preview={preview} category={category} onCategory={changeCategory} onPreview={setPreviewId} onChoose={choose} reducedMotion={reducedMotion} />
        <ProjectStage project={preview} reducedMotion={reducedMotion} paused={paused} onChoose={choose} />
      </section>

      <ProjectCaseStudy project={selected} sectionRef={studyRef} />
      <section data-archive-reveal className="border-t border-vice-cream/15 bg-vice-nav/95 px-6 py-20 sm:px-12 lg:px-16">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2 lg:gap-20"><div><h2 className="m-0 max-w-[15ch] text-balance font-[family-name:var(--hero-display)] text-5xl leading-none sm:text-6xl">{projectsPage.philosophy.title}</h2><p className="mb-0 mt-6 max-w-lg text-base leading-8 text-vice-cream/75">{projectsPage.philosophy.description}</p></div><div className="self-center"><p className="m-0 text-xl leading-8 text-vice-blush">{projectsPage.callToAction.description}</p><div className="mt-7 flex flex-wrap gap-3">{email && <a href={email.url} className="inline-flex min-h-12 items-center gap-2 rounded-full bg-vice-blush px-6 py-3 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue"><Mail size={17} strokeWidth={1.5} aria-hidden="true" />{projectsPage.callToAction.primaryButton.label}</a>}<Link to={projectsPage.callToAction.secondaryButton.path} className="inline-flex min-h-12 items-center rounded-full border border-vice-cream/25 px-6 py-3 text-sm transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">{projectsPage.callToAction.secondaryButton.label}</Link></div></div></div>
      </section>
    </div>
  )
}
