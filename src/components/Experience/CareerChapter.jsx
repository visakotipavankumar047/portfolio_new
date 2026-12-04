import { BrainCircuit, BriefcaseBusiness, ChevronDown, Code2, Layers3, MapPin, PenTool } from 'lucide-react'
import { useState } from 'react'
import { motion } from 'motion/react'

function areaIcon(area) {
  if (/AI|Intelligence|LLM|Language|Retrieval|RAG|Prompt|Embedding|Agent|Tool Calling|Structured Output/.test(area)) return BrainCircuit
  if (/Design|Wirefram|Prototyp/.test(area)) return PenTool
  if (/Full Stack|Backend|Architecture|Enterprise|Business/.test(area)) return Layers3
  return Code2
}

export default function CareerChapter({ experience, active, slideCount, reducedMotion }) {
  const [expanded, setExpanded] = useState(false)
  return (
    <article id={experience.id} aria-labelledby={`${experience.id}-heading`} aria-hidden={!active} inert={!active}
      className="career-checkpoint flex h-full min-w-0 shrink-0 snap-start items-center justify-center px-5 py-5 sm:px-12 sm:py-7" style={{ flexBasis: `${100 / slideCount}%` }}>
      <div data-lenis-prevent tabIndex={0} aria-label={`${experience.company}: ${experience.role} details`} className="career-role-copy max-h-full w-full max-w-5xl overflow-y-auto rounded-xl border border-vice-cream/20 bg-vice-nav/95 p-6 focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-vice-blue sm:p-9">
        <div className="grid gap-7 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12">
          <header>
            <p className="m-0 text-xs leading-6 tabular-nums text-vice-blush">{experience.startDate} — {experience.endDate}</p>
            <h2 id={`${experience.id}-heading`} tabIndex={-1} className="mb-0 mt-3 break-words font-[family-name:var(--hero-display)] text-4xl leading-none focus:outline-none sm:text-5xl">{experience.company}</h2>
            <p className="mb-0 mt-4 text-xl leading-snug text-vice-cream sm:text-2xl">{experience.role}</p>
            <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-xs leading-6 text-vice-cream/60">
              <span className="inline-flex items-center gap-2"><MapPin size={14} aria-hidden="true" />{experience.location}</span>
              <span className="inline-flex items-center gap-2"><BriefcaseBusiness size={14} aria-hidden="true" />{experience.type}</span>
            </div>
          </header>
          <div>
            <p className="m-0 text-sm leading-7 text-vice-cream/80 sm:text-base sm:leading-8">{experience.overview}</p>
            <div className="mt-6 border-y border-vice-cream/20 py-2">
              <button type="button" aria-expanded={expanded} aria-controls={`${experience.id}-role-details`} onClick={() => setExpanded(value => !value)} className="flex min-h-12 w-full cursor-pointer items-center justify-between gap-4 rounded text-left text-sm text-vice-blue focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue">Explore this role<ChevronDown size={17} aria-hidden="true" className={`shrink-0 transition-transform duration-300 motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} /></button>
              <motion.div id={`${experience.id}-role-details`} role="region" aria-label={`${experience.company} role details`} aria-hidden={!expanded} inert={!expanded} initial={false} animate={expanded ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }} transition={{ duration: reducedMotion ? 0 : 0.38, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
              <section className="py-5" aria-labelledby={`${experience.id}-project`}>
                <h3 id={`${experience.id}-project`} className="m-0 text-lg font-normal leading-7">{experience.projectName}</h3>
                <p className="mb-0 mt-3 text-sm leading-7 text-vice-cream/70">{experience.projectDescription}</p>
              </section>
              <section className="border-t border-vice-cream/15 py-5" aria-labelledby={`${experience.id}-contributions`}>
                <h3 id={`${experience.id}-contributions`} className="m-0 text-lg font-normal">What I worked on</h3>
                <ul className="mb-0 mt-4 list-disc space-y-3 pl-5 text-sm leading-7 text-vice-cream/75 marker:text-vice-blue">{experience.responsibilities.map(responsibility => <li key={responsibility} className="pl-1">{responsibility}</li>)}</ul>
              </section>
              <section className="border-t border-vice-cream/15 py-5" aria-labelledby={`${experience.id}-expertise`}>
                <h3 id={`${experience.id}-expertise`} className="m-0 text-lg font-normal">Engineering & design practice</h3>
                <ul className="mb-0 mt-4 grid list-none gap-x-5 gap-y-3 p-0 sm:grid-cols-2">{experience.keyAreas.map(area => {
                  const Icon = areaIcon(area)
                  return <li key={area} className="flex items-start gap-2.5 text-xs leading-6 text-vice-cream/80"><Icon size={16} strokeWidth={1.5} aria-hidden="true" className="mt-1 shrink-0 text-vice-blue" />{area}</li>
                })}</ul>
              </section>
              <blockquote className="mx-0 mb-4 mt-2 text-base leading-8 text-vice-blush">“{experience.quote}”</blockquote>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
