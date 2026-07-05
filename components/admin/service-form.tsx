'use client';

import { useState } from 'react';
import { addService, editService, deleteService } from '@/app/admin/actions';
import { Trash2, Plus, Pencil } from 'lucide-react';
import { Service, Skill } from '@/types';

export function ServiceFormModal({ 
  open, 
  setOpen, 
  service,
  skills = []
}: { 
  open: boolean; 
  setOpen: (b: boolean) => void;
  service?: Service;
  skills?: Skill[];
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    let res;
    if (service?.id) {
      res = await editService(service.id, formData);
    } else {
      res = await addService(formData);
    }

    setLoading(false);
    if (res.success) {
      setOpen(false);
    } else {
      alert(res.error);
    }
  };

  if (!open) return null;

  const iconName = typeof service?.icon === 'string' ? service.icon : '';

  // Group skills by category
  const skillsByCategory = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-950 p-6 rounded-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{service ? 'Edit Service' : 'Add Service'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input name="title" required defaultValue={service?.title || ''} placeholder="e.g. Frontend Development" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required defaultValue={service?.description || ''} placeholder="Service description..." rows={3} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Icon Name</label>
            <input name="icon" defaultValue={iconName} placeholder="e.g. monitor, database, cloud" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            <p className="text-xs text-zinc-500 mt-1">Leave empty to use default icon. Valid values: monitor, database, palette, gauge, cloud, code, rocket, code2, layers</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Skill Category</label>
            <select name="skill_category" required defaultValue={service?.skill_category || 'Frontend'} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800">
              <option value="Frontend">Frontend</option>
              <option value="Backend">Backend</option>
              <option value="Database">Database</option>
              <option value="DevOps">DevOps</option>
              <option value="Cloud & DevOps">Cloud & DevOps</option>
              <option value="Machine Learning">Machine Learning</option>
              <option value="AI Tools">AI Tools</option>
              <option value="Design">Design</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Select Specific Skills</label>
            <div className="w-full border rounded-lg dark:bg-zinc-900 dark:border-zinc-800 max-h-48 overflow-y-auto p-3 space-y-4">
              {Object.entries(skillsByCategory).map(([category, catSkills]) => (
                <div key={category}>
                  <h4 className="text-xs font-bold text-zinc-500 uppercase tracking-wider mb-2">{category}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {catSkills.map(skill => (
                      <label key={skill.id} className="flex items-center gap-2 text-sm cursor-pointer hover:bg-zinc-50 dark:hover:bg-zinc-800 p-1 rounded transition-colors">
                        <input 
                          type="checkbox" 
                          name="skill_ids" 
                          value={skill.id} 
                          defaultChecked={service?.skill_ids?.includes(skill.id!)}
                          className="rounded border-zinc-300 dark:border-zinc-700 text-primary focus:ring-primary"
                        />
                        <span className="truncate">{skill.name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
              {skills.length === 0 && (
                <p className="text-sm text-zinc-500">No skills found. Add some in the Skills tab first.</p>
              )}
            </div>
            <p className="text-xs text-zinc-500 mt-1">These skills will be explicitly shown on the Service details page.</p>
          </div>
          
          <div className="flex justify-end gap-3 pt-4 border-t border-zinc-200 dark:border-zinc-800">
            <button 
              type="button" 
              onClick={() => setOpen(false)}
              className="px-4 py-2 text-sm border rounded-lg hover:bg-zinc-50 dark:hover:bg-zinc-900 dark:border-zinc-800"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="px-4 py-2 text-sm bg-primary text-primary-foreground rounded-lg disabled:opacity-50"
            >
              {loading ? 'Saving...' : (service ? 'Save Changes' : 'Save Service')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AddServiceButton({ skills = [] }: { skills?: Skill[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        <Plus className="w-4 h-4" /> Add Service
      </button>
      <ServiceFormModal open={open} setOpen={setOpen} skills={skills} />
    </>
  );
}

export function EditServiceButton({ service, skills = [] }: { service: Service, skills?: Skill[] }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
      >
        <Pencil className="w-4 h-4" />
      </button>
      <ServiceFormModal open={open} setOpen={setOpen} service={service} skills={skills} />
    </>
  );
}

export function DeleteServiceButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this service?')) return;
    setLoading(true);
    await deleteService(id);
    setLoading(false);
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={loading}
      className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-950 rounded-lg transition-colors disabled:opacity-50"
    >
      <Trash2 className="w-4 h-4" />
    </button>
  );
}
