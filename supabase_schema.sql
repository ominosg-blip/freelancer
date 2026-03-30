-- 1. Create OR Update PROFILES table
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  is_seller BOOLEAN DEFAULT false,
  role TEXT DEFAULT 'student',
  skills TEXT[] DEFAULT '{}',
  hourly_rate TEXT,
  rating NUMERIC(3, 2) DEFAULT 0.0,
  jobs_completed INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Try to add new columns if the table already existed (this won't error if they already exist in new Postgres)
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS role TEXT DEFAULT 'student';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS skills TEXT[] DEFAULT '{}';
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS hourly_rate TEXT;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS rating NUMERIC(3, 2) DEFAULT 0.0;
ALTER TABLE public.profiles ADD COLUMN IF NOT EXISTS jobs_completed INTEGER DEFAULT 0;

-- Enable RLS for profiles
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;

-- Drop existing policies to prevent "already exists" errors
DROP POLICY IF EXISTS "Public profiles are viewable by everyone." ON public.profiles;
DROP POLICY IF EXISTS "Users can insert their own profile." ON public.profiles;
DROP POLICY IF EXISTS "Users can update own profile." ON public.profiles;

-- Profiles: Anyone can read profiles
CREATE POLICY "Public profiles are viewable by everyone."
  ON public.profiles FOR SELECT
  USING (true);

-- Profiles: Users can insert their own profile
CREATE POLICY "Users can insert their own profile."
  ON public.profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

-- Profiles: Users can update their own profile
CREATE POLICY "Users can update own profile."
  ON public.profiles FOR UPDATE
  USING (auth.uid() = id);


-- 2. Create OR Update SERVICES table
CREATE TABLE IF NOT EXISTS public.services (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  seller_id UUID REFERENCES public.profiles(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  category TEXT NOT NULL,
  delivery_days INTEGER NOT NULL,
  image_url TEXT,
  status TEXT DEFAULT 'active',
  skills_required TEXT[] DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

ALTER TABLE public.services ADD COLUMN IF NOT EXISTS status TEXT DEFAULT 'active';
ALTER TABLE public.services ADD COLUMN IF NOT EXISTS skills_required TEXT[] DEFAULT '{}';

-- Enable RLS for services
ALTER TABLE public.services ENABLE ROW LEVEL SECURITY;

-- Drop existing policies
DROP POLICY IF EXISTS "Active services are viewable by everyone." ON public.services;
DROP POLICY IF EXISTS "Sellers can create services." ON public.services;
DROP POLICY IF EXISTS "Sellers can update own services." ON public.services;
DROP POLICY IF EXISTS "Sellers can delete own services." ON public.services;

-- Services: Anyone can view active services
CREATE POLICY "Active services are viewable by everyone."
  ON public.services FOR SELECT
  USING (status = 'active');

-- Services: Sellers can insert their own services
CREATE POLICY "Sellers can create services."
  ON public.services FOR INSERT
  WITH CHECK (auth.uid() = seller_id);

-- Services: Sellers can update their own services
CREATE POLICY "Sellers can update own services."
  ON public.services FOR UPDATE
  USING (auth.uid() = seller_id);

-- Services: Sellers can delete their own services
CREATE POLICY "Sellers can delete own services."
  ON public.services FOR DELETE
  USING (auth.uid() = seller_id);


-- Set up Storage for Gig Images
INSERT INTO storage.buckets (id, name, public) 
VALUES ('gig-images', 'gig-images', true)
ON CONFLICT (id) DO NOTHING;

-- Drop existing storage policies
DROP POLICY IF EXISTS "Public Access" ON storage.objects;
DROP POLICY IF EXISTS "Authenticated users can upload images" ON storage.objects;

-- Allow public access to read images
CREATE POLICY "Public Access"
  ON storage.objects FOR SELECT
  USING ( bucket_id = 'gig-images' );

-- Allow authenticated users to upload images
CREATE POLICY "Authenticated users can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (
    auth.role() = 'authenticated' AND 
    bucket_id = 'gig-images'
  );
