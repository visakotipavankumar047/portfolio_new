import { useEffect } from 'react'
import { rainDrops } from './experienceModel'

export default function RoadScene({ paused, rain, pageRef, sceneRef }) {
  useEffect(() => {
    const scene = sceneRef.current
    let visible = false
    function sync() { scene.dataset.moving = String(visible && !document.hidden && !paused) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(pageRef.current)
    document.addEventListener('visibilitychange', sync)
    sync()
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [pageRef, sceneRef, paused])

  return (
    <div ref={sceneRef} className="career-scene pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-vice-nav" aria-hidden="true" data-moving="false" data-rain={rain}>
      <div className="career-sky absolute inset-0" />
      <div className="career-sun absolute left-[12%] top-[24%] aspect-square w-32 rounded-full bg-vice-blush/15 sm:w-52" />
      {[0, 1, 2, 3].map(index => <img key={index} src="/images/vice-city/palm.png" alt="" width="1024" height="1536" className={`career-palm career-palm-${index} absolute w-auto origin-bottom object-contain`} style={{ animationDelay: `${-index * 1.7}s`, animationDuration: `${6 + index}s` }} />)}
      <div className="career-rain absolute inset-0 overflow-hidden">{rainDrops.map((drop, index) => <span key={index} className="career-raindrop absolute top-0 bg-vice-cream/55" style={{ left: `${drop.left}%`, width: `${drop.width}px`, height: `${drop.height}px`, animationDelay: `${drop.delay}s`, animationDuration: `${drop.duration}s` }} />)}</div>
      <div className="career-scene-shade absolute inset-0" />
    </div>
  )
}
