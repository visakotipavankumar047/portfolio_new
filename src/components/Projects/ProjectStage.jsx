import { motion } from 'motion/react'
import { Globe2 } from 'lucide-react'
import { projectCatalog } from './projectCatalog'
import GamingAtmosphere from './GamingAtmosphere'

export default function ProjectStage({ project, reducedMotion, paused, onChoose }) {
  return (
    <div className="min-w-0 [perspective:1400px]">
      <motion.figure className="m-0" animate={{ rotateY: reducedMotion ? 0 : project.slug === 'ronin' ? -3 : 1 }} transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeOut' }}>
        <div className="relative aspect-4/3 overflow-hidden rounded-xl border border-vice-cream/15 bg-vice-dark sm:aspect-16/11">
          {projectCatalog.map(item => <div key={item.id} className="absolute inset-0 transition-opacity duration-700 motion-reduce:transition-none" style={{ opacity: item.id === project.id ? 1 : 0 }} aria-hidden={item.id !== project.id}><img src={`/images/projects/${item.image}`} alt={item.alt} className="h-full w-full object-cover" /></div>)}
          {project.slug === 'clipsquad' && <GamingAtmosphere paused={paused || !!reducedMotion} />}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-vice-dark/90 via-transparent to-transparent" aria-hidden="true" />
          <div className="absolute bottom-6 left-6 right-6"><p className="m-0 font-[family-name:var(--hero-display)] text-4xl leading-none text-vice-cream sm:text-5xl">{project.title}</p><p className="mb-0 mt-3 text-xs leading-5 text-vice-cream/80">{project.scene}</p></div>
        </div>
        <figcaption className="mt-4 flex flex-wrap justify-between gap-2 text-xs leading-5 text-vice-cream/65"><span>{project.theme}</span><span>{project.projectType}</span></figcaption>
      </motion.figure>
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <button onClick={() => onChoose(project)} className="inline-flex min-h-12 cursor-pointer items-center justify-center rounded-full bg-vice-blush px-6 py-3 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none">Explore {project.title}</button>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-vice-cream/25 bg-vice-dark/40 px-5 py-3 text-sm text-vice-cream transition-colors hover:bg-vice-cream hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none"><Globe2 size={16} strokeWidth={1.5} aria-hidden="true" /><span>Visit live site</span><span className="sr-only">: {project.title} (opens in a new tab)</span></a>
      </div>
    </div>
  )
}
