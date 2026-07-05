'use client';

import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { ParticleGalaxy } from '@/components/3d/particle-galaxy';
import { ArrowDown } from 'lucide-react';
import Link from 'next/link';

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const subTextRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (!textRef.current || !subTextRef.current) return;
    
    // GSAP Intro Animations
    const tl = gsap.timeline();
    
    tl.fromTo(
      textRef.current.children,
      { y: 100, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.1, ease: 'power4.out', delay: 0.5 }
    )
    .fromTo(
      subTextRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      "-=0.5"
    );
  }, []);

  return (
    <section ref={containerRef} className="relative w-full h-screen flex items-center justify-center overflow-hidden bg-white dark:bg-black">
      
      {/* 3D Background */}
      <div className="absolute inset-0 z-0 opacity-40 dark:opacity-100">
        <ParticleGalaxy />
      </div>
      
      {/* Aurora / Mesh Gradient Overlay for light mode */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-zinc-100 via-white to-white dark:from-transparent dark:via-transparent dark:to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center mt-16">
        <div className="inline-flex items-center gap-2 px-3 py-1 mb-8 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/50 dark:bg-black/50 backdrop-blur-sm shadow-sm">
          <span className="flex w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          <span className="text-xs font-medium uppercase tracking-wider text-zinc-600 dark:text-zinc-400">Available for work</span>
        </div>
        
        <h1 ref={textRef} className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold tracking-tighter text-zinc-950 dark:text-white max-w-4xl overflow-hidden leading-[1.1] pb-2">
          <span className="inline-block">Crafting</span>{' '}
          <span className="inline-block text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600 dark:from-violet-400 dark:to-indigo-400">Digital</span>{' '}
          <span className="inline-block">Experiences</span>
        </h1>
        
        <p ref={subTextRef} className="mt-6 text-lg md:text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl">
          I build AI-powered applications, intelligent automation systems, and modern full-stack products using Generative AI, LLMs, and cloud technologies.
        </p>
        
        <motion.div 
          className="mt-10 flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          <Link href="/projects" className="h-14 px-8 rounded-full bg-zinc-950 text-white dark:bg-white dark:text-zinc-950 flex items-center justify-center font-medium hover:scale-105 transition-transform">
            View Projects
          </Link>
          <Link href="/contact" className="h-14 px-8 rounded-full bg-white text-zinc-950 dark:bg-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 flex items-center justify-center font-medium hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:scale-105 transition-all">
            Contact Me
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-zinc-400"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-xs uppercase tracking-widest">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown className="w-4 h-4" />
        </motion.div>
      </motion.div>

    </section>
  );
}
