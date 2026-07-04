'use client';

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Profile, Achievement } from '@/types';

interface AboutProps {
  profile: Profile | null | undefined;
  achievements: Achievement[];
}

export function About({ profile, achievements }: AboutProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const stats = achievements?.length ? achievements : [];

  const bio = profile?.bio || "I am a passionate Full Stack Engineer specializing in building exceptional digital experiences. Currently, I'm focused on building accessible, human-centered products at leading tech companies.";

  // Find the years of experience stat for the badge, or default to empty if not found
  const yearsExpStat = stats.find(s => s.title?.toLowerCase().includes('year'));
  const yearsExpValue = yearsExpStat ? yearsExpStat.value : '0+';

  return (
    <section id="about" className="py-32 px-6 bg-zinc-50 dark:bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto" ref={ref}>
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col md:flex-row gap-16 items-center"
        >
          {/* Left: Image / Avatar */}
          <div className="w-full md:w-5/12 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden relative group bg-zinc-200 dark:bg-zinc-800">
              {profile?.avatar_url ? (
                <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-zinc-400">
                  <span>Avatar Placeholder</span>
                </div>
              )}
              {/* Glass overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
            
            {/* Floating Badge */}
            {yearsExpStat && (
              <motion.div 
                className="absolute -bottom-6 -right-6 md:-right-12 bg-white dark:bg-zinc-900 p-6 rounded-2xl shadow-xl border border-zinc-200 dark:border-zinc-800 backdrop-blur-lg"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                transition={{ delay: 0.4, duration: 0.6 }}
              >
                <div className="text-4xl font-bold text-primary mb-1">{yearsExpValue}</div>
                <div className="text-sm text-zinc-500 dark:text-zinc-400 font-medium">Years of<br/>Excellence</div>
              </motion.div>
            )}
          </div>

          {/* Right: Content */}
          <div className="w-full md:w-7/12 flex flex-col justify-center">
            <h2 className="text-sm font-bold tracking-widest uppercase text-primary mb-4">About Me</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold mb-6 text-zinc-900 dark:text-white leading-tight">
              A blend of design and engineering.
            </h3>
            
            <div className="prose prose-lg dark:prose-invert text-zinc-600 dark:text-zinc-400 mb-10">
              <p>{bio}</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-6 md:gap-10">
              {stats.map((stat, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex flex-col gap-2"
                >
                  <span className="text-4xl md:text-5xl font-bold text-zinc-900 dark:text-white">{stat.value}</span>
                  <span className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">{stat.title}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
