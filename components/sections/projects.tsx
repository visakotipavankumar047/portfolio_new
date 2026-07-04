'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Github } from '@/components/ui/icons';
import Link from 'next/link';
import { Project } from '@/types';

interface ProjectsProps {
  projects: Project[];
}

function ProjectCard({ project, index }: { project: Project, index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  
  // Tilt Effect
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      className="relative w-full rounded-3xl overflow-hidden group perspective-[1000px] h-[500px]"
    >
      <div className="absolute inset-0 bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden transition-all duration-300 group-hover:border-primary/50 group-hover:shadow-[0_0_30px_rgba(var(--primary),0.2)]">
        
        {/* Project Image */}
        <div className="absolute inset-0 z-0">
          <div className="w-full h-full bg-zinc-800 transition-transform duration-700 group-hover:scale-105"
            style={{ backgroundImage: `url(${project.image_url || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'})`, backgroundSize: 'cover', backgroundPosition: 'center' }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        </div>

        {/* Content */}
        <div className="absolute inset-0 z-10 p-8 flex flex-col justify-end" style={{ transform: "translateZ(50px)" }}>
          <h3 className="text-3xl font-bold text-white mb-3">{project.title}</h3>
          <p className="text-zinc-300 text-sm mb-6 line-clamp-3 max-w-sm">{project.description}</p>
          
          <div className="flex flex-wrap gap-2 mb-8">
            {project.tech_stack?.map((tech: string, i: number) => (
              <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-white/10 text-white backdrop-blur-md">
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-auto">
            {project.live_url && (
              <Link href={project.live_url} target="_blank" className="flex items-center gap-2 h-10 px-5 rounded-full bg-primary text-white text-sm font-medium hover:scale-105 transition-transform">
                Visit Live <ExternalLink className="w-4 h-4" />
              </Link>
            )}
            {project.github_url && (
              <Link href={project.github_url} target="_blank" className="flex items-center gap-2 h-10 px-5 rounded-full bg-white/10 text-white hover:bg-white/20 text-sm font-medium backdrop-blur-md hover:scale-105 transition-all">
                GitHub <Github className="w-4 h-4" />
              </Link>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects({ projects }: ProjectsProps) {
  const defaultProjects = [
    {
      title: "AI Writing Assistant",
      description: "A comprehensive AI-powered writing assistant that helps you write better, faster, and smarter. Built with Next.js, OpenAI API, and Supabase.",
      tech_stack: ["Next.js", "OpenAI", "TailwindCSS"],
      live_url: "#",
      github_url: "#"
    },
    {
      title: "Fintech Dashboard",
      description: "Modern financial dashboard with real-time data visualization, transaction tracking, and predictive analytics.",
      tech_stack: ["React", "Recharts", "Node.js"],
      live_url: "#",
      github_url: "#"
    },
    {
      title: "E-Commerce Platform",
      description: "High-performance headless e-commerce platform with 3D product previews and AR capabilities.",
      tech_stack: ["Next.js", "Three.js", "Stripe"],
      live_url: "#",
      github_url: "#"
    }
  ];

  const data = projects?.length ? projects : defaultProjects;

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {data.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}
