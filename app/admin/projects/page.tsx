import { getProjects } from '@/lib/queries';
import { AddProjectButton, EditProjectButton, DeleteProjectButton, Project } from '@/components/admin/project-form';
import Image from 'next/image';

export default async function AdminProjectsPage() {
  const projects = await getProjects();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Projects</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Manage your portfolio projects.</p>
        </div>
        <AddProjectButton />
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-500 w-16">Thumbnail</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Title</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Tech Stack</th>
                <th className="px-6 py-4 font-medium text-zinc-500">Links</th>
                <th className="px-6 py-4 font-medium text-zinc-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {projects.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-zinc-500">
                    No projects found. Add your first project!
                  </td>
                </tr>
              ) : (
                projects.map((project: Project) => (
                  <tr key={project.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors">
                    <td className="px-6 py-4">
                      {project.image_url ? (
                        <div className="w-12 h-12 rounded-md overflow-hidden relative bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img src={project.image_url} alt={project.title} className="w-full h-full object-cover" />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-md bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 flex items-center justify-center text-zinc-400 text-xs">
                          None
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium">{project.title}</td>
                    <td className="px-6 py-4">
                      <div className="flex gap-2 flex-wrap">
                        {project.tech_stack?.slice(0, 3).map((tech: string) => (
                          <span key={tech} className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs">
                            {tech}
                          </span>
                        ))}
                        {(project.tech_stack?.length || 0) > 3 && (
                          <span className="text-xs text-zinc-500">+{(project.tech_stack?.length || 0) - 3}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-zinc-500">
                      {project.live_url && <a href={project.live_url} target="_blank" className="hover:underline mr-3">Live</a>}
                      {project.github_url && <a href={project.github_url} target="_blank" className="hover:underline">GitHub</a>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <EditProjectButton project={project} />
                        <DeleteProjectButton id={project.id} />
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
