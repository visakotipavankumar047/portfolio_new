import React from 'react';

export interface Profile {
  id?: string;
  full_name?: string;
  title?: string;
  bio?: string;
  avatar_url?: string | null;
  resume_url?: string | null;
  email?: string;
  github_url?: string;
  linkedin_url?: string;
  twitter_url?: string;
  created_at?: string;
  updated_at?: string;
}

export interface Achievement {
  id?: string;
  title?: string;
  value?: string;
  icon?: string | null;
  order?: number;
}

export interface Experience {
  id?: string;
  company?: string;
  role?: string;
  start_date?: string;
  end_date?: string | null;
  is_current?: boolean;
  description?: string;
  technologies?: string[];
  order?: number;
}

export interface Skill {
  id?: string;
  category: string;
  name: string;
  icon?: string | null;
  progress?: number;
  order?: number;
  image?: string;
}

export interface Project {
  id?: string;
  title?: string;
  slug?: string;
  description?: string;
  image_url?: string | null;
  video_url?: string | null;
  github_url?: string;
  live_url?: string;
  features?: string[];
  tech_stack?: string[];
  challenges?: string | null;
  solutions?: string | null;
  order?: number;
}

export interface Service {
  id?: string;
  title?: string;
  description?: string;
  icon?: string | React.ComponentType<{ className?: string }> | null;
  skill_category?: string | null;
  skill_ids?: string[];
  order?: number;
}

export interface Testimonial {
  id?: string;
  name?: string;
  company?: string;
  role?: string;
  image_url?: string | null;
  content?: string;
  order?: number;
}
