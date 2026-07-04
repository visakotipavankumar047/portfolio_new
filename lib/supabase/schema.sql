-- Portfolio Database Schema

-- Enable Row Level Security
-- Note: Replace 'anon' and 'authenticated' roles appropriately based on your access control strategy.
-- Here we'll allow public reads and restrict writes to authenticated admins.

-- 1. Profile Table
CREATE TABLE IF NOT EXISTS public.profile (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  full_name text NOT NULL,
  title text NOT NULL,
  bio text NOT NULL,
  avatar_url text,
  resume_url text,
  email text,
  github_url text,
  linkedin_url text,
  twitter_url text,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL,
  updated_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.profile ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public profiles are viewable by everyone." ON public.profile FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert profile" ON public.profile FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update profile" ON public.profile FOR UPDATE USING (auth.role() = 'authenticated');

-- 2. Skills Table
CREATE TABLE IF NOT EXISTS public.skills (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  category text NOT NULL, -- e.g., 'Frontend', 'Backend'
  name text NOT NULL,
  icon text, -- URL or icon name
  progress integer DEFAULT 100,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public skills are viewable by everyone." ON public.skills FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can insert skills" ON public.skills FOR INSERT WITH CHECK (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update skills" ON public.skills FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete skills" ON public.skills FOR DELETE USING (auth.role() = 'authenticated');

-- 3. Experience Table
CREATE TABLE IF NOT EXISTS public.experience (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  company text NOT NULL,
  role text NOT NULL,
  start_date date NOT NULL,
  end_date date,
  is_current boolean DEFAULT false,
  description text NOT NULL,
  technologies text[] DEFAULT '{}',
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public experience is viewable by everyone." ON public.experience FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage experience" ON public.experience FOR ALL USING (auth.role() = 'authenticated');

-- 4. Projects Table
CREATE TABLE IF NOT EXISTS public.projects (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  slug text NOT NULL UNIQUE,
  description text NOT NULL,
  image_url text,
  video_url text,
  github_url text,
  live_url text,
  features text[] DEFAULT '{}',
  tech_stack text[] DEFAULT '{}',
  challenges text,
  solutions text,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public projects are viewable by everyone." ON public.projects FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage projects" ON public.projects FOR ALL USING (auth.role() = 'authenticated');

-- 5. Education Table
CREATE TABLE IF NOT EXISTS public.education (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  degree text NOT NULL,
  institution text NOT NULL,
  start_date date NOT NULL,
  end_date date,
  cgpa text,
  achievements text[] DEFAULT '{}',
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.education ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public education is viewable by everyone." ON public.education FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage education" ON public.education FOR ALL USING (auth.role() = 'authenticated');

-- 6. Certificates Table
CREATE TABLE IF NOT EXISTS public.certificates (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  issuer text NOT NULL,
  issue_date date NOT NULL,
  url text,
  image_url text,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public certificates are viewable by everyone." ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage certificates" ON public.certificates FOR ALL USING (auth.role() = 'authenticated');

-- 7. Testimonials Table
CREATE TABLE IF NOT EXISTS public.testimonials (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  company text NOT NULL,
  role text,
  image_url text,
  content text NOT NULL,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.testimonials ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public testimonials are viewable by everyone." ON public.testimonials FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage testimonials" ON public.testimonials FOR ALL USING (auth.role() = 'authenticated');

-- 8. Services Table
CREATE TABLE IF NOT EXISTS public.services (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  description text NOT NULL,
  icon text,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public services are viewable by everyone." ON public.services FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage services" ON public.services FOR ALL USING (auth.role() = 'authenticated');

-- 9. Achievements Table
CREATE TABLE IF NOT EXISTS public.achievements (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  title text NOT NULL,
  value text NOT NULL, -- e.g., '50+', '10k'
  icon text,
  "order" integer DEFAULT 0,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public achievements are viewable by everyone." ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Only authenticated users can manage achievements" ON public.achievements FOR ALL USING (auth.role() = 'authenticated');

-- 10. Messages (Contact Form) Table
CREATE TABLE IF NOT EXISTS public.messages (
  id uuid DEFAULT gen_random_uuid() PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL,
  subject text NOT NULL,
  message text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamp with time zone DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.messages ENABLE ROW LEVEL SECURITY;
-- Anyone can insert a message
CREATE POLICY "Anyone can send a message" ON public.messages FOR INSERT WITH CHECK (true);
-- Only authenticated users can view/manage messages
CREATE POLICY "Only authenticated users can view messages" ON public.messages FOR SELECT USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can update messages" ON public.messages FOR UPDATE USING (auth.role() = 'authenticated');
CREATE POLICY "Only authenticated users can delete messages" ON public.messages FOR DELETE USING (auth.role() = 'authenticated');
