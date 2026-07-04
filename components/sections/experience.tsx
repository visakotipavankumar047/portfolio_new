'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Experience as ExperienceType } from '@/types';

interface ExperienceProps {
  experience: ExperienceType[];
}

export function Experience({ experience }: ExperienceProps) {
  const formatDate = (dateStr: string | null) => {
    if (!dateStr) return '';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
  };
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const lineHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  const data = experience?.length ? experience : [
    {
      company: "Google",
      role: "Senior Frontend Engineer",
      start_date: "2023-01-01",
      end_date: null,
      is_current: true,
      description: "Led the core UI architecture for new consumer products. Mentored junior engineers and improved web performance by 40%.",
      technologies: ["React", "Next.js", "TypeScript", "Tailwind"]
    },
    {
      company: "Stripe",
      role: "Frontend Engineer",
      start_date: "2020-05-01",
      end_date: "2022-12-31",
      is_current: false,
      description: "Developed modern payment interfaces and dashboard components used by millions of users daily.",
      technologies: ["React", "GraphQL", "Framer Motion"]
    },
    {
      company: "Vercel",
      role: "UI Designer & Developer",
      start_date: "2018-03-01",
      end_date: "2020-04-30",
      is_current: false,
      description: "Designed and built highly interactive landing pages and documentation sites.",
      technologies: ["Next.js", "CSS Modules", "Figma"]
    }
  ];

  return (
    <section id="experience" className="py-32 px-6 bg-white dark:bg-black relative" ref={containerRef}>
      <div className="max-w-4xl mx-auto">
        
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6"
          >
            Experience
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: 0.1 }}
            className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto"
          >
            My professional journey crafting digital products for industry-leading companies.
          </motion.p>
        </div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[1px] bg-zinc-200 dark:bg-zinc-800 -translate-x-1/2 hidden md:block" />
          <motion.div 
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary -translate-x-1/2 origin-top hidden md:block"
            style={{ scaleY: lineHeight }}
          />

          <div className="flex flex-col gap-12 md:gap-24">
            {data.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={index} className="relative flex flex-col md:flex-row items-center justify-between w-full group">
                  
                  {/* Timeline Dot */}
                  <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 rounded-full border-2 border-primary bg-white dark:bg-black -translate-x-1/2 md:translate-y-6 z-10 hidden md:block shadow-[0_0_15px_rgba(var(--primary),0.5)]" />

                  {/* Content (Left or Right) */}
                  <motion.div 
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, type: "spring", bounce: 0.3 }}
                    className={`w-full md:w-[45%] p-8 rounded-3xl bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 hover:border-primary/50 transition-colors shadow-sm ${isEven ? 'md:mr-auto text-left md:text-right' : 'md:ml-auto text-left'}`}
                  >
                    <div className="text-sm font-medium text-primary mb-2">
                      {item.start_date ? formatDate(item.start_date) : ''} - {item.is_current ? 'Present' : (item.end_date ? formatDate(item.end_date) : '')}
                    </div>
                    <h3 className="text-2xl font-bold mb-1 text-zinc-900 dark:text-white">{item.role}</h3>
                    <h4 className="text-lg font-medium text-zinc-500 dark:text-zinc-400 mb-4">{item.company}</h4>
                    <p className="text-zinc-600 dark:text-zinc-400 mb-6 leading-relaxed">
                      {item.description}
                    </p>
                    <div className={`flex flex-wrap gap-2 ${isEven ? 'md:justify-end' : 'justify-start'}`}>
                      {item.technologies?.map((tech: string, i: number) => (
                        <span key={i} className="px-3 py-1 text-xs font-medium rounded-full bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
