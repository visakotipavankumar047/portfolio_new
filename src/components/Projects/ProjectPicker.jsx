import { CircleCheck, FolderOpen } from 'lucide-react'
import { motion } from 'motion/react'
import { projectsPage } from '../../constants/projectsdetails'

export default function ProjectPicker({ projects, selected, preview, category, onCategory, onPreview, onChoose, reducedMotion }) {
  return (
    <div className="min-w-0">
      <div aria-label="Project categories" className="mb-7 flex flex-wrap gap-2">
        {projectsPage.categories.map(filter => <button key={filter.id} onClick={() => onCategory(filter.id)} aria-pressed={category === filter.id} className={`inline-flex min-h-11 cursor-pointer items-center rounded-full border px-3.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-vice-blue motion-reduce:transition-none ${category === filter.id ? 'border-vice-blush bg-vice-blush text-vice-dark' : 'border-vice-cream/20 bg-vice-dark/40 text-vice-cream/75 hover:border-vice-cream/60 hover:text-vice-cream'}`}>{filter.label}</button>)}
      </div>
      <p id="project-picker-help" className="mb-5 mt-0 text-xs leading-6 text-vice-cream/65">Hover or focus to preview. Select to explore the case study.</p>
      <ul aria-label="Select a project" className="m-0 list-none p-0">
        {projects.map(project => (
          <li key={project.id} onPointerEnter={event => { if (event.pointerType !== 'touch') onPreview(project.id) }} onPointerLeave={() => onPreview(null)}
            onFocusCapture={() => onPreview(project.id)} onBlurCapture={event => { if (!event.currentTarget.contains(event.relatedTarget)) onPreview(null) }} className="border-t border-vice-cream/20 last:border-b">
            <motion.button onClick={() => onChoose(project)} aria-pressed={selected.id === project.id} aria-describedby="project-picker-help"
              whileHover={reducedMotion ? undefined : { x: 5 }} transition={{ duration: 0.25 }}
              className={`group flex min-h-28 w-full cursor-pointer items-center justify-between gap-5 rounded px-1 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-vice-blue ${preview.id === project.id ? 'text-vice-cream' : 'text-vice-cream/60'}`}>
              <span className="min-w-0"><span className="block font-[family-name:var(--hero-display)] text-4xl leading-none sm:text-5xl">{project.title}</span><span className="mt-3 block text-xs leading-5 text-vice-cream/65">{project.subtitle}</span></span>
              {selected.id === project.id ? <CircleCheck size={23} strokeWidth={1.4} className="shrink-0 text-vice-blush" aria-hidden="true" /> : <FolderOpen size={23} strokeWidth={1.2} className="shrink-0" aria-hidden="true" />}
            </motion.button>
          </li>
        ))}
      </ul>
    </div>
  )
}
