import { createClient } from './supabase/server';
import {
  fallbackProfile,
  fallbackAchievements,
  fallbackExperience,
  fallbackSkills,
  fallbackProjects,
  fallbackTestimonials,
} from './fallback-data';

// Helper: checks if Supabase env vars are configured and reachable
function isSupabaseConfigured(): boolean {
  return !!(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY &&
    !process.env.NEXT_PUBLIC_SUPABASE_URL.includes('your_') // skip placeholder values
  );
}

export async function getProfile() {
  if (!isSupabaseConfigured()) return fallbackProfile;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('profile').select('*').single();
    if (error) {
      console.warn('Supabase: profile fetch failed, using fallback data.');
      return fallbackProfile;
    }
    return data;
  } catch {
    return fallbackProfile;
  }
}

export async function getExperience() {
  if (!isSupabaseConfigured()) return fallbackExperience;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('experience').select('*').order('start_date', { ascending: false });
    if (error) {
      console.warn('Supabase: experience fetch failed, using fallback data.');
      return fallbackExperience;
    }
    return data ?? fallbackExperience;
  } catch {
    return fallbackExperience;
  }
}

export async function getProjects() {
  if (!isSupabaseConfigured()) return fallbackProjects;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('projects').select('*').order('order', { ascending: true });
    if (error) {
      console.warn('Supabase: projects fetch failed, using fallback data.');
      return fallbackProjects;
    }
    return data ?? fallbackProjects;
  } catch {
    return fallbackProjects;
  }
}

export async function getSkills() {
  if (!isSupabaseConfigured()) return fallbackSkills;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('skills').select('*').order('order', { ascending: true });
    if (error) {
      console.warn('Supabase: skills fetch failed, using fallback data.');
      return fallbackSkills;
    }
    return data?.length ? data : fallbackSkills;
  } catch {
    return fallbackSkills;
  }
}

export async function getAchievements() {
  return fallbackAchievements;
}

export async function getServices() {
  if (!isSupabaseConfigured()) return [];
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('services').select('*').order('order', { ascending: true });
    if (error) return [];
    return data ?? [];
  } catch {
    return [];
  }
}

export async function getServiceById(id: string) {
  if (!isSupabaseConfigured()) return null;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('services').select('*').eq('id', id).single();
    if (error) return null;
    return data;
  } catch {
    return null;
  }
}

export async function getTestimonials() {
  if (!isSupabaseConfigured()) return fallbackTestimonials;
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.from('testimonials').select('*').order('order', { ascending: true });
    if (error) return fallbackTestimonials;
    return data ?? fallbackTestimonials;
  } catch {
    return fallbackTestimonials;
  }
}
