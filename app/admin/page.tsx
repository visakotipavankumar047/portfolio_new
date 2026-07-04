import React from 'react';
import { getProjects, getExperience, getSkills } from '@/lib/queries';
import { Activity, Code2, FolderGit2, Briefcase } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboard() {
  const [projects, experience, skills] = await Promise.all([
    getProjects(),
    getExperience(),
    getSkills()
  ]);

  const stats = [
    { title: 'Total Projects', value: projects.length || 0, icon: FolderGit2, change: 'From Database' },
    { title: 'Experience Roles', value: experience.length || 0, icon: Briefcase, change: 'From Database' },
    { title: 'Skills Configured', value: skills.length || 0, icon: Code2, change: 'From Database' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Dashboard Overview</h1>
        <p className="text-zinc-600 dark:text-zinc-400">Welcome back. Here is what&apos;s happening with your portfolio today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-zinc-500">{stat.title}</h3>
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <stat.icon className="w-5 h-5" />
              </div>
            </div>
            <div className="text-3xl font-bold mb-1">{stat.value}</div>
            <div className="text-xs text-zinc-500">{stat.change}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Quick Actions */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-6 rounded-2xl shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-lg">Quick Actions</h3>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Link href="/admin/projects" className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-primary/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors flex flex-col items-center gap-2 text-sm font-medium">
              <FolderGit2 className="w-6 h-6 text-primary" />
              Manage Projects
            </Link>
            <Link href="/admin/experience" className="p-4 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:border-primary/50 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors flex flex-col items-center gap-2 text-sm font-medium">
              <Briefcase className="w-6 h-6 text-primary" />
              Manage Experience
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
