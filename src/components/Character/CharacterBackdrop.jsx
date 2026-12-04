import { useEffect, useRef } from 'react'

const lights = [[1.9, 23.5], [4.1, 27.1], [5.2, 29.1], [3.9, 33], [11.5, 37], [15.7, 46.2], [85.9, 42.3], [91.8, 28.5], [95.6, 23.1], [98.8, 31.7], [90.4, 54.3], [95.2, 57.6]]

export default function CharacterBackdrop({ paused, night = false }) {
  const backdropRef = useRef(null)

  useEffect(() => {
    const backdrop = backdropRef.current
    let visible = false
    function sync() { backdrop.dataset.moving = String(visible && !document.hidden && !paused) }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(backdrop)
    document.addEventListener('visibilitychange', sync)
    return () => { observer.disconnect(); document.removeEventListener('visibilitychange', sync) }
  }, [paused])

  return (
    <div ref={backdropRef} data-moving="false" className="character-backdrop pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="character-city absolute -inset-4">
        <img src={`/images/vice-city/${night ? 'skyline-night.png' : 'skyline.png'}`} alt="" width="1536" height="1024" className="h-full w-full object-fill" loading={night ? 'lazy' : 'eager'} />
        {lights.map(([left, top], index) => <span key={index} className="character-window" style={{ left: `${left}%`, top: `${top}%`, animationDuration: `${4 + index % 5}s`, animationDelay: `${-index * 0.8}s` }} />)}
      </div>
      <div className="absolute inset-0 bg-linear-to-r from-vice-dark/95 via-vice-dark/80 to-vice-dark/50" />
      <div className="character-palm character-palm-left" /><div className="character-palm character-palm-right" />
      {Array.from({ length: 14 }, (_, index) => <span key={index} className="character-air" style={{ top: `${25 + index * 19 % 66}%`, animationDelay: `${-index * 2.7}s`, animationDuration: `${14 + index % 6}s` }} />)}
    </div>
  )
}
