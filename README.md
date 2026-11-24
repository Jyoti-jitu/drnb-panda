# Satyabhama Dental Clinic — Dr. N. B. Panda
### Premium Dental Surgeon Portfolio, Healthcare Platform & Appointment Management System
**Advanced Dental Care Centre | Serving Bhubaneswar Since 1989**  
**Official Domain:** [www.drnbpanda.in](https://www.drnbpanda.in)

---

## 🌟 Executive Overview
This repository contains the complete, production-ready full-stack website for **Dr. N. B. Panda** (Dr. Nagendra Behari Panda) and **Satyabhama Dental Clinic** located in Saheed Nagar, Bhubaneswar, Odisha, India.

Built with a **Premium Clinical Luxury** aesthetic (Deep Navy `#10243A`, Royal Blue `#174A78`, and subtle Champagne Gold `#C7A66A` accents), it integrates authentic clinical photography supplied by the client, preserving the doctor's authentic identity, real operatory suites, and academic citations.

---

## 🚀 Key Architectural Highlights

### 1. Authentic Identity & Client Assets
- **Doctor Hero Portrait:** Real photograph of Dr. N. B. Panda preserved with authentic skin texture and champagne-gold framing on the right side of the 50/50 split-screen hero.
- **Genuine Clinical Photography:** All 14 client-uploaded photographs organized into `/public/images/`:
  - `doctor/` — Portrait, consultation desk, and clinical office.
  - `clinic/` — SATGATEWAY Saheed Nagar exterior, entrance corridor, team doctor board, and achievement plaques.
  - `reception/` — Clinic reception counter with tooth crest and waiting lounge.
  - `treatment-room/` & `equipment/` — Modern motorized dental operatory chair and radiographic displays.
  - `certificates/` — SCB Medical College Dental Wing citation, IDEA 2022 Moderator Award plaque, FAMDENT Orthodontics certificate, and Dr. Reddy's smile mission citation.
  - `education/` — Oral cancer warning signs & monthly self-examination guide and daily oral hygiene displays.

### 2. Full-Stack Appointment Booking Engine
- **Provisional Booking Workflow:** Validates patient name, 10-digit phone, date, time slot, service, and location.
- **Reference Generation:** Immediately generates unique reference codes (e.g. `SBC-2026-XXXX`).
- **Patient Tracking:** Allows patients to look up the exact live status (`Pending`, `Confirmed`, `Rescheduled`, `Completed`, `Cancelled`) of their appointment anytime on `/book-appointment`.
- **Instant WhatsApp Link:** Formulates a pre-filled WhatsApp message containing the patient's name, reference code, and requested slot.
- **Provisional Notice:** Clearly notes that online appointments remain provisional until verified by the clinic.

### 3. Dual-Layer Resilient Database Integration
- **Supabase PostgreSQL (`supabase/schema.sql`):** Production-ready schema with Row-Level Security (RLS) policies, indexes, and tables (`appointments`, `admins`, `doctor_profiles`, `qualifications`, `dental_services`, `clinic_locations`, `clinic_settings`).
- **Local Persistent Storage Fallback (`data/appointments.json`):** Seamless zero-config fallback ensuring 100% functional persistence even before remote credentials are provided.

### 4. Secure Clinical Admin Dashboard (`/admin`)
- PIN & Password protected (`1989` or `PandaDental@1989`).
- Metric cards for Total, Pending, Confirmed, Completed, Rescheduled, and Cancelled requests.
- Live search, multi-status filters, and location filters.
- Real-time appointment management modal to approve, reschedule, cancel, or record doctor notes.
- One-click **Export to CSV** for clinical records.
- Live doctor profile, clinic locations, and treatment catalog preview.

### 5. SEO & Structured Data
- Production origin: `https://www.drnbpanda.in` (the apex domain redirects here).
- Unique canonical URLs, titles, descriptions and social metadata across all 24 public pages.
- Configuration-backed `Dentist`, `Person` and `WebSite` structured data, plus treatment `Service`, education `Article` and breadcrumb markup.
- XML sitemap (`/sitemap.xml`) with all public pages and treatment/article image URLs.
- Admin noindex metadata and API crawl exclusions; these are not access controls.
- Responsive Next.js image optimization with WebP output.
- Run `npm run check:seo -- http://127.0.0.1:3100` against a running production build.
- See [the SEO audit and keyword map](docs/SEO-AUDIT.md) for deployment, Search Console indexing steps and existing security findings, and [the live baseline](docs/LIVE-SEO-BASELINE.md) for the pre-deployment crawl.

---

## 🛠️ Technology Stack
- **Framework:** Next.js 15 (App Router with SSG/SSR)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS 3.4
- **Typography:** Playfair Display (Serif Headings) & Inter (Body & UI)
- **Icons:** Lucide React
- **Validation:** Zod
- **Database Client:** `@supabase/supabase-js` + Local File Engine

---

## 📂 Project Structure
```
├── clinic.config.ts           # Central single-source-of-truth business configuration
├── public/
│   └── images/
│       ├── doctor/            # Dr. N. B. Panda authentic portraits & consultation desk
│       ├── clinic/            # Saheed Nagar exterior, entrance & doctor team board
│       ├── reception/         # Waiting lounge & reception counter
│       ├── treatment-room/    # Operatory & motorized dental chair
│       ├── equipment/         # High-tech dental chair unit
│       ├── certificates/      # SCB Medical College, IDEA 2022, FAMDENT awards
│       ├── education/         # Oral cancer guide & hygiene frames
│       └── branding/          # Official clinic brochure & banner
├── src/
│   ├── app/
│   │   ├── page.tsx           # Homepage (Hero, TrustBar, Doctor, Treatments, History, Booking)
│   │   ├── layout.tsx         # Root layout with JSON-LD schema, fonts & meta
│   │   ├── about-doctor/      # Dr. Nagendra Behari Panda detailed profile & honors
│   │   ├── treatments/        # 9 Specialized dental service catalog
│   │   │   └── [slug]/        # Individual treatment pages with FAQs & booking
│   │   ├── facilities/        # Interactive facilities gallery with category filters
│   │   ├── gallery/           # Full clinic photo gallery with lightbox
│   │   ├── education/         # Evidence-based patient oral health guides
│   │   │   └── [slug]/        # Detailed educational articles
│   │   ├── contact/           # Contact details, verified phones & Google Maps
│   │   ├── locations/         # Saheed Nagar primary center & consulting branches
│   │   ├── book-appointment/ # Dedicated booking & reference tracking page
│   │   ├── admin/             # Secure staff dashboard & appointment management
│   │   ├── sitemap.ts         # Dynamic XML Sitemap generator
│   │   ├── robots.ts          # Robots.txt generator
│   │   ├── privacy-policy/    # Patient data confidentiality policy
│   │   ├── terms-and-conditions/ # Clinical disclaimer & appointment terms
│   │   └── api/
│   │       ├── appointments/  # CRUD endpoints for appointment booking
│   │       └── admin/         # Authentication & clinical stats endpoints
│   ├── components/            # Reusable UI component library (Navbar, Footer, Hero, etc.)
│   └── lib/                   # Database abstraction, Supabase client & types
├── supabase/
│   └── schema.sql             # Complete PostgreSQL database schema with RLS
└── package.json
```

---

## ⚡ Quick Start & Development

### 1. Prerequisites
- Node.js 18.17+ or Node 20+ / Node 22+
- npm or pnpm

### 2. Setup & Installation
```bash
# Clone or navigate to the project directory
cd "DR nb panda"

# Install dependencies
npm install

# Start development server
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the live site.

### 3. Production Build
```bash
# Compile optimized production build
npm run build

# Start production server
npm run start
```

---

## 🔐 Admin Dashboard Access
- **URL:** `http://localhost:3000/admin`
- **Default PIN:** `1989`
- **Default Password:** `PandaDental@1989`
*(Configurable in `.env.local` via `ADMIN_PIN` and `ADMIN_DEFAULT_PASSWORD`)*

---

## 🗄️ Supabase PostgreSQL Setup (Optional)
To connect a remote Supabase instance:
1. Create a new project in [Supabase](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and run the script in `supabase/schema.sql`.
3. Copy your project URL and service role key into `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```
4. Restart the server. The application will automatically stream all appointments and updates into Supabase.

---

## 📍 Clinic Information (Single Source of Truth)
- **Doctor:** Dr. N. B. Panda (Dr. Nagendra Behari Panda), BDS, MIDA, Regd. 69(A) UU
- **Specialty:** Dental Surgeon | Smile & Cosmetic Dental Specialist
- **Address:** Plot No. B/6, 1st Floor (SATGATEWAY Building), Saheed Nagar, Bhubaneswar, Odisha – 751007
- **Telephones:** +91 9437014136 / +91 7608896823 / +91 7978701436
- **OPD Timings:** Morning 10:00 AM – 02:00 PM | Evening 04:00 PM – 08:30 PM (Closed Wednesdays & Saturdays)
- **Consultations:** 09:30 AM – 10:30 AM | 06:00 PM – 08:00 PM
