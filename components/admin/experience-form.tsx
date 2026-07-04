'use client';

import { useState } from 'react';
import { addExperience, editExperience, deleteExperience } from '@/app/admin/actions';
import { Trash2, Plus, Pencil } from 'lucide-react';

export interface Experience {
  id: string;
  company: string;
  role: string;
  start_date: string;
  end_date?: string | null;
  is_current: boolean;
  description: string;
  technologies?: string[];
}

export function ExperienceFormModal({ 
  open, 
  setOpen, 
  experience 
}: { 
  open: boolean; 
  setOpen: (b: boolean) => void;
  experience?: Experience;
}) {
  const [loading, setLoading] = useState(false);
  const [isCurrent, setIsCurrent] = useState(experience?.is_current || false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    let res;
    if (experience) {
      res = await editExperience(experience.id, formData);
    } else {
      res = await addExperience(formData);
    }

    setLoading(false);
    if (res.success) {
      setOpen(false);
    } else {
      alert(res.error);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-zinc-950 p-6 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{experience ? 'Edit Experience' : 'Add Experience'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Company</label>
              <input name="company" required defaultValue={experience?.company || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Role</label>
              <input name="role" required defaultValue={experience?.role || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Start Month</label>
              <input name="start_date" type="month" required defaultValue={experience?.start_date ? experience.start_date.substring(0, 7) : ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">End Month</label>
              <input 
                name="end_date" 
                type="month" 
                defaultValue={experience?.end_date ? experience.end_date.substring(0, 7) : ''}
                disabled={isCurrent}
                className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800 disabled:opacity-50" 
              />
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <input 
              type="checkbox" 
              name="is_current" 
              id="is_current"
              checked={isCurrent}
              onChange={(e) => setIsCurrent(e.target.checked)}
              className="rounded border-zinc-300"
            />
            <label htmlFor="is_current" className="text-sm font-medium">I currently work here</label>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required defaultValue={experience?.description || ''} rows={3} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Technologies (comma separated)</label>
            <input name="technologies" placeholder="React, Next.js, Node" defaultValue={experience?.technologies?.join(', ') || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          
          <div className="flex justify-end gap-3 pt-4">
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
              {loading ? 'Saving...' : (experience ? 'Save Changes' : 'Save Experience')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AddExperienceButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        <Plus className="w-4 h-4" /> Add Experience
      </button>
      <ExperienceFormModal open={open} setOpen={setOpen} />
    </>
  );
}

export function EditExperienceButton({ experience }: { experience: Experience }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
      >
        <Pencil className="w-4 h-4" />
      </button>
      <ExperienceFormModal open={open} setOpen={setOpen} experience={experience} />
    </>
  );
}

export function DeleteExperienceButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this experience record?')) return;
    setLoading(true);
    await deleteExperience(id);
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
