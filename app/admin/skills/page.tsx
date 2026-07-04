import { getSkills } from '@/lib/queries';
import { AddSkillButton, EditSkillButton, DeleteSkillButton, Skill } from '@/components/admin/skill-form';

export default async function AdminSkillsPage() {
  const skills = await getSkills();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Skills</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Manage your technical skills.</p>
        </div>
        <AddSkillButton />
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-500">Name</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Category</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Progress</th>
                <th className="px-6 py-4 font-medium text-zinc-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {skills.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">
                    No skills found. Add your first skill!
                  </td>
                </tr>
              ) : (
                skills.map((skill: Skill) => (
                  <tr key={skill.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors">
                    <td className="px-6 py-4 font-medium">{skill.name}</td>
                    <td className="px-6 py-4 text-zinc-500">{skill.category}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-24 h-2 bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-primary" 
                            style={{ width: `${skill.progress || 0}%` }}
                          />
                        </div>
                        <span className="text-xs text-zinc-500">{skill.progress}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <EditSkillButton skill={skill} />
                        <DeleteSkillButton id={skill.id} />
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
