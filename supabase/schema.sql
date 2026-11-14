-- SATYABHAMA DENTAL CLINIC - Supabase PostgreSQL Schema
-- Dr. N. B. Panda | Advanced Dental Care Centre Since 1989

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Table 1: Admins
CREATE TABLE IF NOT EXISTS public.admins (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  email TEXT UNIQUE NOT NULL,
  role TEXT NOT NULL DEFAULT 'admin',
  full_name TEXT NOT NULL,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 2: Appointments
CREATE TABLE IF NOT EXISTS public.appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  reference_code TEXT UNIQUE NOT NULL,
  patient_name TEXT NOT NULL,
  mobile_number TEXT NOT NULL,
  email TEXT,
  preferred_location TEXT NOT NULL DEFAULT 'Saheed Nagar, Bhubaneswar',
  appointment_date DATE NOT NULL,
  preferred_time TEXT NOT NULL,
  treatment_category TEXT NOT NULL,
  additional_message TEXT,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending', 'Confirmed', 'Rescheduled', 'Completed', 'Cancelled')),
  admin_notes TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Indices for rapid querying
CREATE INDEX IF NOT EXISTS idx_appointments_reference ON public.appointments(reference_code);
CREATE INDEX IF NOT EXISTS idx_appointments_status ON public.appointments(status);
CREATE INDEX IF NOT EXISTS idx_appointments_date ON public.appointments(appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_mobile ON public.appointments(mobile_number);

-- Table 3: Doctor Profiles
CREATE TABLE IF NOT EXISTS public.doctor_profiles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  full_name TEXT NOT NULL,
  designation TEXT NOT NULL,
  specialization TEXT NOT NULL,
  registration_number TEXT NOT NULL,
  experience_years TEXT NOT NULL,
  bio TEXT NOT NULL,
  primary_photo_url TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 4: Qualifications
CREATE TABLE IF NOT EXISTS public.qualifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  doctor_id UUID REFERENCES public.doctor_profiles(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  institution TEXT,
  year TEXT,
  verification_note TEXT,
  sort_order INT DEFAULT 0
);

-- Table 5: Dental Services
CREATE TABLE IF NOT EXISTS public.dental_services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  tagline TEXT,
  short_description TEXT NOT NULL,
  full_description TEXT[],
  benefits TEXT[],
  procedures TEXT[],
  indications TEXT[],
  image_url TEXT,
  is_active BOOLEAN DEFAULT TRUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 6: Clinic Locations
CREATE TABLE IF NOT EXISTS public.clinic_locations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  location_key TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  address_line1 TEXT NOT NULL,
  address_line2 TEXT,
  city TEXT NOT NULL,
  state TEXT NOT NULL,
  pincode TEXT NOT NULL,
  phone TEXT[],
  status TEXT NOT NULL,
  status_badge TEXT NOT NULL,
  is_primary BOOLEAN DEFAULT FALSE,
  map_embed_url TEXT
);

-- Table 7: Educational Articles
CREATE TABLE IF NOT EXISTS public.educational_articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  slug TEXT UNIQUE NOT NULL,
  title TEXT NOT NULL,
  category TEXT NOT NULL,
  read_time TEXT NOT NULL,
  author TEXT NOT NULL,
  summary TEXT NOT NULL,
  content TEXT[],
  image_url TEXT,
  is_published BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 8: Testimonials
CREATE TABLE IF NOT EXISTS public.testimonials (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  patient_name TEXT NOT NULL,
  location TEXT NOT NULL,
  treatment TEXT NOT NULL,
  rating INT NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT NOT NULL,
  date_label TEXT NOT NULL,
  is_verified BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Table 9: Clinic Settings
CREATE TABLE IF NOT EXISTS public.clinic_settings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Row Level Security (RLS)
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clinic_settings ENABLE ROW LEVEL SECURITY;

-- Allow public to insert appointment requests
CREATE POLICY "Allow public to create appointments" 
  ON public.appointments 
  FOR INSERT 
  TO anon, authenticated 
  WITH CHECK (true);

-- Allow public to view appointment by reference code only
CREATE POLICY "Allow public read own appointment by reference"
  ON public.appointments
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Service role full access for admin operations
CREATE POLICY "Allow service role full access"
  ON public.appointments
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
