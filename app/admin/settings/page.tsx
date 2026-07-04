import React from 'react';
import { Settings, Shield, Key, Bell, Save } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

export default async function AdminSettings() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  
  // Provide a dummy user if not logged in since we bypassed auth
  const currentUser = user || { email: "admin@example.com" };

  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-heading font-bold mb-2">Settings</h1>
        <p className="text-zinc-600 dark:text-zinc-400">Manage your admin account settings and preferences.</p>
      </div>

      <div className="grid gap-8">
        {/* Profile Settings */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
            <Shield className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Account Security</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-medium mb-1">Email Address</p>
                <p className="text-sm text-zinc-500">{currentUser.email}</p>
              </div>
              <button className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                Change Email
              </button>
            </div>
            
            <div className="w-full h-px bg-zinc-200 dark:bg-zinc-800" />
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-medium mb-1">Password</p>
                <p className="text-sm text-zinc-500">Last changed recently</p>
              </div>
              <button className="px-4 py-2 border border-zinc-200 dark:border-zinc-700 rounded-lg text-sm font-medium hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors">
                Update Password
              </button>
            </div>
          </div>
        </div>

        {/* Preferences */}
        <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="p-6 border-b border-zinc-200 dark:border-zinc-800 flex items-center gap-3">
            <Bell className="w-5 h-5 text-primary" />
            <h2 className="text-xl font-bold">Notifications</h2>
          </div>
          <div className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium mb-1">Email Notifications</p>
                <p className="text-sm text-zinc-500">Receive an email when you get a new contact message.</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none rounded-full peer dark:bg-zinc-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-zinc-600 peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end">
          <button className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:scale-105 active:scale-95 transition-transform flex items-center gap-2">
            <Save className="w-4 h-4" />
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}
