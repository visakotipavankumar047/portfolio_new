'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Github, XIcon, Linkedin } from '@/components/ui/icons';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden" ref={ref}>
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />

      <div className="max-w-7xl mx-auto relative z-10 flex flex-col md:flex-row gap-16 items-center">
        
        {/* Left: Content */}
        <div className="w-full md:w-1/2">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-heading font-bold mb-6 tracking-tighter"
          >
            Let&apos;s start a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">project together</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-md"
          >
            I&apos;m currently available for freelance projects and full-time opportunities. Reach out and let&apos;s create something amazing.
          </motion.p>
        </div>

        {/* Right: Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] border border-white/20 dark:border-zinc-800/50 shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center gap-8 min-h-[300px]">
            
            <div className="flex flex-col items-center gap-4">
              <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Email Me At</span>
              <a href="mailto:pavankumarvisakoti047@gmail.com" className="text-2xl md:text-3xl font-medium hover:text-primary transition-colors flex items-center gap-2 group">
                pavankumarvisakoti047@gmail.com
                <ArrowUpRight className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </a>
            </div>

            <div className="w-16 h-px bg-zinc-300 dark:bg-zinc-700 my-4" />

            <div className="flex flex-col items-center gap-4">
              <span className="text-sm font-semibold uppercase tracking-widest text-zinc-500">Connect With Me</span>
              <div className="flex gap-4">
                <Link href="https://github.com/visakotipavankumar047" target="_blank" className="w-14 h-14 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors shadow-sm hover:shadow-md">
                  <Github className="w-6 h-6" />
                </Link>
                <Link href="https://x.com/visakoti15540" target="_blank" className="w-14 h-14 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors shadow-sm hover:shadow-md">
                  <XIcon className="w-6 h-6" />
                </Link>
                <Link href="https://www.linkedin.com/in/visakoti-satya-sri-ram-pavan-kumar-365bb3262" target="_blank" className="w-14 h-14 rounded-full border border-zinc-300 dark:border-zinc-700 flex items-center justify-center hover:bg-black hover:text-white dark:hover:bg-white dark:hover:text-black transition-colors shadow-sm hover:shadow-md">
                  <Linkedin className="w-6 h-6" />
                </Link>
              </div>
            </div>

          </div>
        </motion.div>
      </div>
    </section>
  );
}
