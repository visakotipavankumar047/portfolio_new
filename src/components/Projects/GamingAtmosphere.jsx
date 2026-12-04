import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'

export default function GamingAtmosphere({ paused }) {
  const frameRef = useRef(null)
  const pausedRef = useRef(paused)
  const syncRef = useRef(null)

  useEffect(() => { pausedRef.current = paused; syncRef.current?.() }, [paused])

  useEffect(() => {
    const frame = frameRef.current
    const animations = []
    let visible = false
    const context = gsap.context(() => {
      frame.querySelectorAll('[data-gaming-particle]').forEach((particle, index) => {
        const animation = gsap.fromTo(particle, { y: 55, rotation: 0, opacity: 0 }, {
          y: -130, x: index % 2 ? 24 : -24, rotation: index % 2 ? 90 : -90,
          keyframes: { opacity: [0, 0.5, 0.5, 0] }, duration: 6 + index % 4,
          repeat: -1, ease: 'none', paused: true,
        })
        animation.progress(index * 0.137 % 1)
        animations.push(animation)
      })
      frame.querySelectorAll('[data-gaming-bar]').forEach((bar, index) => {
        animations.push(gsap.fromTo(bar, { scaleY: 0.25 }, {
          scaleY: 1, duration: 0.55 + index % 4 * 0.16, delay: index * 0.08,
          repeat: -1, yoyo: true, ease: 'sine.inOut', paused: true,
        }))
      })
    }, frame)
    function sync() {
      animations.forEach(animation => {
        if (visible && !document.hidden && !pausedRef.current) animation.play()
        else animation.pause()
      })
    }
    syncRef.current = sync
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(frame)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      syncRef.current = null
      context.revert()
    }
  }, [])

  return (
    <div ref={frameRef} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden text-vice-blue">
      {Array.from({ length: 14 }, (_, index) => <span key={index} data-gaming-particle className="absolute size-1.5 border border-current opacity-0" style={{ left: `${8 + index * 29 % 85}%`, top: `${25 + index * 19 % 70}%` }} />)}
      <div className="absolute bottom-5 right-6 flex h-16 items-end gap-1.5 opacity-45">
        {Array.from({ length: 10 }, (_, index) => <span key={index} data-gaming-bar className="block w-1 origin-bottom rounded-t-sm bg-current" style={{ height: `${25 + index * 17 % 70}%` }} />)}
      </div>
    </div>
  )
}
