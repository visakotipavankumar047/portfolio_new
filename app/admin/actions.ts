'use server';

import pool from '@/lib/db';
import { revalidatePath } from 'next/cache';
import { createClient } from '@/lib/supabase/server';

async function uploadImageToSupabase(file: File): Promise<string> {
  const supabase = await createClient();
  const filename = `${Date.now()}-${file.name.replace(/\s+/g, '_')}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  
  const { error } = await supabase.storage
    .from('portfolio_images')
    .upload(filename, buffer, {
      contentType: file.type || 'image/jpeg',
      upsert: false
    });
    
  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }
  
  const { data: publicUrlData } = supabase.storage
    .from('portfolio_images')
    .getPublicUrl(filename);
    
  return publicUrlData.publicUrl;
}

// -- PROJECTS --

export async function addProject(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const live_url = formData.get('live_url') as string || null;
  const github_url = formData.get('github_url') as string || null;
  const slug = title.toLowerCase().replace(/\s+/g, '-');
  
  const tech_stack = (formData.get('tech_stack') as string)
    ?.split(',')
    .map(s => s.trim())
    .filter(Boolean) || [];

  let image_url = formData.get('image_url') as string || null;
  const image_file = formData.get('image_file') as File | null;
  
  if (image_file && image_file.size > 0) {
    image_url = await uploadImageToSupabase(image_file);
  }

  try {
    await pool.query(
      `INSERT INTO projects (title, slug, description, live_url, github_url, tech_stack, image_url) 
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [title, slug, description, live_url, github_url, tech_stack, image_url]
    );
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function editProject(id: string, formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const live_url = formData.get('live_url') as string || null;
  const github_url = formData.get('github_url') as string || null;
  const slug = title.toLowerCase().replace(/\s+/g, '-');
  
  const tech_stack = (formData.get('tech_stack') as string)
    ?.split(',')
    .map(s => s.trim())
    .filter(Boolean) || [];

  let image_url = formData.get('image_url') as string || null;
  const image_file = formData.get('image_file') as File | null;
  
  if (image_file && image_file.size > 0) {
    image_url = await uploadImageToSupabase(image_file);
  }

  try {
    if (image_url || image_file?.size) {
      await pool.query(
        `UPDATE projects 
         SET title = $1, slug = $2, description = $3, live_url = $4, github_url = $5, tech_stack = $6, image_url = $7
         WHERE id = $8`,
        [title, slug, description, live_url, github_url, tech_stack, image_url, id]
      );
    } else {
      await pool.query(
        `UPDATE projects 
         SET title = $1, slug = $2, description = $3, live_url = $4, github_url = $5, tech_stack = $6
         WHERE id = $7`,
        [title, slug, description, live_url, github_url, tech_stack, id]
      );
    }
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function deleteProject(id: string) {
  try {
    await pool.query('DELETE FROM projects WHERE id = $1', [id]);
    revalidatePath('/admin/projects');
    revalidatePath('/projects');
    return { success: true };
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// -- EXPERIENCE --

export async function addExperience(formData: FormData) {
  const company = formData.get('company') as string;
  const role = formData.get('role') as string;
  let start_date = formData.get('start_date') as string;
  if (start_date && start_date.length === 7) start_date += '-01';
  let end_date = formData.get('end_date') as string || null;
  if (end_date && end_date.length === 7) end_date += '-01';
  const is_current = formData.get('is_current') === 'on';
  const description = formData.get('description') as string;
  
  const technologies = (formData.get('technologies') as string)
    ?.split(',')
    .map(s => s.trim())
    .filter(Boolean) || [];

  try {
    await pool.query(
      `INSERT INTO experience (company, role, start_date, end_date, is_current, description, technologies) 
       VALUES ($1, $2, $3, $4, $5, $6, $7)`,
      [company, role, start_date, end_date, is_current, description, technologies]
    );
    revalidatePath('/admin/experience');
    revalidatePath('/experience');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function editExperience(id: string, formData: FormData) {
  const company = formData.get('company') as string;
  const role = formData.get('role') as string;
  let start_date = formData.get('start_date') as string;
  if (start_date && start_date.length === 7) start_date += '-01';
  let end_date = formData.get('end_date') as string || null;
  if (end_date && end_date.length === 7) end_date += '-01';
  const is_current = formData.get('is_current') === 'on';
  const description = formData.get('description') as string;
  
  const technologies = (formData.get('technologies') as string)
    ?.split(',')
    .map(s => s.trim())
    .filter(Boolean) || [];

  try {
    await pool.query(
      `UPDATE experience 
       SET company = $1, role = $2, start_date = $3, end_date = $4, is_current = $5, description = $6, technologies = $7
       WHERE id = $8`,
      [company, role, start_date, end_date, is_current, description, technologies, id]
    );
    revalidatePath('/admin/experience');
    revalidatePath('/experience');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function deleteExperience(id: string) {
  try {
    await pool.query('DELETE FROM experience WHERE id = $1', [id]);
    revalidatePath('/admin/experience');
    revalidatePath('/experience');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// -- SKILLS --

export async function addSkill(formData: FormData) {
  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const progress = parseInt(formData.get('progress') as string) || 0;

  let image_url = formData.get('image_url') as string || null;
  const image_file = formData.get('image_file') as File | null;
  
  if (image_file && image_file.size > 0) {
    image_url = await uploadImageToSupabase(image_file);
  }

  try {
    await pool.query(
      `INSERT INTO skills (name, category, progress, icon) VALUES ($1, $2, $3, $4)`,
      [name, category, progress, image_url]
    );
    revalidatePath('/admin/skills');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function editSkill(id: string, formData: FormData) {
  const name = formData.get('name') as string;
  const category = formData.get('category') as string;
  const progress = parseInt(formData.get('progress') as string) || 0;

  let image_url = formData.get('image_url') as string || null;
  const image_file = formData.get('image_file') as File | null;
  
  if (image_file && image_file.size > 0) {
    image_url = await uploadImageToSupabase(image_file);
  }

  try {
    if (image_url || image_file?.size) {
      await pool.query(
        `UPDATE skills SET name = $1, category = $2, progress = $3, icon = $4 WHERE id = $5`,
        [name, category, progress, image_url, id]
      );
    } else {
      await pool.query(
        `UPDATE skills SET name = $1, category = $2, progress = $3 WHERE id = $4`,
        [name, category, progress, id]
      );
    }
    revalidatePath('/admin/skills');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function deleteSkill(id: string) {
  try {
    await pool.query('DELETE FROM skills WHERE id = $1', [id]);
    revalidatePath('/admin/skills');
    revalidatePath('/about');
    return { success: true };
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

// -- SERVICES --

export async function addService(formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const icon = formData.get('icon') as string || null;
  const skill_category = formData.get('skill_category') as string || null;
  const skill_ids = formData.getAll('skill_ids') as string[];

  try {
    await pool.query(
      `INSERT INTO services (title, description, icon, skill_category, skill_ids) VALUES ($1, $2, $3, $4, $5)`,
      [title, description, icon, skill_category, skill_ids]
    );
    revalidatePath('/admin/services');
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function editService(id: string, formData: FormData) {
  const title = formData.get('title') as string;
  const description = formData.get('description') as string;
  const icon = formData.get('icon') as string || null;
  const skill_category = formData.get('skill_category') as string || null;
  const skill_ids = formData.getAll('skill_ids') as string[];

  try {
    await pool.query(
      `UPDATE services SET title = $1, description = $2, icon = $3, skill_category = $4, skill_ids = $5 WHERE id = $6`,
      [title, description, icon, skill_category, skill_ids, id]
    );
    revalidatePath('/admin/services');
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error: unknown) {
    console.error(error);
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}

export async function deleteService(id: string) {
  try {
    await pool.query('DELETE FROM services WHERE id = $1', [id]);
    revalidatePath('/admin/services');
    revalidatePath('/', 'layout');
    return { success: true };
  } catch (error: unknown) {
    return { error: error instanceof Error ? error.message : 'Unknown error' };
  }
}
