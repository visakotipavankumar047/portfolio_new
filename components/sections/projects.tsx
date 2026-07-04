'use client';

import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/components/ui/icons';
import Link from 'next/link';
import { Project } from '@/types';

interface ProjectsProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="w-full rounded-3xl overflow-hidden group border border-zinc-200 dark:border-zinc-800/50 bg-white dark:bg-[#0a0a0a] flex flex-col hover:border-primary/50 transition-colors"
    >
      {/* Image Side - Top */}
      <div className="relative h-[250px] overflow-hidden bg-zinc-100 dark:bg-zinc-900/50">
        <motion.div 
          className="w-full h-full"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <div className="w-full h-full bg-zinc-200 dark:bg-zinc-800"
            style={{ backgroundImage: `url(${project.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
        </motion.div>
      </div>

      {/* Content Side - Bottom */}
      <div className="p-6 flex flex-col flex-grow">
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-white mb-3">
          {project.title}
        </h2>
        
        <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-6 line-clamp-3">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-8 mt-auto">
          {project.tech_stack?.slice(0, 4).map((tech: string, i: number) => (
            <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
              {tech}
            </span>
          ))}
          {(project.tech_stack?.length || 0) > 4 && (
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-300">
              +{(project.tech_stack?.length || 0) - 4}
            </span>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 mt-auto">
          {project.live_url && (
            <Link href={project.live_url} target="_blank" className="flex items-center gap-2 h-10 px-4 rounded-full bg-[#0070f3] text-white text-sm font-semibold hover:bg-[#0070f3]/90 transition-colors">
              Visit Live <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
          {project.github_url && (
            <Link href={project.github_url} target="_blank" className="flex items-center gap-2 h-10 px-4 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-50 dark:hover:bg-zinc-900 text-sm font-medium transition-colors">
              GitHub <Github className="w-4 h-4" />
            </Link>
          )}
        </div>
      </div>
    </motion.div>
  );
}

export function Projects({ projects }: ProjectsProps) {
  const data = projects || [];

  return (
    <section id="projects" className="py-32 px-6 bg-white dark:bg-black">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-heading font-bold mb-6"
            >
              Featured Work
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-zinc-600 dark:text-zinc-400 max-w-xl"
            >
              A selection of my recent projects, demonstrating my expertise in building scalable, interactive, and beautifully designed web applications.
            </motion.p>
          </div>
          
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Link href="/projects" className="inline-flex items-center gap-2 text-primary font-medium hover:underline underline-offset-4">
              View all projects <ExternalLink className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
