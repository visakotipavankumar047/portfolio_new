import { Achievement, Experience, Skill, Project, Testimonial } from '@/types';

// Fallback data used when Supabase is unreachable (paused/offline).
// Replace this content with your own data, or set up your Supabase project
// and run lib/supabase/schema.sql to switch to live data automatically.

export const fallbackProfile = {
  id: '',
  full_name: '',
  title: '',
  bio: '',
  avatar_url: null,
  resume_url: '',
  email: '',
  github_url: '',
  linkedin_url: '',
  twitter_url: '',
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString(),
};

export const fallbackAchievements: Achievement[] = [];
export const fallbackExperience: Experience[] = [];
export const fallbackSkills: Skill[] = [];
export const fallbackProjects: Project[] = [];
export const fallbackTestimonials: Testimonial[] = [];
