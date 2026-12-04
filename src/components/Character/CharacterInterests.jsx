import { Boxes, BrainCircuit, Code2, Gamepad2, Lightbulb, Network, PenTool, Smartphone } from 'lucide-react'
import { aboutPage } from '../../constants/aboutme'

const icons = [Code2, Boxes, BrainCircuit, Network, PenTool, Smartphone, Gamepad2, Lightbulb]

export default function CharacterInterests() {
  return (
    <section aria-labelledby="character-interests-title" className="border-t border-vice-cream/10 bg-vice-nav px-6 py-24 text-vice-cream sm:px-12 lg:px-16 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <h2 id="character-interests-title" data-character-reveal className="m-0 max-w-[12ch] text-balance font-[family-name:var(--hero-display)] text-6xl leading-[0.92] sm:text-7xl">What keeps me curious<span className="text-vice-pink">.</span></h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-10 p-0 sm:grid-cols-2">
          {aboutPage.interests.map((interest, index) => {
            const Icon = icons[index % icons.length]
            return <li key={interest} data-character-reveal className="flex min-h-20 items-center gap-4 border-b border-vice-cream/15 py-5 text-base"><Icon size={22} strokeWidth={1.3} aria-hidden="true" className="shrink-0 text-vice-blush" /><span>{interest}</span></li>
          })}
        </ul>
      </div>
    </section>
  )
}
