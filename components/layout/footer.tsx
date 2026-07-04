import React from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Github, XIcon, Linkedin } from '@/components/ui/icons';

export function Footer() {
  return (
    <footer className="bg-zinc-100 dark:bg-zinc-900 py-16 px-6 mt-32 relative overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 relative z-10">

        <div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold tracking-tight mb-4">
            Let&apos;s build something <br className="hidden md:block" /> amazing together.
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-sm">
            Based in the digital world. Available for freelance opportunities and full-time roles.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <a href="mailto:pavankumarvisakoti047@gmail.com" className="text-xl md:text-2xl font-medium hover:underline underline-offset-4 flex items-center gap-2 group">
            pavankumarvisakoti047@gmail.com
            <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>

          <div className="flex gap-4 mt-4">
            <Link href="https://github.com/visakotipavankumar047" target="_blank" className="w-12 h-12 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
              <Github className="w-5 h-5" />
            </Link>
            <Link href="https://x.com/visakoti15540" target="_blank" className="w-12 h-12 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
              <XIcon className="w-5 h-5" />
            </Link>
            <Link href="https://www.linkedin.com/in/visakoti-satya-sri-ram-pavan-kumar-365bb3262" target="_blank" className="w-12 h-12 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors">
              <Linkedin className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-zinc-200 dark:border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-zinc-500 dark:text-zinc-400">
        <p>© {new Date().getFullYear()} Pavan Portfolio. All rights reserved.</p>
        <p>Built with Next.js, Tailwind & Supabase.</p>
      </div>

      {/* Decorative large text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15vw] font-bold text-zinc-200/50 dark:text-zinc-800/50 pointer-events-none select-none -z-0 font-heading tracking-tighter whitespace-nowrap">
        Pavan Portfolio
      </div>
    </footer>
  );
}
