'use client';

import { useState } from 'react';
import { addProject, editProject, deleteProject } from '@/app/admin/actions';
import { Trash2, Plus, Pencil } from 'lucide-react';

export interface Project {
  id: string;
  title: string;
  description: string;
  image_url?: string | null;
  live_url?: string;
  github_url?: string;
  tech_stack?: string[];
}

export function ProjectFormModal({ 
  open, 
  setOpen, 
  project 
}: { 
  open: boolean; 
  setOpen: (b: boolean) => void;
  project?: Project;
}) {
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    let res;
    if (project) {
      res = await editProject(project.id, formData);
    } else {
      res = await addProject(formData);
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
        <h2 className="text-xl font-bold mb-4">{project ? 'Edit Project' : 'Add New Project'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4" encType="multipart/form-data">
          <div>
            <label className="block text-sm font-medium mb-1">Title</label>
            <input name="title" required defaultValue={project?.title || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea name="description" required defaultValue={project?.description || ''} rows={3} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Thumbnail Image</label>
              <input name="image_file" type="file" accept="image/*" className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Or Image URL</label>
              <input name="image_url" type="url" placeholder="https://" defaultValue={project?.image_url || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Live URL (optional)</label>
              <input name="live_url" type="url" defaultValue={project?.live_url || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">GitHub URL (optional)</label>
              <input name="github_url" type="url" defaultValue={project?.github_url || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Tech Stack (comma separated)</label>
            <input name="tech_stack" placeholder="React, Next.js, Tailwind" defaultValue={project?.tech_stack?.join(', ') || ''} className="w-full px-3 py-2 border rounded-lg dark:bg-zinc-900 dark:border-zinc-800" />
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
              {loading ? 'Saving...' : (project ? 'Save Changes' : 'Save Project')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export function AddProjectButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium hover:opacity-90 transition-opacity"
      >
        <Plus className="w-4 h-4" /> Add Project
      </button>
      <ProjectFormModal open={open} setOpen={setOpen} />
    </>
  );
}

export function EditProjectButton({ project }: { project: Project }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button 
        onClick={() => setOpen(true)}
        className="p-2 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
      >
        <Pencil className="w-4 h-4" />
      </button>
      <ProjectFormModal open={open} setOpen={setOpen} project={project} />
    </>
  );
}

export function DeleteProjectButton({ id }: { id: string }) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm('Are you sure you want to delete this project?')) return;
    setLoading(true);
    await deleteProject(id);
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
