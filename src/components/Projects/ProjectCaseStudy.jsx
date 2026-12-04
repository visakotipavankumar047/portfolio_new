import { BriefcaseBusiness, Globe2, Layers3 } from 'lucide-react'

const stackLabels = { frontend: 'Frontend', styling: 'Styling', animation: 'Animation', design: 'Design', deployment: 'Deployment', threeD: '3D & WebGL', engineering: 'Engineering', communication: 'Communication', socialNetworking: 'Social experiences' }

export default function ProjectCaseStudy({ project, sectionRef }) {
  return (
    <section ref={sectionRef} id="project-case-study" aria-labelledby="case-study-title" className="relative border-t border-vice-cream/20 bg-vice-dark/95 px-6 py-20 sm:px-12 lg:px-16 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <header data-archive-reveal className="grid gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <div><h2 tabIndex={-1} id="case-study-title" className="m-0 break-words font-[family-name:var(--hero-display)] text-6xl leading-none focus:outline-none sm:text-7xl">{project.title}<span className="text-vice-pink">.</span></h2><p className="mb-0 mt-5 max-w-sm text-xl leading-snug text-vice-blush">{project.missionTitle}</p></div>
          <p className="m-0 max-w-2xl text-lg leading-9 text-vice-cream/80">{project.overview}</p>
        </header>
        <dl data-archive-reveal className="mb-0 mt-12 grid gap-7 border-y border-vice-cream/15 py-7 sm:grid-cols-3"><div><dt className="flex items-center gap-2 text-xs text-vice-cream/55"><BriefcaseBusiness size={14} aria-hidden="true" />My role</dt><dd className="m-0 mt-3 text-sm leading-7">{project.role}</dd></div><div><dt className="text-xs text-vice-cream/55">The work</dt><dd className="m-0 mt-3 text-sm leading-7">{project.projectType}</dd></div><div><dt className="text-xs text-vice-cream/55">Industry</dt><dd className="m-0 mt-3 text-sm leading-7">{project.industry}</dd></div></dl>

        <div className="mt-14 space-y-12">
          {[['The objective', project.objective], ['The challenge', project.challenge], ['The approach', project.solution]].map(([title, description]) => <div key={title} data-archive-reveal className="grid gap-5 lg:grid-cols-[minmax(0,0.65fr)_minmax(0,1.35fr)] lg:gap-20"><h3 className="m-0 text-2xl font-normal">{title}</h3><p className="m-0 max-w-3xl text-base leading-8 text-vice-cream/75">{description}</p></div>)}
        </div>

        <section aria-labelledby="case-study-features" className="mt-16 border-t border-vice-cream/15 pt-12"><h3 id="case-study-features" data-archive-reveal className="m-0 font-[family-name:var(--hero-display)] text-4xl leading-none sm:text-5xl">Inside the experience.</h3><ul className="mb-0 mt-8 grid list-none gap-x-12 gap-y-7 p-0 sm:grid-cols-2 lg:grid-cols-3">{project.features.map(feature => <li key={feature.id} data-archive-reveal className="border-t border-vice-cream/15 pt-5"><h4 className="m-0 text-base font-normal text-vice-blush">{feature.title}</h4><p className="mb-0 mt-3 text-sm leading-7 text-vice-cream/70">{feature.description}</p></li>)}</ul></section>

        {project.platformModules?.length > 0 && <section aria-labelledby="case-study-modules" className="mt-16 border-t border-vice-cream/15 pt-12"><h3 id="case-study-modules" data-archive-reveal className="m-0 font-[family-name:var(--hero-display)] text-4xl leading-none sm:text-5xl">One place for your squad.</h3><p data-archive-reveal className="mb-0 mt-5 max-w-3xl text-base leading-8 text-vice-cream/75">{project.problem}</p><div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{project.platformModules.map(module => <div key={module.id} data-archive-reveal className="border-t border-vice-blue/30 pt-5"><h4 className="m-0 text-base font-normal text-vice-blue">{module.title}</h4><ul className="mb-0 mt-4 list-none space-y-2 p-0 text-sm leading-7 text-vice-cream/70">{module.features.map(feature => <li key={feature}>{feature}</li>)}</ul></div>)}</div></section>}

        <section aria-labelledby="case-study-stack" className="mt-16 border-t border-vice-cream/15 pt-12"><h3 id="case-study-stack" data-archive-reveal className="m-0 flex items-center gap-4 font-[family-name:var(--hero-display)] text-4xl leading-none sm:text-5xl"><Layers3 size={28} strokeWidth={1.3} aria-hidden="true" className="text-vice-blue" />The toolkit.</h3><dl className="mb-0 mt-8 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">{Object.entries(project.technicalStack).map(([group, technologies]) => <div key={group} data-archive-reveal><dt className="text-sm text-vice-blush">{stackLabels[group] ?? group}</dt><dd className="m-0 mt-3"><ul className="m-0 flex list-none flex-wrap gap-x-4 gap-y-2 p-0 text-sm leading-7 text-vice-cream/75">{technologies.map(technology => <li key={technology}>{technology}</li>)}</ul></dd></div>)}</dl></section>

        <div data-archive-reveal className="mt-16 grid gap-8 border-t border-vice-cream/15 pt-12 lg:grid-cols-2 lg:gap-20"><div><h3 className="m-0 text-2xl font-normal">The outcome</h3><p className="mb-0 mt-5 text-base leading-8 text-vice-cream/75">{project.outcome}</p></div><div><p className="m-0 text-xl leading-9 text-vice-blush">{project.designPhilosophy}</p><a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-12 items-center gap-3 rounded-full bg-vice-blush px-6 py-3 text-sm text-vice-dark transition-colors hover:bg-vice-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue"><Globe2 size={18} strokeWidth={1.5} aria-hidden="true" />Visit {project.title}<span className="sr-only"> (opens in a new tab)</span></a></div></div>
      </div>
    </section>
  )
}
