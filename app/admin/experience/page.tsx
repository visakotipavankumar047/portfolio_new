import { getExperience } from '@/lib/queries';
import { AddExperienceButton, EditExperienceButton, DeleteExperienceButton, Experience } from '@/components/admin/experience-form';
import { format } from 'date-fns';

export default async function AdminExperiencePage() {
  const experiences = await getExperience();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Experience</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Manage your work history.</p>
        </div>
        <AddExperienceButton />
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-500">Role & Company</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Dates</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Tech Stack</th>
                <th className="px-6 py-4 font-medium text-zinc-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {experiences.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">
                    No experience records found. Add your first role!
                  </td>
                </tr>
              ) : (
                experiences.map((exp: Experience) => (
                  <tr key={exp.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors">
                    <td className="px-6 py-4 font-medium">
                      <div className="font-bold">{exp.role}</div>
                      <div className="text-zinc-500">{exp.company}</div>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {exp.start_date ? format(new Date(exp.start_date), 'MMM yyyy') : ''} 
                      {' - '} 
                      {exp.is_current ? 'Present' : exp.end_date ? format(new Date(exp.end_date), 'MMM yyyy') : ''}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 flex-wrap max-w-[200px] overflow-hidden">
                        {exp.technologies?.slice(0, 2).map((tech: string) => (
                          <span key={tech} className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                        {(exp.technologies?.length || 0) > 2 && (
                          <span className="text-xs text-zinc-500">+{(exp.technologies?.length || 0) - 2}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <EditExperienceButton experience={exp} />
                        <DeleteExperienceButton id={exp.id} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
