import { Compass, Telescope } from 'lucide-react'
import { aboutPage } from '../../constants/aboutme'

export default function CharacterPrinciples() {
  return (
    <section aria-labelledby="character-philosophy-title" className="border-t border-vice-cream/10 bg-vice-dark px-6 py-24 text-vice-cream sm:px-12 lg:px-16 lg:py-32">
      <div className="mx-auto max-w-7xl">
        <div data-character-reveal className="grid gap-7 border-b border-vice-cream/15 pb-12 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-20 lg:pb-16">
          <h2 id="character-philosophy-title" className="m-0 font-[family-name:var(--hero-display)] text-5xl leading-none sm:text-6xl">{aboutPage.philosophy.title}</h2>
          <p className="m-0 max-w-3xl text-2xl leading-relaxed text-vice-blush sm:text-3xl">{aboutPage.philosophy.description}</p>
        </div>
        <div className="grid gap-12 pt-12 lg:grid-cols-2 lg:gap-20 lg:pt-16">
          {[{ ...aboutPage.mission, icon: Compass }, { ...aboutPage.vision, icon: Telescope }].map(principle => {
            const Icon = principle.icon
            return <div key={principle.title} data-character-reveal><Icon size={38} strokeWidth={1.2} className="mb-6 text-vice-blue" aria-hidden="true" /><h3 className="m-0 text-xl font-normal">{principle.title}</h3><p className="mb-0 mt-5 max-w-lg text-lg leading-9 text-vice-cream/75">{principle.description}</p></div>
          })}
        </div>
      </div>
    </section>
  )
}
