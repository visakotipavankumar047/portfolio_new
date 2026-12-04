import { Navigation2 } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { journey } from './experienceModel'

export default function CareerNavigation({ active, onNavigate }) {
  const listRef = useRef(null)
  useEffect(() => {
    const list = listRef.current
    const link = list.querySelector('[aria-current="step"]')
    if (link) list.scrollTo({ left: list.scrollLeft + link.getBoundingClientRect().left - list.getBoundingClientRect().left - (list.clientWidth - link.clientWidth) / 2, behavior: 'instant' })
  }, [active.id])
  return (
    <nav aria-label="Career checkpoints" className="relative z-20 border-t border-vice-cream/20 bg-vice-nav px-5 sm:px-12 lg:px-16">
      <ol ref={listRef} className="mx-auto my-0 flex max-w-7xl list-none gap-5 overflow-x-auto p-0 sm:gap-8">
        {journey.map((experience, index) => <li key={experience.id} className="min-w-40 flex-1">
          <a href={`#${experience.id}`} onClick={event => { event.preventDefault(); onNavigate(experience.id) }} aria-current={active.id === experience.id ? 'step' : undefined}
            className={`group flex min-h-16 items-center gap-3 rounded-sm px-1 py-3 text-sm transition-colors hover:text-vice-blush focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-vice-blue ${active.id === experience.id ? 'text-vice-cream' : 'text-vice-cream/60'}`}>
            <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-current text-xs tabular-nums" aria-hidden="true">{active.id === experience.id ? <Navigation2 size={14} className="text-vice-blue" /> : index + 1}</span>
            <span><span className="block">{experience.company}</span><span className="mt-1.5 block text-xs text-vice-cream/60">{experience.startDate} · {experience.type}</span></span>
          </a>
        </li>)}
      </ol>
    </nav>
  )
}
