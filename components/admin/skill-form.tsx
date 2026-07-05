'use client';

import { useState } from 'react';
import { addSkill, editSkill, deleteSkill } from '@/app/admin/actions';
import { Trash2, Plus, Pencil } from 'lucide-react';

export interface Skill {
  id: string;
  name: string;
  category: string;
  progress: number;
  icon?: string | null;
}

export function SkillFormModal({ 
  open, 
  setOpen, 
  skill 
}: { 
  open: boolean; 
  setOpen: (b: boolean) => void;
  skill?: Skill;
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    let res;
    if (skill) {
      res = await editSkill(skill.id, formData);
    } else {
      res = await addSkill(formData);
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
      <div className="bg-white dark:bg-zinc-950 p-6 rounded-2xl w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">{skill ? 'Edit Skill' : 'Add Skill'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input name="name" required defaultValue={skill?.name || ''} placeholder="e.g. React" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Category</label>
            <select name="category" required defaultValue={skill?.category || 'Frontend'} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800">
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
            <label className="block text-sm font-medium mb-1">Logo URL (Optional)</label>
            <input name="image_url" defaultValue={skill?.icon || ''} placeholder="https://..." className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Upload Logo (Optional)</label>
            <input name="image_file" type="file" accept="image/*" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Progress (%)</label>
            <input name="progress" type="number" min="0" max="100" required defaultValue={skill?.progress || ''} placeholder="e.g. 90" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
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
              {loading ? 'Saving...' : (skill ? 'Save Changes' : 'Save Skill')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AddSkillButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        <Plus className="w-4 h-4" /> Add Skill
      </button>
      <SkillFormModal open={open} setOpen={setOpen} />
    </>
  );
}

export function EditSkillButton({ skill }: { skill: Skill }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
      >
        <Pencil className="w-4 h-4" />
      </button>
      <SkillFormModal open={open} setOpen={setOpen} skill={skill} />
    </>
  );
}

export function DeleteSkillButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this skill?')) return;
    setLoading(true);
    await deleteSkill(id);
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
