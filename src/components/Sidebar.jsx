import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { gsap } from 'gsap'
import { BriefcaseBusiness, Code2, FolderOpen, Gamepad2, House, MapPin, Menu, Send, UserRound, X } from 'lucide-react'
import { navigation } from '../constants/navigation'
import './Sidebar.css'

const icons = {
  '/': House,
  '/about': UserRound,
  '/skills': Code2,
  '/experience': BriefcaseBusiness,
  '/projects': FolderOpen,
  '/playground': Gamepad2,
  '/contact': Send,
}

function SidebarContent({ onNavigate }) {
  const contentRef = useRef(null)
  const reducedMotion = useReducedMotion()
  const { pathname } = useLocation()
  const current = navigation.find(item => item.path === pathname)

  useEffect(() => {
    if (reducedMotion) return
    const context = gsap.context(() => {
      gsap.fromTo('[data-nav-row]', { x: -12, opacity: 0 }, {
        x: 0, opacity: 1, duration: 0.45, stagger: 0.045, ease: 'power3.out', clearProps: 'all',
      })
    }, contentRef)
    return () => context.revert()
  }, [reducedMotion])

  return (
    <div ref={contentRef} className="relative isolate flex h-full min-h-0 flex-col overflow-hidden bg-vice-nav font-body text-vice-cream">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="sidenav-palm sidenav-palm-far" />
        <div className="sidenav-palm sidenav-palm-near" />
      </div>
      <div className="relative flex items-center justify-between px-6 pt-5">
        <Link to="/" onClick={onNavigate} className="inline-flex rounded-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue" aria-label="Vice, home">
          <img src="/logo.png" alt="Vice" width="1254" height="1254" className="h-20 w-20 object-contain mix-blend-screen" />
        </Link>
          <button onClick={onNavigate} aria-label="Close navigation" className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-vice-cream/15 text-vice-cream transition-colors hover:bg-vice-cream/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">
            <X size={19} strokeWidth={1.5} />
          </button>
      </div>

      <h2 id="navigation-title" className="relative px-7 pb-5 pt-3 font-[family-name:var(--hero-display)] text-4xl leading-none">The city is yours<span className="text-vice-pink">.</span></h2>

      <nav aria-label="Main navigation" className="relative min-h-0 flex-1 overflow-y-auto px-4 pb-5 [scrollbar-color:var(--color-vice-pink)_transparent] [scrollbar-width:thin]">
        <ul className="space-y-1">
          {navigation.map(item => {
            const Icon = icons[item.path] ?? MapPin
            return (
              <li key={item.id} data-nav-row>
                <NavLink to={item.path} end={item.path === '/'} onClick={onNavigate}
                  className={({ isActive }) => `group relative flex min-h-16 items-center gap-3 overflow-hidden rounded-xl px-4 py-3 transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vice-blue ${isActive ? 'text-vice-dark' : 'text-vice-cream/85 hover:bg-vice-cream/5 hover:text-vice-cream'}`}>
                  {({ isActive }) => (
                    <>
                      {isActive && <motion.span layoutId="active-navigation-page" className="absolute inset-0 rounded-xl bg-vice-blush" transition={reducedMotion ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }} />}
                      <motion.span aria-hidden="true" className="relative shrink-0" whileHover={reducedMotion ? undefined : { rotate: -6 }}>
                        <Icon size={20} strokeWidth={1.5} />
                      </motion.span>
                      <span className="relative min-w-0 flex-1">
                        <span className="block text-[0.9375rem] leading-5">{item.label}</span>
                        <span className={`mt-1 block text-xs leading-4 ${isActive ? 'text-vice-dark/75' : 'text-vice-cream/60'}`}>{item.theme}</span>
                      </span>
                      {isActive && <MapPin aria-hidden="true" size={14} strokeWidth={1.5} className="relative shrink-0" />}
                    </>
                  )}
                </NavLink>
              </li>
            )
          })}
        </ul>
      </nav>

      <div className="relative shrink-0 overflow-hidden border-t border-vice-cream/10 px-7 pb-7 pt-6">
        <div className="relative flex items-center gap-2 text-xs text-vice-cream/75"><MapPin size={14} strokeWidth={1.5} aria-hidden="true" /><span>{current ? `You're in ${current.label}` : 'Off the beaten path'}</span></div>
        <p className="relative mb-0 mt-3 text-sm">Take the scenic route.</p>
      </div>
    </div>
  )
}

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const drawerRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const drawer = drawerRef.current
    const previousFocus = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    drawer.querySelector('button')?.focus()

    function close() { setOpen(false) }
    function keydown(event) {
      if (event.key === 'Escape') { event.preventDefault(); close(); return }
      if (event.key !== 'Tab') return
      const focusable = drawer.querySelectorAll('a[href], button:not(:disabled)')
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
        event.preventDefault(); last?.focus()
      } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
        event.preventDefault(); first?.focus()
      }
    }
    document.addEventListener('keydown', keydown)
    window.addEventListener('popstate', close)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', keydown)
      window.removeEventListener('popstate', close)
      previousFocus?.focus()
    }
  }, [open])

  return (
    <>
      <div className="nav-launcher fixed left-0 top-0 z-30 flex h-32 w-44 items-start p-6">
        <button onClick={() => setOpen(true)} aria-label="Open navigation" aria-expanded={open} aria-controls={open ? 'side-navigation' : undefined}
          className="nav-toggle flex min-h-12 cursor-pointer items-center gap-3 rounded-full border border-vice-cream/25 bg-vice-nav px-5 font-body text-xs text-vice-cream transition-[opacity,transform,background-color] duration-300 hover:bg-vice-panel focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">
          <Menu size={21} strokeWidth={1.5} /><span>Explore</span>
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.3 }}>
            <div className="absolute inset-0 bg-vice-dark/80" onClick={() => setOpen(false)} aria-hidden="true" />
            <motion.aside ref={drawerRef} id="side-navigation" role="dialog" aria-modal="true" aria-labelledby="navigation-title"
              initial={{ x: reducedMotion ? 0 : '-100%' }} animate={{ x: 0 }} exit={{ x: reducedMotion ? 0 : '-100%' }}
              transition={{ duration: reducedMotion ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-0 left-0 w-96 max-w-[calc(100%_-_2rem)] border-r border-vice-cream/10">
              <SidebarContent onNavigate={() => setOpen(false)} />
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
