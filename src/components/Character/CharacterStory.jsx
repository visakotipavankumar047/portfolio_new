import { aboutPage } from '../../constants/aboutme'

export default function CharacterStory() {
  return (
    <section aria-labelledby="character-story-title" className="border-t border-vice-cream/10 bg-vice-nav px-6 py-24 text-vice-cream sm:px-12 lg:px-16 lg:py-32">
      <div className="mx-auto grid max-w-7xl items-start gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div data-character-reveal className="min-w-0">
          <h2 id="character-story-title" className="m-0 max-w-[15ch] text-balance font-[family-name:var(--hero-display)] text-5xl leading-[0.95] sm:text-6xl">{aboutPage.highlight}</h2>
          <figure className="mb-0 ml-0 mr-0 mt-10 max-w-lg overflow-hidden rounded-lg bg-vice-dark">
            <img src="/images/aboutme/aboutme1.png" alt={`${aboutPage.name} on a neon-lit street at night`} width="1122" height="1402" loading="lazy" decoding="async" className="block aspect-4/5 h-auto w-full object-cover" />
          </figure>
        </div>
        <div className="min-w-0 space-y-7 lg:pt-2">
          {aboutPage.description.map((paragraph, index) => <p key={paragraph} data-character-reveal className={`m-0 max-w-xl ${index === 0 ? 'text-xl leading-9 text-vice-cream sm:text-2xl sm:leading-10' : 'text-base leading-8 text-vice-cream/75'}`}>{paragraph}</p>)}
        </div>
      </div>
    </section>
  )
}
