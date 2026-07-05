import { getServiceById, getSkills } from '@/lib/queries';
import { notFound } from 'next/navigation';
import { Skills } from '@/components/sections/skills';
import { 
  MonitorSmartphone, 
  Database, 
  Palette, 
  Gauge, 
  Cloud,
  Code,
  Rocket,
  Code2,
  Layers,
  LucideIcon
} from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  monitor: MonitorSmartphone,
  database: Database,
  palette: Palette,
  gauge: Gauge,
  cloud: Cloud,
  code: Code,
  rocket: Rocket,
  code2: Code2,
  layers: Layers,
};

export default async function ServiceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const service = await getServiceById(id);
  
  if (!service) {
    notFound();
  }

  const allSkills = await getSkills();
  
  // Filter skills by the specific IDs mapped to this service, falling back to all skills
  const filteredSkills = service.skill_ids && service.skill_ids.length > 0
    ? allSkills.filter(skill => service.skill_ids!.includes(skill.id!))
    : allSkills;

  const Icon = (typeof service.icon === 'string' ? iconMap[service.icon.toLowerCase()] : null) || Layers;

  return (
    <div className="py-32 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="mb-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-3xl bg-zinc-100 dark:bg-zinc-900 flex items-center justify-center mb-8">
          <Icon className="w-10 h-10 text-primary" />
        </div>
        <h1 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-zinc-900 dark:text-white">
          {service.title}
        </h1>
        <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-3xl mx-auto leading-relaxed">
          {service.description}
        </p>
      </div>

      {filteredSkills.length > 0 ? (
        <div className="mt-20">
          <h2 className="text-3xl font-heading font-bold mb-10 text-center">
            Related Skills
          </h2>
          {/* We reuse the Skills component but pass only the explicitly filtered skills */}
          <Skills skills={filteredSkills} />
        </div>
      ) : (
        <div className="mt-20 text-center text-zinc-500">
          <p>No specific skills listed for this category yet.</p>
        </div>
      )}
    </div>
  );
}
