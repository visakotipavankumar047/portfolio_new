import { MapPin } from 'lucide-react'
import { skillDistricts } from './skillsModel'
import SkillLogo from './SkillLogo'

export default function SkillsDirectory({ onLocate }) {
  return (
    <section aria-labelledby="skills-directory-title" className="border-t border-vice-cream/15 bg-vice-dark px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header data-skills-reveal className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><h2 id="skills-directory-title" className="m-0 font-[family-name:var(--hero-display)] text-5xl leading-none sm:text-6xl">The complete toolkit<span className="text-vice-pink">.</span></h2><p className="m-0 max-w-xs text-sm leading-7 text-vice-cream/65">Every stack, in one place. Each district connects back to the map.</p></header>
        <div className="space-y-12">
          {skillDistricts.map(district => (
            <section key={district.id} data-skills-reveal aria-labelledby={`directory-${district.id}`} className="border-t border-vice-cream/15 pt-7">
              <div className="flex flex-wrap items-center justify-between gap-4"><h3 id={`directory-${district.id}`} className="m-0 text-xl font-normal">{district.title}</h3><button onClick={() => onLocate(district.id)} className="inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-vice-cream/20 px-4 text-xs text-vice-cream/80 transition-colors hover:bg-vice-blush hover:text-vice-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none"><MapPin size={14} strokeWidth={1.5} aria-hidden="true" /><span>Locate on map</span></button></div>
              <ul className="mb-0 mt-5 grid list-none grid-cols-2 gap-x-5 p-0 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">{district.technologies.map(technology => <li key={technology}><SkillLogo technology={technology} /></li>)}</ul>
            </section>
          ))}
        </div>
      </div>
    </section>
  )
}
