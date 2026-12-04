import { AnimatePresence, motion } from 'motion/react'
import { MapPin } from 'lucide-react'
import SkillLogo, { DistrictIcon } from './SkillLogo'

export default function SkillPanel({ district, reducedMotion }) {
  return (
    <aside aria-label="Selected skill district" className="min-w-0 border-t border-vice-cream/15 bg-vice-panel p-6 sm:p-8 lg:border-l lg:border-t-0">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div key={district.id} initial={{ opacity: reducedMotion ? 1 : 0, y: reducedMotion ? 0 : 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: reducedMotion ? 1 : 0 }} transition={{ duration: reducedMotion ? 0 : 0.18 }}>
          <DistrictIcon id={district.id} size={32} strokeWidth={1.3} className="mb-5 text-vice-blush" aria-hidden="true" />
          <h2 className="m-0 text-2xl font-normal leading-tight text-vice-cream">{district.title}</h2>
          <p className="mb-0 mt-3 flex items-center gap-2 text-xs text-vice-blush"><MapPin size={14} strokeWidth={1.5} aria-hidden="true" />{district.name}</p>
          <p aria-live="polite" className="mb-0 mt-5 text-sm leading-7 text-vice-cream/70">{district.description}</p>
          <p className="mb-0 mt-6 border-b border-vice-cream/15 pb-3 text-xs text-vice-cream/60">{district.technologies.length} skills in this district</p>
          <ul className="mb-0 mt-1 grid list-none grid-cols-2 gap-x-4 p-0 lg:grid-cols-1 xl:grid-cols-2">{district.technologies.map(technology => <li key={technology}><SkillLogo technology={technology} compact /></li>)}</ul>
        </motion.div>
      </AnimatePresence>
    </aside>
  )
}
