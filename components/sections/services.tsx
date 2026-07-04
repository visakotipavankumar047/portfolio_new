'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  MonitorSmartphone, 
  Database, 
  Palette, 
  Gauge, 
  Cloud,
  Code,
  Rocket,
  Code2,
  Layers
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { Service } from '@/types';

const iconMap: Record<string, LucideIcon> = {
  monitor: MonitorSmartphone,
  database: Database,
  palette: Palette,
  gauge: Gauge,
  cloud: Cloud,
  code: Code,
  rocket: Rocket,
  code2: Code2,
  layers: Layers,
};

function resolveIcon(icon: Service['icon']): React.ComponentType<{ className?: string }> {
  if (!icon) return Layers;
  if (typeof icon === 'string') return iconMap[icon.toLowerCase()] ?? Layers;
  return icon;
}

const defaultServices: Service[] = [
  {
    icon: MonitorSmartphone,
    title: 'Frontend Development',
    description: 'Building responsive, pixel-perfect user interfaces using modern frameworks like React, Next.js, and Vue.',
  },
  {
    icon: Database,
    title: 'Backend Engineering',
    description: 'Designing scalable architectures and building robust APIs using Node.js, Python, and cloud infrastructure.',
  },
  {
    icon: Palette,
    title: 'UI/UX Design',
    description: 'Creating intuitive and engaging user experiences with a focus on accessibility and modern aesthetics.',
  },
  {
    icon: Rocket,
    title: 'Performance Optimization',
    description: 'Auditing and improving web applications for maximum speed, SEO, and flawless user experience.',
  },
  {
    icon: Code2,
    title: 'Architecture Consultation',
    description: 'Providing expert guidance on technology stack selection and system design for complex web applications.',
  },
  {
    icon: Layers,
    title: 'Full Stack Integration',
    description: 'Seamlessly connecting frontend applications with backend services and third-party APIs.',
  },
];

interface ServicesProps {
  services?: Service[];
}

export function Services({ services = defaultServices }: ServicesProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const displayServices = services?.length ? services : defaultServices;

  return (
    <section id="services" className="py-32 px-6 bg-zinc-50 dark:bg-black relative overflow-hidden flex-1">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5 }}
            className="text-sm font-bold tracking-widest uppercase text-primary mb-4"
          >
            My Services
          </motion.h2>
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl md:text-5xl font-heading font-bold mb-6 text-zinc-900 dark:text-white"
          >
            What I can do for you.
          </motion.h3>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-zinc-600 dark:text-zinc-400"
          >
            I offer a wide range of services to help you build your next big idea, from intuitive designs to scalable backends.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayServices.map((service, index) => {
            const Icon = resolveIcon(service.icon);
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                className="group relative bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-8 rounded-3xl overflow-hidden hover:border-primary/50 transition-colors"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10 flex flex-col h-full">
                  <div className="w-14 h-14 rounded-2xl bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-8 group-hover:scale-110 group-hover:bg-primary/10 group-hover:text-primary transition-all duration-300">
                    <Icon className="w-6 h-6 text-zinc-900 dark:text-white group-hover:text-primary transition-colors" />
                  </div>
                  
                  <h4 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
                    {service.title}
                  </h4>
                  
                  <p className="text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
                    {service.description}
                  </p>
                  
                  <div className="mt-auto">
                    <span className="inline-flex items-center text-sm font-medium text-primary cursor-pointer hover:underline">
                      Learn more
                      <svg className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
