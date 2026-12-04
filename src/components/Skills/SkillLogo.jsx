import { BrainCircuit, Code2, Database, PenTool, Smartphone } from 'lucide-react'
import { technologyAssets } from './skillsModel'

const districtIcons = { frontend: Code2, design: PenTool, backend: Database, ai: BrainCircuit, mobile: Smartphone }

export function DistrictIcon({ id, ...props }) {
  const Icon = districtIcons[id] ?? Code2
  return <Icon {...props} />
}

export default function SkillLogo({ technology, compact = false }) {
  const asset = technologyAssets[technology]
  return (
    <div className={`flex min-w-0 items-center gap-3 ${compact ? 'py-3' : 'py-5'}`}>
      {asset ? <img src={`/images/skills/${asset.file}`} alt="" width="48" height="48" loading="lazy" className={`${compact ? 'size-9' : 'size-11'} shrink-0 object-contain`} /> : <Code2 size={36} strokeWidth={1.3} aria-hidden="true" className="shrink-0 text-vice-blue" />}
      <span className="min-w-0"><span className="block text-sm leading-5 text-vice-cream">{technology}</span>{asset?.concept && <span className="mt-1 block text-xs text-vice-cream/55">Discipline</span>}</span>
    </div>
  )
}
