import { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'motion/react'
import { Compass, LocateFixed, Minus, Plus } from 'lucide-react'
import { gsap } from 'gsap'
import { MotionPathPlugin } from 'gsap/MotionPathPlugin'
import { constrainCamera, districtCamera, routePath, skillDistricts } from './skillsModel'
import { DistrictIcon } from './SkillLogo'

gsap.registerPlugin(MotionPathPlugin)

export default function SkillsMap({ selected, onSelect, focusRequest, paused, reducedMotion }) {
  const stageRef = useRef(null)
  const worldRef = useRef(null)
  const routeRef = useRef(null)
  const travelerRef = useRef(null)
  const dragRef = useRef(null)
  const previousFocus = useRef(focusRequest)
  const pauseRef = useRef(paused)
  const syncRef = useRef(null)
  const [zoom, setZoom] = useState(1)

  const readCamera = useCallback(() => ({
    scale: Number(gsap.getProperty(worldRef.current, 'scaleX')) || 1,
    x: Number(gsap.getProperty(worldRef.current, 'x')) || 0,
    y: Number(gsap.getProperty(worldRef.current, 'y')) || 0,
  }), [])

  const moveCamera = useCallback((camera, immediate = false) => {
    const stage = stageRef.current
    if (!stage || !worldRef.current) return
    const next = constrainCamera(camera, stage.clientWidth, stage.clientHeight)
    gsap.killTweensOf(worldRef.current)
    gsap.to(worldRef.current, { ...next, duration: immediate || reducedMotion ? 0 : 0.65, ease: 'power3.out', overwrite: true })
    setZoom(next.scale)
  }, [reducedMotion])

  function changeZoom(delta) {
    const camera = readCamera()
    const nextScale = Math.max(1, Math.min(2.5, camera.scale + delta))
    moveCamera({ scale: nextScale, x: camera.x * nextScale / camera.scale, y: camera.y * nextScale / camera.scale })
  }

  useEffect(() => {
    if (previousFocus.current === focusRequest) return
    previousFocus.current = focusRequest
    const stage = stageRef.current
    moveCamera(districtCamera(selected, stage.clientWidth, stage.clientHeight, Math.max(1.4, readCamera().scale)))
  }, [focusRequest, selected, moveCamera, readCamera])

  useEffect(() => {
    pauseRef.current = paused
    syncRef.current?.()
  }, [paused])

  useEffect(() => {
    const stage = stageRef.current
    const path = routeRef.current
    let visible = false
    const context = gsap.context(() => {}, stage)
    let traveler
    let drawing
    context.add(() => {
      const length = path.getTotalLength()
      gsap.set(path, { strokeDasharray: length, strokeDashoffset: pauseRef.current ? 0 : length })
      drawing = gsap.to(path, { strokeDashoffset: 0, duration: 1.2, ease: 'power2.out', paused: true })
      traveler = gsap.to(travelerRef.current, { motionPath: { path: routePath(selected.route) }, duration: 7, repeat: -1, ease: 'none', paused: true })
    })
    function sync() {
      const moving = visible && !document.hidden && !pauseRef.current
      stage.dataset.moving = String(moving)
      if (moving) { traveler.play(); drawing.play() }
      else { traveler.pause(); drawing.pause() }
    }
    syncRef.current = sync
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync() })
    observer.observe(stage)
    document.addEventListener('visibilitychange', sync)
    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', sync)
      syncRef.current = null
      context.revert()
    }
  }, [selected])

  useEffect(() => {
    const stage = stageRef.current
    const world = worldRef.current
    const observer = new ResizeObserver(() => moveCamera(readCamera(), true))
    observer.observe(stage)
    return () => { observer.disconnect(); gsap.killTweensOf(world) }
  }, [moveCamera, readCamera])

  function pointerDown(event) {
    if (!event.isPrimary || event.button !== 0 || event.target.closest('button, a')) return
    gsap.killTweensOf(worldRef.current)
    dragRef.current = { pointer: event.pointerId, x: event.clientX, y: event.clientY, camera: readCamera() }
    stageRef.current.setPointerCapture(event.pointerId)
    stageRef.current.dataset.dragging = 'true'
  }
  function pointerMove(event) {
    const drag = dragRef.current
    if (!drag || event.pointerId !== drag.pointer) return
    const stage = stageRef.current
    gsap.set(worldRef.current, constrainCamera({ ...drag.camera, x: drag.camera.x + event.clientX - drag.x, y: drag.camera.y + event.clientY - drag.y }, stage.clientWidth, stage.clientHeight))
  }
  function pointerUp(event) {
    if (dragRef.current?.pointer !== event.pointerId) return
    dragRef.current = null
    stageRef.current.dataset.dragging = 'false'
    if (stageRef.current.hasPointerCapture(event.pointerId)) stageRef.current.releasePointerCapture(event.pointerId)
  }
  function keydown(event) {
    if (event.target !== event.currentTarget) return
    const camera = readCamera()
    const directions = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] }
    if (directions[event.key]) { event.preventDefault(); moveCamera({ ...camera, x: camera.x + directions[event.key][0], y: camera.y + directions[event.key][1] }) }
    else if (['+', '=', '-'].includes(event.key)) { event.preventDefault(); changeZoom(event.key === '-' ? -0.25 : 0.25) }
    else if (event.key === 'Home') { event.preventDefault(); moveCamera({ scale: 1, x: 0, y: 0 }) }
  }

  return (
    <div ref={stageRef} data-lenis-prevent data-moving="false" role="region" aria-label="Interactive Leonida-inspired skills map" aria-describedby="skills-map-help" tabIndex={0}
      onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={pointerUp} onLostPointerCapture={pointerUp} onKeyDown={keydown}
      className="skills-map-stage relative h-112 touch-none overflow-hidden bg-map-ocean outline-offset-[-4px] focus-visible:outline-2 focus-visible:outline-vice-blue sm:h-144 lg:h-176">
      <div ref={worldRef} className="absolute inset-0 origin-center">
        <div className="map-water absolute inset-0" aria-hidden="true">
          <svg viewBox="0 0 1000 667" preserveAspectRatio="none" className="map-water-lines absolute -inset-[10%] h-[120%] w-[120%]" fill="none">
            {Array.from({ length: 15 }, (_, index) => <path key={index} d={`M-100 ${index * 55} Q0 ${index * 55 - 12} 100 ${index * 55} T300 ${index * 55} T500 ${index * 55} T700 ${index * 55} T900 ${index * 55} T1100 ${index * 55}`} stroke="currentColor" strokeWidth="1.3" />)}
          </svg>
        </div>
        <img src="/images/skills/leonida-skill-map.png" alt="" draggable={false} width="1536" height="1024" fetchPriority="high" className="pointer-events-none absolute inset-0 h-full w-full select-none object-fill" />
        <svg viewBox="0 0 1000 667" preserveAspectRatio="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
          {skillDistricts.map(district => <path key={district.id} d={routePath(district.route)} fill="none" className="text-vice-dark/40" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
          <path ref={routeRef} d={routePath(selected.route)} fill="none" className="text-vice-blush" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
          <circle ref={travelerRef} r="5" className="fill-vice-cream" stroke="var(--color-vice-dark)" strokeWidth="2" />
        </svg>
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <span key={index} className="map-breeze" style={{ top: `${15 + index * 19 % 75}%`, animationDelay: `${-index * 2.7}s`, animationDuration: `${13 + index % 5}s` }} />)}</div>
        {skillDistricts.map(district => (
          <div key={district.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${district.x}%`, top: `${district.y}%` }}>
            <motion.button onClick={() => onSelect(district.id)} aria-pressed={selected.id === district.id} aria-label={`Set waypoint to ${district.title}, ${district.technologies.length} technologies`} title={district.title}
              whileHover={reducedMotion ? undefined : { scale: 1.1 }} whileTap={reducedMotion ? undefined : { scale: 0.95 }}
              className={`relative flex size-11 cursor-pointer items-center justify-center rounded-full border-2 shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-cream ${selected.id === district.id ? 'border-vice-cream bg-vice-blush text-vice-dark' : 'border-vice-cream/80 bg-vice-dark text-vice-cream hover:bg-vice-panel'}`}>
              <DistrictIcon id={district.id} size={20} strokeWidth={1.5} aria-hidden="true" />
            </motion.button>
            <span className={`pointer-events-none absolute left-1/2 top-full mt-2 -translate-x-1/2 whitespace-nowrap rounded bg-vice-dark px-2.5 py-1.5 text-[0.6875rem] leading-4 text-vice-cream ${selected.id === district.id ? 'opacity-100' : 'opacity-85'}`}>{district.name}</span>
          </div>
        ))}
      </div>

      <div className="pointer-events-none absolute left-4 top-4 rounded-lg bg-vice-dark/95 px-4 py-3 font-body text-vice-cream"><p className="m-0 text-sm">Leonida skill atlas</p><p className="mb-0 mt-1 text-[0.6875rem] text-vice-cream/60">Choose a district. Set a waypoint.</p></div>
      <div className="absolute right-4 top-4 flex flex-col gap-2" aria-label="Map zoom controls">
        <button onClick={() => changeZoom(0.25)} disabled={zoom >= 2.5} aria-label="Zoom in" className="map-control"><Plus size={18} /></button>
        <button onClick={() => changeZoom(-0.25)} disabled={zoom <= 1} aria-label="Zoom out" className="map-control"><Minus size={18} /></button>
        <button onClick={() => moveCamera({ scale: 1, x: 0, y: 0 })} aria-label="Show the whole map" className="map-control"><LocateFixed size={18} /></button>
      </div>
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 rounded-lg bg-vice-dark/95 px-3 py-2 text-xs text-vice-cream" aria-hidden="true"><Compass size={18} strokeWidth={1.5} /><span className="hidden sm:inline">North</span></div>
      <span className="pointer-events-none absolute bottom-4 right-4 rounded-lg bg-vice-dark/95 px-3 py-2 text-xs tabular-nums text-vice-cream">{zoom.toFixed(2)}×</span>
    </div>
  )
}
