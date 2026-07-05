import { getServices, getSkills } from '@/lib/queries';
import { AddServiceButton, EditServiceButton, DeleteServiceButton } from '@/components/admin/service-form';
import { Service } from '@/types';

export default async function AdminServicesPage() {
  const services = await getServices();
  const skills = await getSkills();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-heading font-bold mb-2">Services</h1>
          <p className="text-zinc-600 dark:text-zinc-400">Manage your offered services.</p>
        </div>
        <AddServiceButton skills={skills} />
      </div>

      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-zinc-50 dark:bg-zinc-950 border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-6 py-4 font-medium text-zinc-500 whitespace-nowrap">Title</th>
                <th className="px-6 py-4 font-medium text-zinc-500 w-1/2">Description</th>
                <th className="px-6 py-4 font-medium text-zinc-500 whitespace-nowrap">Skill Category</th>
                <th className="px-6 py-4 font-medium text-zinc-500 text-right whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-200 dark:divide-zinc-800">
              {services.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-zinc-500">
                    No services found. Add your first service!
                  </td>
                </tr>
              ) : (
                services.map((service: Service) => (
                  <tr key={service.id} className="hover:bg-zinc-50 dark:hover:bg-zinc-950/50 transition-colors">
                    <td className="px-6 py-4 font-medium whitespace-nowrap">{service.title}</td>
                    <td className="px-6 py-4 text-zinc-500"><div className="line-clamp-2">{service.description}</div></td>
                    <td className="px-6 py-4 text-zinc-500 whitespace-nowrap">{service.skill_category || '-'}</td>
                    <td className="px-6 py-4 text-right whitespace-nowrap">
                      <div className="flex justify-end gap-2">
                        <EditServiceButton service={service} skills={skills} />
                        <DeleteServiceButton id={service.id!} />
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
