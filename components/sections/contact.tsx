'use client';

import React, { useRef, useState, useTransition } from 'react';
import { motion, useInView } from 'framer-motion';
import { submitContact } from '@/app/actions/contact';
import { Send, CheckCircle, AlertCircle } from 'lucide-react';

export function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  
  const [isPending, startTransition] = useTransition();
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(formData: FormData) {
    setStatus('idle');
    startTransition(async () => {
      const res = await submitContact(formData);
      if (res?.error) {
        setStatus('error');
        setErrorMessage(res.error);
      } else {
        setStatus('success');
      }
    });
  }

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
            Let's start a <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-indigo-500">project together</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-lg text-zinc-600 dark:text-zinc-400 mb-10 max-w-md"
          >
            I'm currently available for freelance projects and full-time opportunities. Let's create something amazing.
          </motion.p>
        </div>

        {/* Right: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 50 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="w-full md:w-1/2"
        >
          <div className="bg-white/60 dark:bg-zinc-900/60 backdrop-blur-xl p-8 md:p-12 rounded-[2rem] border border-white/20 dark:border-zinc-800/50 shadow-2xl relative overflow-hidden">
            
            {status === 'success' ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center text-center py-16 h-full"
              >
                <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-bold mb-2">Message Sent!</h3>
                <p className="text-zinc-600 dark:text-zinc-400">I'll get back to you as soon as possible.</p>
                <button onClick={() => setStatus('idle')} className="mt-8 text-primary font-medium hover:underline">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form action={handleSubmit} className="flex flex-col gap-6">
                
                {status === 'error' && (
                  <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 flex items-center gap-3 text-sm">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{errorMessage}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Name</label>
                    <input type="text" id="name" name="name" required placeholder="John Doe" className="h-14 px-5 rounded-2xl bg-zinc-100 dark:bg-black/50 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-zinc-900 outline-none transition-all placeholder:text-zinc-400" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Email</label>
                    <input type="email" id="email" name="email" required placeholder="john@example.com" className="h-14 px-5 rounded-2xl bg-zinc-100 dark:bg-black/50 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-zinc-900 outline-none transition-all placeholder:text-zinc-400" />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="subject" className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Subject</label>
                  <input type="text" id="subject" name="subject" placeholder="Project Inquiry" className="h-14 px-5 rounded-2xl bg-zinc-100 dark:bg-black/50 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-zinc-900 outline-none transition-all placeholder:text-zinc-400" />
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-sm font-medium text-zinc-700 dark:text-zinc-300 ml-1">Message</label>
                  <textarea id="message" name="message" required placeholder="Tell me about your project..." rows={5} className="p-5 rounded-2xl bg-zinc-100 dark:bg-black/50 border border-transparent focus:border-primary/50 focus:bg-white dark:focus:bg-zinc-900 outline-none transition-all resize-none placeholder:text-zinc-400" />
                </div>

                <button 
                  type="submit" 
                  disabled={isPending}
                  className="h-14 w-full rounded-2xl bg-primary hover:bg-primary/90 text-white font-medium flex items-center justify-center gap-2 transition-all disabled:opacity-70 mt-2"
                >
                  {isPending ? 'Sending...' : (
                    <>Send Message <Send className="w-4 h-4" /></>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
