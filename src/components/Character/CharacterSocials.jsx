import { socials } from '../../constants/socials'
import CharacterBackdrop from './CharacterBackdrop'

export default function CharacterSocials({ paused }) {
  return (
    <section aria-labelledby="character-socials-title" className="relative isolate overflow-hidden bg-vice-dark px-6 py-24 text-vice-cream sm:px-12 lg:px-16 lg:py-32">
      <CharacterBackdrop paused={paused} night />
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div data-character-reveal><h2 id="character-socials-title" className="m-0 max-w-[12ch] text-balance font-[family-name:var(--hero-display)] text-6xl leading-[0.92] sm:text-7xl">Find me beyond the code<span className="text-vice-pink">.</span></h2><p className="mb-0 mt-6 max-w-xs text-base leading-8 text-vice-cream/75">A conversation is a good place to start.</p></div>
        <ul className="m-0 min-w-0 list-none p-0">
          {socials.map(social => {
            const Icon = social.icon
            return <li key={social.id} data-character-reveal className="border-b border-vice-cream/20 first:border-t"><a href={social.url} target={social.external ? '_blank' : undefined} rel={social.external ? 'noopener noreferrer' : undefined} aria-label={`${social.ariaLabel}${social.external ? ' (opens in a new tab)' : ''}`} className="group flex min-h-28 items-center gap-5 rounded py-6 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-vice-blue motion-reduce:transition-none"><Icon size={30} strokeWidth={1.3} aria-hidden="true" className="shrink-0 text-vice-blush" /><span className="min-w-0"><span className="block text-2xl leading-tight group-hover:text-vice-blush sm:text-3xl">{social.name}</span><span className="mt-2 block break-words text-sm leading-6 text-vice-cream/75 [overflow-wrap:anywhere]">{social.username}</span></span></a></li>
          })}
        </ul>
      </div>
    </section>
  )
}
