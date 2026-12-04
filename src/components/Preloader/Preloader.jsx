import { useEffect, useState } from 'react'
import { preloadImages } from './preloadImages'

const assets = [
  '/logo.png',
  '/images/vice-city/skyline.png',
  '/images/vice-city/palm.png',
  '/images/vice-city/sports-car.png',
]

export default function Preloader({ children }) {
  const [progress, setProgress] = useState(0)
  const [phase, setPhase] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    preloadImages(assets, { signal: controller.signal, onProgress: setProgress }).then(() => {
      if (!controller.signal.aborted) {
        setProgress(1)
        setPhase('leaving')
      }
    })
    return () => controller.abort()
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const timer = setTimeout(() => setPhase('done'), reduced ? 0 : 650)
    return () => clearTimeout(timer)
  }, [phase])

  useEffect(() => {
    if (phase === 'done') return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = previous }
  }, [phase])

  return (
    <>
      <div inert={phase !== 'done'} aria-busy={phase !== 'done'}>{children}</div>
      {phase !== 'done' && (
        <div className={`fixed inset-0 z-50 flex min-h-svh flex-col overflow-hidden bg-vice-dark font-body text-vice-cream transition-opacity duration-500 ease-out motion-reduce:transition-none ${phase === 'leaving' ? 'pointer-events-none opacity-0' : 'opacity-100'}`}>
          <img src="/images/vice-city/skyline.png" alt="" aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-linear-to-b from-vice-dark/60 via-vice-dark/60 to-vice-dark" aria-hidden="true" />

          <div className="relative flex flex-1 flex-col items-center justify-center px-6 pb-12 pt-16 sm:pb-16">
            <img src="/logo.png" alt="Vice" width="1254" height="1254" fetchPriority="high"
              className="h-52 w-52 object-contain mix-blend-screen sm:h-72 sm:w-72" />
            <p className="mt-5 text-center font-[family-name:var(--hero-display)] text-4xl leading-none sm:text-5xl">Chasing the sunset.</p>

            <div className="mt-10 w-full max-w-xs">
              <div className="mb-3 flex items-center justify-between gap-4 text-xs sm:text-sm">
                <span role="status">{phase === 'leaving' ? 'Welcome to Vice' : 'Preparing the boulevard'}</span>
                <span className="tabular-nums" aria-hidden="true">{Math.round(progress * 100)}%</span>
              </div>
              <div role="progressbar" aria-label="Preparing the site" aria-valuemin={0} aria-valuemax={100}
                aria-valuenow={Math.round(progress * 100)} className="h-0.5 overflow-hidden rounded-full bg-vice-cream/15">
                <div className="h-full origin-left bg-linear-to-r from-vice-pink to-vice-orange transition-transform duration-300 ease-out motion-reduce:transition-none"
                  style={{ transform: `scaleX(${progress})` }} />
              </div>
            </div>
          </div>

          <div className="relative flex items-center justify-between gap-4 px-6 pb-8 text-xs text-vice-cream/75 sm:px-12">
            <span>Creative developer</span><span>See you on the other side.</span>
          </div>
        </div>
      )}
    </>
  )
}
