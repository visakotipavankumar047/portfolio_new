'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { Profile } from '@/types';

interface HomeAboutProps {
  profile: Profile | null;
}

export function HomeAbout({ profile }: HomeAboutProps) {
  const bio = profile?.bio || "I am a passionate Full Stack Engineer specializing in building exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products at leading tech companies.";

  // Extract a shorter snippet from the bio
  const shortBio = bio.length > 150 ? bio.substring(0, 150) + '...' : bio;

  return (
    <section className="py-24 px-6 bg-zinc-50 dark:bg-zinc-950/50">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-sm font-bold tracking-widest uppercase text-primary mb-6"
        >
          Brief Intro
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-2xl md:text-3xl font-heading font-medium text-zinc-900 dark:text-zinc-100 mb-8 leading-relaxed"
        >
          {shortBio}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <Link href="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-black text-white dark:bg-white dark:text-black font-medium hover:scale-105 transition-transform group">
            Read more about me
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
