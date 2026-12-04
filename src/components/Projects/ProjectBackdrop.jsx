import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { mapleCrops, projectCatalog } from './projectCatalog'

export default function ProjectBackdrop({ active, paused, pageRef }) {
  const backdropRef = useRef(null)
  const pauseRef = useRef(paused)
  const activeRef = useRef(active.slug)
  const syncRef = useRef(null)

  useEffect(() => { pauseRef.current = paused; activeRef.current = active.slug; syncRef.current?.() }, [active.slug, paused])

  useEffect(() => {
    const backdrop = backdropRef.current
    const animations = []
    let visible = false
    const context = gsap.context(() => {
      backdrop.querySelectorAll('[data-scene-photo]').forEach(photo => {
        const slug = photo.dataset.scenePhoto
        gsap.set(photo, { scale: 1.04 })
        const animation = gsap.to(photo, { scale: 1.11, xPercent: slug === 'ronin' ? -1.5 : 1, yPercent: -1, duration: slug === 'ronin' ? 13 : 20, repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true })
        animations.push({ slug, animation })
      })
      backdrop.querySelectorAll('[data-archive-leaf]').forEach((leaf, index) => {
        const duration = 4.5 + index % 4
        const position = ((index * 37 + 13) % 110) / 100
        const animation = gsap.timeline({ paused: true, repeat: -1, repeatRefresh: true })
        animation.set(leaf, { x: () => backdrop.clientWidth * position + 130, y: -80, rotation: index * 39, opacity: 0 })
          .to(leaf, { x: () => backdrop.clientWidth * position - 260, y: () => backdrop.clientHeight + 100, duration, ease: 'none' }, 0)
          .to(leaf, { rotation: index * 39 + (index % 2 ? 270 : -240), rotationY: 160, duration, ease: 'sine.inOut' }, 0)
          .to(leaf, { opacity: 0.8, duration: 0.5 }, 0)
          .to(leaf, { opacity: 0, duration: 0.6 }, duration - 0.6)
        animation.progress(index * 0.127 % 1)
        animations.push({ slug: 'ronin', animation })
      })
    }, backdrop)
    function sync() {
      const moving = visible && !document.hidden && !pauseRef.current
      backdrop.dataset.moving = String(moving)
      animations.forEach(({ slug, animation }) => { if (moving && activeRef.current === slug) animation.play(); else animation.pause() })
    }
    syncRef.current = sync
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(pageRef.current)
    const resize = new ResizeObserver(() => animations.filter(item => item.slug === 'ronin').forEach(item => item.animation.invalidate()))
    resize.observe(backdrop)
    document.addEventListener('visibilitychange', sync)
    return () => { observer.disconnect(); resize.disconnect(); document.removeEventListener('visibilitychange', sync); syncRef.current = null; context.revert() }
  }, [pageRef])

  return (
    <div ref={backdropRef} data-moving="false" className="archive-backdrop pointer-events-none fixed inset-0 -z-10 overflow-hidden" aria-hidden="true">
      {projectCatalog.map(project => <div key={project.id} className={`archive-backdrop-layer archive-scene-${project.slug}`} data-active={active.id === project.id}><img data-scene-photo={project.slug} src={`/images/projects/${project.image}`} alt="" className="absolute inset-0 h-full w-full object-cover" /><div className="archive-scene-shade absolute inset-0" /></div>)}
      <div className="archive-atmosphere" data-active={active.slug === 'mosaic-spaces'}>
        <div className="archive-sunlight" />
        {Array.from({ length: 12 }, (_, index) => <span key={index} className="archive-dust" style={{ left: `${index * 31 % 100}%`, top: `${index * 17 % 90}%`, animationDelay: `${-index * 1.9}s` }} />)}
      </div>
      <div className="archive-atmosphere absolute inset-0 overflow-hidden [perspective:800px]" data-active={active.slug === 'ronin'}>
        {Array.from({ length: 18 }, (_, index) => <div key={index} data-archive-leaf className="absolute left-0 top-0 aspect-square opacity-0" style={{ width: `${22 + index % 5 * 9}px` }}><svg viewBox={mapleCrops[index % mapleCrops.length].join(' ')} className="h-full w-full overflow-hidden" focusable="false"><image href="/images/projects/maple-leaves.webp" width="1536" height="1024" /></svg></div>)}
        {Array.from({ length: 8 }, (_, index) => <span key={index} className="archive-wind" style={{ top: `${index * 23 % 93}%`, animationDelay: `${-index * 0.9}s` }} />)}
      </div>
      <div className="archive-atmosphere absolute inset-0" data-active={active.slug === 'clipsquad'}>
        {Array.from({ length: 14 }, (_, index) => <span key={index} className="archive-gaming-particle" style={{ left: `${index * 29 % 100}%`, top: `${15 + index * 19 % 80}%`, animationDelay: `${-index * 0.8}s` }} />)}
        <div className="absolute bottom-8 right-10 flex h-24 items-end gap-2 opacity-15">{Array.from({ length: 10 }, (_, index) => <span key={index} className="archive-voice-bar" style={{ height: `${25 + index * 17 % 70}%`, animationDelay: `${-index * 0.14}s` }} />)}</div>
      </div>
    </div>
  )
}
