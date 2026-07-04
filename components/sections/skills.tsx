'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { Skill } from '@/types';

const defaultSkills: Skill[] = [
  { category: 'Frontend', name: 'React', image: '/Logos/react.png' },
  { category: 'Frontend', name: 'Next.js', image: '/Logos/Nextjs.png' },
  { category: 'Frontend', name: 'TypeScript', image: '/Logos/Typescript.svg.png' },
  { category: 'Frontend', name: 'JavaScript', image: '/Logos/javascript.jpg' },
  { category: 'Frontend', name: 'Tailwind CSS', image: '/Logos/tailwindcss.png' },
  { category: 'Frontend', name: 'Framer Motion', image: '/Logos/Framer-Motion-1200x1159.webp' },
  { category: 'Frontend', name: 'shadcn/ui', image: '/Logos/shadcnui.png' },
  { category: 'Backend', name: 'Node.js', image: '/Logos/modejs.webp' },
  { category: 'Backend', name: 'Express', image: '/Logos/express.webp' },
  { category: 'Backend', name: 'Python', image: '/Logos/Python.jpg' },
  { category: 'Backend', name: 'FastAPI', image: '/Logos/fastapi.png' },
  { category: 'Database', name: 'PostgreSQL', image: '/Logos/Postgresql_elephant.svg.png' },
  { category: 'Database', name: 'MongoDB', image: '/Logos/mongodb.jpg' },
  { category: 'Database', name: 'MySQL', image: '/Logos/mysql.png' },
  { category: 'Database', name: 'Redis', image: '/Logos/thumbnail-0d651b12.png' },
  { category: 'Cloud & DevOps', name: 'AWS', image: '/Logos/aws.webp' },
  { category: 'Cloud & DevOps', name: 'Azure', image: '/Logos/azure.png' },
  { category: 'Cloud & DevOps', name: 'Docker', image: '/Logos/docker.png' },
  { category: 'Machine Learning', name: 'TensorFlow', image: '/Logos/tensorflow.png' },
  { category: 'Machine Learning', name: 'PyTorch', image: '/Logos/pytourch.png' },
  { category: 'Machine Learning', name: 'Scikit-Learn', image: '/Logos/scikitlearn-logo-300.png' },
  { category: 'Machine Learning', name: 'OpenCV', image: '/Logos/opencv.png' },
  { category: 'Design', name: 'Figma', image: '/Logos/figma.png' },
];

interface SkillsProps {
  skills?: Skill[];
}

export function Skills({ skills }: SkillsProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const logoMap: Record<string, string> = {
    'react': '/Logos/react.png',
    'next.js': '/Logos/Nextjs.png',
    'typescript': '/Logos/Typescript.svg.png',
    'javascript': '/Logos/javascript.jpg',
    'tailwind css': '/Logos/tailwindcss.png',
    'framer motion': '/Logos/Framer-Motion-1200x1159.webp',
    'shadcn/ui': '/Logos/shadcnui.png',
    'node.js': '/Logos/modejs.webp',
    'express': '/Logos/express.webp',
    'python': '/Logos/Python.jpg',
    'fastapi': '/Logos/fastapi.png',
    'postgresql': '/Logos/Postgresql_elephant.svg.png',
    'mongodb': '/Logos/mongodb.jpg',
    'mysql': '/Logos/mysql.png',
    'redis': '/Logos/thumbnail-0d651b12.png',
    'aws': '/Logos/aws.webp',
    'azure': '/Logos/azure.png',
    'docker': '/Logos/docker.png',
    'tensorflow': '/Logos/tensorflow.png',
    'pytorch': '/Logos/pytourch.png',
    'scikit-learn': '/Logos/scikitlearn-logo-300.png',
    'opencv': '/Logos/opencv.png',
    'figma': '/Logos/figma.png',
  };

  const combinedMap = new Map<string, Skill>();
  
  // Add defaults first to ensure all categories and base skills are present
  defaultSkills.forEach(skill => {
    combinedMap.set(skill.name.toLowerCase(), skill);
  });
  
  // Override/Add with DB skills
  if (skills && skills.length > 0) {
    skills.forEach(skill => {
      const key = skill.name.toLowerCase();
      const existing = combinedMap.get(key);
      combinedMap.set(key, {
        ...existing,
        ...skill,
        // Ensure image is resolved from DB, existing default, or logoMap
        image: skill.image || existing?.image || logoMap[key]
      });
    });
  }

  const data: Skill[] = Array.from(combinedMap.values());

  const groupedSkills = data.reduce((acc: Record<string, Skill[]>, skill: Skill) => {
    if (!acc[skill.category]) {
      acc[skill.category] = [];
    }
    acc[skill.category].push(skill);
    return acc;
  }, {});

  const categories = Object.keys(groupedSkills);

  return (
    <section id="skills" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-950" ref={ref}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Technical Arsenal
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
          >
            A comprehensive list of tools and technologies I use to build scalable, high-performance applications.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {categories.map((category, catIndex) => (
            <motion.div 
              key={category}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ delay: 0.2 + catIndex * 0.1, duration: 0.5 }}
              className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-sm relative overflow-hidden group flex flex-col"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <h3 className="text-2xl font-bold mb-8 relative z-10 border-b border-zinc-200 dark:border-zinc-800 pb-4">{category}</h3>
              
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 relative z-10">
                {groupedSkills[category].map((skill: Skill, idx: number) => (
                  <motion.div 
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    transition={{ delay: 0.3 + idx * 0.05, duration: 0.4 }}
                    className="flex flex-col items-center justify-center gap-3 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-transparent hover:border-primary/20 transition-all cursor-default group/skill"
                  >
                    <div className="w-12 h-12 relative flex items-center justify-center group-hover/skill:scale-110 transition-transform duration-300">
                      {skill.image ? (
                        <Image 
                          src={skill.image} 
                          alt={skill.name} 
                          fill
                          sizes="48px"
                          className="object-contain filter dark:brightness-110" 
                        />
                      ) : (
                        <div className="w-full h-full bg-zinc-200 dark:bg-zinc-700 rounded-full flex items-center justify-center text-xs font-bold">
                          {skill.name.substring(0, 2).toUpperCase()}
                        </div>
                      )}
                    </div>
                    <span className="text-xs font-medium text-center text-zinc-700 dark:text-zinc-300 group-hover/skill:text-primary transition-colors">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
