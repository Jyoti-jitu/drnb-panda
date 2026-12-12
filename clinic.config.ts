export interface DoctorQualification {
  title: string;
  institution?: string;
  year?: string;
  verificationNote?: string;
}

export interface ClinicLocation {
  id: string;
  name: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  pincode: string;
  landmark?: string;
  phone: string[];
  status: "active" | "by-appointment" | "status-to-be-confirmed";
  statusBadge: string;
  isPrimary: boolean;
  mapEmbedUrl?: string;
  googleMapsLink?: string;
}

export interface DentalServiceItem {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  shortDescription: string;
  fullDescription: string[];
  benefits: string[];
  procedures: string[];
  indications: string[];
  faqs: { question: string; answer: string }[];
  image: string;
  iconName: string;
}

export interface ClinicTiming {
  day: string;
  morning: string;
  evening: string;
  isOpen: boolean;
  notes?: string;
}

export interface AssociatedDoctor {
  name: string;
  designation: string;
  qualification: string;
  specialty: string;
}

export const clinicConfig = {
  clinicName: "SATYABHAMA DENTAL CLINIC",
  subName: "Advanced Dental Care Centre",
  tagline: "Providing Dental Care Since 1989",
  estYear: 1989,
  yearsOfExcellence: "35+",
  domain: "www.drnbpanda.in",
  canonicalUrl: "https://www.drnbpanda.in",

  doctor: {
    name: "Dr. N. B. Panda",
    fullName: "Dr. Nagendra Behari Panda",
    designation: "Dental Surgeon",
    specialization: "Smile & Cosmetic Dental Specialist",
    registrationNumber: "69(A) UU",
    registrationAuthority: "Utkal University / SCB Medical College Dental Wing",
    experienceYears: "35+ Years Clinical Practice",
    bio: "Dr. N. B. Panda (Dr. Nagendra Behari Panda) is a distinguished dental surgeon with over three and a half decades of dedicated clinical excellence in Bhubaneswar, Odisha. Having established Satyabhama Dental Clinic in 1989, Dr. Panda blends traditional clinical integrity with modern dental advancements. His clinical practice spans comprehensive general dentistry, advanced smile enhancement, cosmetic restorative care, and precision orthodontic appliance design.",
    fullBio: [
      "Dr. Nagendra Behari Panda is a senior dental practitioner associated with Satyabhama Dental Clinic, Bhubaneswar. His professional profile encompasses general dentistry, smile and cosmetic dental care, orthodontic appliance design, and a comprehensive range of restorative and surgical dental procedures.",
      "Graduating with his BDS and recognized under registration reference 69(A) UU with deep institutional roots in the historic SCB Medical College Dental Wing, Dr. Panda has devoted over 35 years to patient-centered oral health.",
      "Dr. Panda continuously augments his expertise through advanced credentials, including Continuing Dental Education (CDE) New Delhi, specialized training recognized through NY College of Dentistry (USA), Implantology certification, and Diode Laser dentistry certification.",
      "Beyond active clinical practice, Dr. Panda served as Ex-Lecturer at Gandhi College & Hospital, actively participating as an academic moderator at national dental assemblies including the International Dental Education Assembly (IDEA 2022).",
    ],
    qualifications: [
      { title: "B.D.S.", institution: "Utkal University / Dental Wing, SCB Medical College, Cuttack", verificationNote: "Verified from clinic credential citation" },
      { title: "M.I.D.A.", institution: "Indian Dental Association", verificationNote: "Member, Indian Dental Association" },
      { title: "Registration 69(A) UU", institution: "Utkal University Dental Council", verificationNote: "Official Dental Registration" },
      { title: "C.D.E. (New Delhi)", institution: "Continuing Dental Education, New Delhi", verificationNote: "Advanced clinical development" },
      { title: "NY College of Dentistry (USA)", institution: "New York University College of Dentistry", verificationNote: "Specialized clinical training" },
      { title: "Dental Implant Certification", institution: "Recognized Implantology Body", verificationNote: "Certified Implantology Practice" },
      { title: "Diode Laser Certification", institution: "Laser Dentistry Institute", verificationNote: "Soft-tissue & operative laser" },
      { title: "R. Ortho Appliance Designer", institution: "Specialized Orthodontic Laboratory & Design", verificationNote: "Removable & Functional Ortho Appliances" },
      { title: "Ex-Lecturer", institution: "Gandhi College & Hospital", verificationNote: "Academic teaching & clinical training" },
    ],
    primaryPhoto: "/images/doctor/dr-n-b-panda-portrait.jpg",
    deskPhoto: "/images/doctor/dr-n-b-panda-desk.jpg",
    consultationPhoto: "/images/doctor/dr-n-b-panda-consultation.jpg",
  },

  teamDoctors: [
    {
      name: "Dr. N. B. Panda",
      designation: "Dental Surgeon",
      qualification: "BDS, MIDA, Regd. 69(A) UU",
      specialty: "Smile & Cosmetic Dentistry, Comprehensive Clinical Care",
    },
    {
      name: "Dr. I. K. Bhatti",
      designation: "Dental Surgeon",
      qualification: "BDS",
      specialty: "Restorative Dentistry & Clinical Consultations",
    },
    {
      name: "Dr. Nitish Panda",
      designation: "Oral & Maxillofacial Surgeon",
      qualification: "BDS, MDS (Oral & Maxillofacial Surgery)",
      specialty: "Surgical Extractions, Impactions, Maxillofacial Procedures",
    },
    {
      name: "Dr. Swabhiman Behera",
      designation: "Orthodontist & Dentofacial Orthopedist",
      qualification: "BDS, MDS - Orthodontics & Dentofacial Orthopedics",
      specialty: "Fixed Braces, Clear Aligners, Dentofacial Orthopedics",
    },
  ],

  contact: {
    phones: ["+91 7008896823", "+91 9437014136", "+91 7978701436"],
    primaryPhone: "+91 7008896823",
    directCallNumber: "+91-7008896823",
    appointmentPhone: "+91-7008896823",
    whatsapp: "+917008896823",
    whatsappDisplay: "+91 70088 96823",
    email: "contact@satyabhamadentalclinic.co.in",
    displayAddress: "Plot No. B/6, 1st Floor (SATGATEWAY), Saheed Nagar, Bhubaneswar, Odisha – 751007",
  },

  timings: {
    general: "Morning: 10:00 AM – 02:00 PM | Evening: 04:00 PM – 08:30 PM",
    doctorConsultations: "Morning: 09:30 AM – 10:30 AM | Evening: 06:00 PM – 08:00 PM",
    closedDays: "Closed on Wednesday & Saturday",
    schedule: [
      { day: "Sunday", morning: "10:00 AM – 02:00 PM", evening: "04:00 PM – 08:30 PM", isOpen: true, notes: "Regular OPD" },
      { day: "Monday", morning: "10:00 AM – 02:00 PM", evening: "04:00 PM – 08:30 PM", isOpen: true, notes: "Regular OPD" },
      { day: "Tuesday", morning: "10:00 AM – 02:00 PM", evening: "04:00 PM – 08:30 PM", isOpen: true, notes: "Regular OPD" },
      { day: "Wednesday", morning: "Closed", evening: "Closed", isOpen: false, notes: "Routine Sterilization & Clinic Off" },
      { day: "Thursday", morning: "10:00 AM – 02:00 PM", evening: "04:00 PM – 08:30 PM", isOpen: true, notes: "Regular OPD" },
      { day: "Friday", morning: "10:00 AM – 02:00 PM", evening: "04:00 PM – 08:30 PM", isOpen: true, notes: "Regular OPD" },
      { day: "Saturday", morning: "Closed", evening: "Closed", isOpen: false, notes: "Clinic Closed" },
    ],
  },

  locations: [
    {
      id: "saheed-nagar",
      name: "Satyabhama Dental Clinic (Saheed Nagar - Main Centre)",
      addressLine1: "Plot No. B/6, 1st Floor, SATGATEWAY Building",
      addressLine2: "Saheed Nagar",
      city: "Bhubaneswar",
      state: "Odisha",
      pincode: "751007",
      landmark: "Near Ganesh Mobile & Saheed Nagar Commercial Corridor",
      phone: ["+91 9437014136", "+91 7978701436"],
      status: "active" as const,
      statusBadge: "Active Primary Centre",
      isPrimary: true,
      googleMapsLink: "https://maps.app.goo.gl/7MsM5Zjb9NZ5z5CB8",
      mapEmbedUrl: "https://maps.google.com/maps?q=Satyabhama+Dental+Clinic,+Plot+No.+B/6,+Saheed+Nagar,+Bhubaneswar,+Odisha+751007&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: "jayadev-vihar",
      name: "Jayadev Vihar Clinic / Home Visit Centre",
      addressLine1: "N/6-231, Jayadev Vihar",
      addressLine2: "Near Biju Pattnayak Dental College",
      city: "Bhubaneswar",
      state: "Odisha",
      pincode: "751015",
      landmark: "Near Biju Pattnayak Dental College",
      phone: ["+91 9437014136", "+91 7978701436"],
      status: "by-appointment" as const,
      statusBadge: "Home Visits & Appointments",
      isPrimary: false,
      googleMapsLink: "https://maps.app.goo.gl/UDKaBN4MsGz4khpH7",
      mapEmbedUrl: "https://maps.google.com/maps?q=N/6-231,+Jayadev+Vihar,+Near+Biju+Pattnayak+Dental+College,+Bhubaneswar,+Odisha+751015&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
    {
      id: "khordha",
      name: "Panda Dental Clinic (Khordha Branch)",
      addressLine1: "Nayagarh Road, Old Bus Stand",
      addressLine2: "Main Market Area",
      city: "Khordha",
      state: "Odisha",
      pincode: "752055",
      landmark: "Old Bus Stand, Nayagarh Road",
      phone: ["+91 7608896823", "+91 9437014136"],
      status: "by-appointment" as const,
      statusBadge: "Consultation & OPD by Appointment",
      isPrimary: false,
      googleMapsLink: "https://maps.app.goo.gl/5A3wbKSt9KzbwuCL8",
      mapEmbedUrl: "https://maps.google.com/maps?q=Panda+Dental+Clinic,+Nayagarh+Road,+Old+Bus+Stand,+Khordha,+Odisha+752055&t=&z=16&ie=UTF8&iwloc=&output=embed",
    },
  ],

  services: [
    {
      id: "general-dentistry",
      slug: "general-dentistry",
      title: "General Dentistry",
      tagline: "Preventive Care, Thorough Diagnosis & Oral Hygiene Guidance",
      shortDescription: "Comprehensive oral examinations, preventive prophylaxis, digital diagnostics, and personalized oral hygiene plans.",
      fullDescription: [
        "Preventive dentistry is the cornerstone of lifelong oral well-being. At Satyabhama Dental Clinic, Dr. N. B. Panda and our clinical team conduct meticulous intraoral assessments utilizing advanced digital imaging and clinical examinations to catch decay, periodontal vulnerability, and enamel wear at their earliest stages.",
        "We believe in proactive, conservative treatment approaches that preserve your natural dentition while arming you with clinical-grade home care techniques tailored to your oral biochemistry.",
      ],
      benefits: [
        "Early detection of hidden decay and enamel demineralization",
        "Gentle ultrasonic scaling to prevent periodontal disease",
        "Comprehensive intraoral cancer and soft-tissue screening",
        "Personalized fluoride and desensitizing protocols",
      ],
      procedures: [
        "Comprehensive Oral & Soft-Tissue Examination",
        "Digital Intraoral X-Rays & OPG Assessment",
        "Ultrasonic Scaling & Clinical Polishing",
        "Fluoride Varnish & Demineralization Reversal",
        "Preventive Pit and Fissure Sealants",
      ],
      indications: [
        "Routine 6-month preventive checkup",
        "Bleeding or tender gums when brushing",
        "Persistent bad breath (halitosis) or surface stains",
        "Preventive pediatric oral development review",
      ],
      faqs: [
        {
          question: "How often should I schedule a dental checkup and cleaning?",
          answer: "The clinical recommendation for most individuals is once every six months. Patients with active periodontal vulnerability or orthodontic appliances may benefit from 3 to 4-month reviews.",
        },
        {
          question: "Does ultrasonic dental scaling weaken the tooth enamel?",
          answer: "No. Modern ultrasonic scaling uses high-frequency microscopic vibrations combined with water irrigation to safely dislodge hardened tartar without stripping or scratching the protective tooth enamel.",
        },
      ],
      image: "/images/doctor/dr-n-b-panda-operatory.jpg",
      iconName: "ShieldCheck",
    },
    {
      id: "root-canal-treatment",
      slug: "root-canal-treatment",
      title: "Root Canal Treatment",
      tagline: "Surgical & Non-Surgical Natural Tooth Preservation",
      shortDescription: "Pain-relieving endodontic therapy designed to eradicate pulp infection and preserve your natural tooth structure.",
      fullDescription: [
        "Root Canal Therapy (Endodontics) is an essential restorative procedure performed to save deeply decayed, cracked, or infected teeth from extraction. When bacterial penetration reaches the vascular dental pulp, timely endodontic debridement relieves acute discomfort and restores sterile internal anatomy.",
        "Under the experienced hands of Dr. N. B. Panda, root canal therapy is performed with modern rotary instrumentation, apex locators, and bio-compatible obturation materials to ensure long-term structural integrity and seamless clinical longevity.",
      ],
      benefits: [
        "Immediate relief from severe toothache and throbbing sensitivity",
        "Permanent conservation of your natural tooth roots and alveolar bone",
        "Restores normal chewing efficiency and biting force",
        "Eliminates risk of spreading abscess into facial tissue spaces",
      ],
      procedures: [
        "Digital Diagnostic Radiography & Pulp Vitality Testing",
        "Profound Local Anesthesia for completely comfortable treatment",
        "Precision Rotary Chemo-Mechanical Canal Debridement",
        "Antibacterial Disinfection with warm ultrasonic irrigation",
        "Hermetic 3D Gutta-Percha Obturation",
        "Post-Endodontic Fiber Core Build-Up and Crown Protection",
      ],
      indications: [
        "Severe, lingering tooth pain when consuming hot or cold foods",
        "Throbbing nocturnal dental ache disturbing sleep",
        "Tender swelling or pimple-like sinus on the gums near a tooth root",
        "Dark discoloration or trauma to an anterior or posterior tooth",
      ],
      faqs: [
        {
          question: "Is root canal treatment painful?",
          answer: "With modern local anesthesia and rotary instrumentation, root canal treatment is comfortable and similar to receiving a standard dental filling. The procedure actually eliminates the excruciating pain caused by the pulp infection.",
        },
        {
          question: "Why do I need a crown after root canal treatment?",
          answer: "A tooth that has undergone endodontic therapy no longer receives internal hydration, making it slightly brittle. A custom dental crown protects the treated tooth from masticatory fractures.",
        },
      ],
      image: "/images/treatment-room/dental-operatory.jpg",
      iconName: "Zap",
    },
    {
      id: "oral-surgery",
      slug: "oral-surgery",
      title: "Oral & Maxillofacial Surgery",
      tagline: "Precision Surgical Procedures, Impactions & Flap Surgeries",
      shortDescription: "Specialized surgical interventions including impacted wisdom tooth removal, surgical extractions, and periodontal flap surgery.",
      fullDescription: [
        "Our surgical suite provides safe, sterile, and comfortable surgical care. In coordination with Oral & Maxillofacial Surgeon Dr. Nitish Panda and Dr. N. B. Panda, we address complex impactions, cysts, traumatic dentoalveolar injuries, and advanced periodontal bone loss.",
        "Every surgical protocol follows rigorous hospital-grade sterilization, delicate tissue handling, and comprehensive pre- and post-operative pain management protocols to facilitate rapid, uneventful healing.",
      ],
      benefits: [
        "Relief from chronic pericoronitis and painful impacted wisdom teeth",
        "Prevention of crowding and root resorption on adjacent molars",
        "Regeneration of periodontal pocket depths through surgical flap therapy",
        "Minimally traumatic extraction preserving socket bone for future implants",
      ],
      procedures: [
        "Surgical Extraction of Impacted Third Molars (Wisdom Teeth)",
        "Periodontal Flap Surgery with Bone Grafting",
        "Frenectomy & Minor Pre-Prosthetic Oral Surgery",
        "Apicoectomy and Periapical Cyst Enucleation",
        "Dentoalveolar Trauma Management & Splinting",
      ],
      indications: [
        "Painful swelling behind the lower second molar with jaw stiffness (trismus)",
        "Severely decayed or broken roots non-restorable by conservative means",
        "Deep periodontal pockets resistant to non-surgical scaling",
        "Orthodontic or prosthetic space requirement",
      ],
      faqs: [
        {
          question: "How long is the recovery after wisdom tooth removal?",
          answer: "Most patients resume light daily routines within 24 to 48 hours. Mild swelling and tenderness peak around day two and subside within 4 to 6 days under prescribed medications.",
        },
        {
          question: "What is periodontal flap surgery?",
          answer: "Flap surgery is a microsurgical procedure where the gum tissue is gently separated to thoroughly clean deep infected root deposits and place regenerative bone grafts.",
        },
      ],
      image: "/images/clinic/satyabhama-clinic-entrance.jpg",
      iconName: "Activity",
    },
    {
      id: "cosmetic-dentistry",
      slug: "cosmetic-dentistry",
      title: "Smile Design & Cosmetic Dentistry",
      tagline: "Smile Enhancement, Aesthetic Veneers & Clinical Teeth Whitening",
      shortDescription: "Artistic smile transformation combining professional whitening, aesthetic composite sculpting, and custom porcelain laminates.",
      fullDescription: [
        "A captivating smile elevates personal confidence and leaves a memorable impression. As a Smile & Cosmetic Dental Specialist, Dr. N. B. Panda merges artistic eye, facial proportion analysis, and advanced biomimetic materials to craft natural, luminous smiles.",
        "Whether you are seeking in-clinic laser whitening for a special occasion, closing anterior diastemas (gaps), or restoring chipped edges with direct composite veneers, every smile makeover is tailored to your unique facial aesthetics.",
      ],
      benefits: [
        "Dramatically brighter, stain-free teeth in a single clinical session",
        "Seamless closure of unsightly gaps without aggressive enamel reduction",
        "Correction of chipped, irregularly contoured, or worn incisal edges",
        "Harmonious smile symmetry tailored to lip line and facial contours",
      ],
      procedures: [
        "Chairside Laser & High-Intensity Teeth Whitening",
        "Direct Composite Veneers & Aesthetic Bonding",
        "Custom Ceramic Laminates & Porcelain Veneers",
        "Diastema Closure & Anterior Tooth Reshaping",
        "Aesthetic Smile Analysis & Digital Treatment Planning",
      ],
      indications: [
        "Yellow, tetracycline, or fluorosis-stained teeth",
        "Spaces between front teeth or uneven tooth sizes",
        "Chipped, fractured, or worn anterior edges",
        "A desire for a brighter, more confident professional appearance",
      ],
      faqs: [
        {
          question: "How many shades whiter can my teeth become?",
          answer: "In-office clinical whitening typically lightens teeth by 4 to 8 shades depending on baseline enamel mineralization and the nature of the extrinsic or intrinsic discoloration.",
        },
        {
          question: "Do cosmetic veneers damage my natural teeth?",
          answer: "Modern ultra-thin ceramic veneers require minimal or zero preparation (0.3mm to 0.5mm), keeping the underlying natural tooth structure intact and vital.",
        },
      ],
      image: "/images/doctor/dr-n-b-panda-portrait.jpg",
      iconName: "Sparkles",
    },
    {
      id: "orthodontics",
      slug: "orthodontic-dentistry",
      title: "Orthodontics & Dentofacial Orthopedics",
      tagline: "Fixed Braces, Removable Appliances & Clear Alignment",
      shortDescription: "Comprehensive orthodontic alignment for children and adults to correct crowded teeth, bite imbalances, and jaw harmony.",
      fullDescription: [
        "Proper tooth alignment is fundamental not only for aesthetic appeal but also for chewing efficiency, speech clarity, and prevention of premature enamel wear and TMJ disorders.",
        "Under our specialized orthodontic wing led by Dr. Swabhiman Behera (BDS, MDS - Orthodontics) in partnership with Dr. N. B. Panda's proprietary R. Ortho Appliance design experience, we treat children, adolescents, and adults with fixed ceramic braces, metal brackets, and removable orthodontic appliances.",
      ],
      benefits: [
        "Straight, symmetrically positioned teeth that are easy to brush and clean",
        "Correction of deep bite, open bite, overjet, and crossbite malocclusions",
        "Enhanced facial profile and jaw alignment",
        "Prevention of food impaction and localized gum recession",
      ],
      procedures: [
        "Fixed Metallic & Aesthetic Ceramic Braces",
        "Removable Functional Orthodontic Appliances (R. Ortho Design)",
        "Clear Aligners for discreet adult orthodontic correction",
        "Interceptive Orthodontics & Habit-Breaking Appliances for children",
        "Post-Treatment Fixed and Removable Retention",
      ],
      indications: [
        "Crowded, rotated, or overlapping front teeth",
        "Excessive spaces or gaps between teeth",
        "Protruding upper teeth or protruding lower jaw",
        "Difficulty chewing or biting into foods comfortably",
      ],
      faqs: [
        {
          question: "Can adults get their teeth straightened with braces?",
          answer: "Yes, teeth can be moved at any age as long as the gums and supporting bone are healthy. Many of our adult patients choose aesthetic ceramic brackets or clear aligners.",
        },
        {
          question: "What is an R. Ortho Appliance?",
          answer: "It refers to custom-designed removable orthodontic appliances calibrated to guide jaw growth in growing children or retain teeth in their ideal positions after active orthodontic correction.",
        },
      ],
      image: "/images/certificates/famdent-orthodontics-certificate.jpg",
      iconName: "AlignJustify",
    },
    {
      id: "dental-implants",
      slug: "dental-implants",
      title: "Dental Implants",
      tagline: "Permanent Titanium Root Replacements & Prosthetic Rehabilitation",
      shortDescription: "The gold standard for permanent tooth replacement, restoring natural chewing function and preserving jawbone structure.",
      fullDescription: [
        "A dental implant is a biocompatible titanium fixture surgically positioned into the jawbone beneath your gumline, functioning as an artificial tooth root. Once osseointegrated, it provides a rock-solid foundation for single crowns, multi-unit bridges, or full-arch prostheses.",
        "Dr. N. B. Panda's certified implantology practice focuses on minimally invasive surgical techniques, precise prosthetic planning, and long-term functional stability to restore the confidence of a complete smile.",
      ],
      benefits: [
        "Looks, feels, and functions identical to a natural healthy tooth",
        "Prevents jawbone resorption and facial collapse following tooth loss",
        "No need to grind down adjacent healthy teeth as required with conventional bridges",
        "Lifetime longevity with proper oral hygiene and clinical maintenance",
      ],
      procedures: [
        "Pre-Implant 3D Assessment & Bone Density Evaluation",
        "Precision Titanium Implant Fixture Placement",
        "Bone Grafting and Ridge Preservation when indicated",
        "Custom Abutment Placement and Soft-Tissue Conditioning",
        "Implant-Supported Zirconia or Porcelain-Fused-to-Metal Crown Delivery",
      ],
      indications: [
        "Single or multiple missing teeth due to trauma or advanced decay",
        "Loose or ill-fitting removable dentures causing discomfort",
        "Desire for a permanent non-removable tooth replacement solution",
      ],
      faqs: [
        {
          question: "How long does a dental implant procedure take?",
          answer: "The implant placement itself typically takes 45 to 60 minutes under local anesthesia. Following placement, a healing period of 2 to 4 months allows osseointegration before the permanent crown is fitted.",
        },
        {
          question: "Is dental implant surgery painful?",
          answer: "Most patients report that having an implant placed involves less discomfort than having a tooth extracted. Mild soreness is easily managed with routine pain relief for 1 to 2 days.",
        },
      ],
      image: "/images/equipment/dental-chair-unit.jpg",
      iconName: "Target",
    },
    {
      id: "prosthodontics",
      slug: "prosthodontics",
      title: "Prosthodontics (Crowns, Bridges & Dentures)",
      tagline: "Fixed Ceramic Restorations, Partial & Complete Prostheses",
      shortDescription: "Restoring missing or compromised teeth with precision-milled crowns, fixed bridges, and comfortable partial and complete dentures.",
      fullDescription: [
        "Prosthodontics is dedicated to the functional and cosmetic reconstruction of lost oral tissues and broken-down dentition. At Satyabhama Dental Clinic, we utilize high-precision impression techniques and premium dental laboratories to craft durable, natural-looking dental prostheses.",
        "From individual monolithic zirconia crowns following root canal treatment to full arch complete dentures designed for geriatric comfort, our prosthetic solutions restore your joyful ability to eat, speak, and smile with ease.",
      ],
      benefits: [
        "Complete restoration of masticatory function and nutritional comfort",
        "Reinforces heavily filled or endodontically treated tooth crowns",
        "Prevents remaining teeth from shifting into edentulous spaces",
        "Re-establishes vertical facial dimension, smoothing perioral wrinkles",
      ],
      procedures: [
        "Monolithic Zirconia & CAD-CAM All-Ceramic Crowns",
        "Porcelain-Fused-to-Metal (PFM) Crowns and Multi-Unit Bridges",
        "Precision-Cast Partial Dentures with aesthetic clasps",
        "High-Impact Lucitone Complete Dentures",
        "Denture Relining, Repairs, and Occlusal Adjustments",
      ],
      indications: [
        "Teeth heavily damaged by decay, erosion, or post-root-canal weakness",
        "Gaps from missing teeth requiring bridge replacement",
        "Edentulous arches requiring stable complete or partial dentures",
      ],
      faqs: [
        {
          question: "What is the difference between a dental bridge and an implant?",
          answer: "A dental bridge anchors onto the adjacent natural teeth on either side of the gap, requiring them to receive crowns. An implant stands independently in the bone without altering adjacent teeth.",
        },
        {
          question: "How long do zirconia crowns last?",
          answer: "Zirconia crowns are exceptionally tough and chip-resistant. With good oral hygiene and routine checkups, they routinely last 15 years or longer.",
        },
      ],
      image: "/images/doctor/dr-n-b-panda-consultation.jpg",
      iconName: "Layers",
    },
    {
      id: "laser-dentistry",
      slug: "laser-dentistry",
      title: "Laser Dentistry",
      tagline: "Diode Laser Soft-Tissue Procedures & Accelerated Healing",
      shortDescription: "Minimally invasive diode laser treatments offering pinpoint precision, reduced bleeding, and accelerated tissue healing.",
      fullDescription: [
        "Laser dentistry represents one of the most significant clinical advancements in modern dental practice. Dr. N. B. Panda's specialized Diode Laser Certification enables our clinic to offer conservative soft-tissue therapies that replace traditional scalpels for many minor procedures.",
        "Laser energy selectively vaporizes bacterial pathogens, biostimulates cellular repair, coagulates blood vessels instantly, and drastically decreases post-operative pain and reliance on heavy sutures.",
      ],
      benefits: [
        "Minimal bleeding with instantaneous hemostasis and bactericidal action",
        "Virtually pain-free treatment often requiring lower anesthetic volume",
        "Significantly accelerated tissue re-epithelialization and healing",
        "Reduced risk of secondary infection and no post-operative suture removal",
      ],
      procedures: [
        "Gingival Re-Contouring & Crown Lengthening for Gummy Smiles",
        "Laser Frenectomy for tongue-tie or lip-tie correction",
        "Laser-Assisted Periodontal Pocket Disinfection",
        "Aphthous Ulcer & Canker Sore Pain Relieving Phototherapy",
        "Operculectomy around erupting wisdom teeth",
      ],
      indications: [
        "Excessive gum display ('gummy smile') requiring contouring",
        "Painful recurrent aphthous ulcers in the oral cavity",
        "High labial frenum attachment causing midline diastema",
        "Chronic periodontal pockets requiring bacterial decontamination",
      ],
      faqs: [
        {
          question: "Is laser dental treatment safe?",
          answer: "Yes, highly safe. Diode lasers operate within specific clinical wavelengths that target soft tissues without affecting underlying bone or tooth enamel. Specialized protective eyewear is worn during use.",
        },
        {
          question: "Will I need stitches after laser gum surgery?",
          answer: "In most soft-tissue laser procedures such as frenectomies or gingival reshaping, no stitches (sutures) are needed because the laser seals the capillaries immediately.",
        },
      ],
      image: "/images/clinic/dr-panda-operatory-suite.jpg",
      iconName: "Sun",
    },
    {
      id: "maxillofacial-prosthetics",
      slug: "maxillofacial-prosthetics",
      title: "Maxillofacial Prosthetics",
      tagline: "Specialized Rehabilitation of Oral & Craniofacial Deficiencies",
      shortDescription: "Specialized prostheses designed to rehabilitate defects caused by surgery, trauma, or congenital anomalies.",
      fullDescription: [
        "Maxillofacial prosthetics is an advanced dental subspecialty concerned with the rehabilitation of patients with congenital, developmental, or acquired defects of the maxilla, mandible, and surrounding facial structures.",
        "At Satyabhama Dental Clinic, we provide consultations and prosthetic solutions such as obturators, speech aids, and custom appliances that restore vital speech resonance, deglutition (swallowing), and facial aesthetics for patients recovering from oral resections or cleft palates.",
      ],
      benefits: [
        "Restores natural nasal-oral separation allowing normal swallowing and eating",
        "Improves vocal clarity by eliminating hypernasal speech leakage",
        "Provides psychological comfort and aesthetic restoration after trauma or surgery",
        "Collaborative multi-specialty care approach",
      ],
      procedures: [
        "Maxillary Obturator Fabrication (surgical, interim, and definitive)",
        "Speech Bulb and Palatal Lift Prostheses",
        "Pre-Surgical Orthopedic Guidance & Consultation",
        "Maintenance, Reline, and Hygiene Monitoring of Complex Prostheses",
      ],
      indications: [
        "Palatal defects or oncological post-surgical resection",
        "Congenital cleft palate speech deficiency",
        "Severe maxillary atrophy or traumatic tissue loss",
      ],
      faqs: [
        {
          question: "What is an obturator?",
          answer: "An obturator is a specialized dental prosthesis that closes an opening in the roof of the mouth (palate), restoring a barrier between the oral cavity and nasal cavity so you can eat and speak normally.",
        },
        {
          question: "How is an obturator kept clean?",
          answer: "Our team provides complete instructions on daily cleaning solutions, gentle brushing with non-abrasive cleansers, and periodic clinical checks to ensure healthy underlying mucosal tissues.",
        },
      ],
      image: "/images/clinic/clinic-achievements-board.jpg",
      iconName: "Shield",
    },
  ],

  facilities: [
    {
      id: "operatory",
      title: "State-of-the-Art Dental Operatory",
      category: "Treatment Suites",
      description: "Equipped with advanced multi-functional dental chair unit, shadowless LED clinical illuminators, digital intraoral radiographic screens, and high-vacuum evacuation systems.",
      image: "/images/treatment-room/dental-operatory.jpg",
    },
    {
      id: "consultation-suite",
      title: "Doctor Consultation & Diagnostic Suite",
      category: "Consultation",
      description: "Spacious private consultation office where Dr. N. B. Panda conducts in-depth patient reviews, demonstrates anatomic models, and designs personalized treatment roadmaps.",
      image: "/images/doctor/dr-n-b-panda-consultation.jpg",
    },
    {
      id: "reception",
      title: "Welcoming Reception & Patient Lounge",
      category: "Patient Comfort",
      description: "Serene, air-conditioned waiting environment featuring ergonomic seating, soothing freshwater aquarium, and informative dental health displays.",
      image: "/images/reception/clinic-reception.jpg",
    },
    {
      id: "clinic-entrance",
      title: "Clinic Gallery & Doctor Board",
      category: "Facility & Heritage",
      description: "Dedicated gallery highlighting our team of specialist doctors, clinical milestones since 1989, and official operating hours.",
      image: "/images/clinic/satyabhama-clinic-entrance.jpg",
    },
    {
      id: "exterior",
      title: "Saheed Nagar Commercial Center",
      category: "Facility & Heritage",
      description: "Conveniently situated on Plot B/6 in Saheed Nagar, accessible via main arterial roads with prominent clinical signage and stairwell access.",
      image: "/images/clinic/satyabhama-clinic-exterior.jpg",
    },
    {
      id: "sterilization",
      title: "Rigorous Hospital-Grade Sterilization",
      category: "Safety & Hygiene",
      description: "Multi-tiered autoclave sterilization protocols, sealed pouch instrument storage, and disposable barrier protection adhering to stringent bio-safety guidelines.",
      image: "/images/equipment/dental-chair-unit.jpg",
    },
  ],

  educationArticles: [
    {
      id: "oral-cancer-screening",
      slug: "oral-cancer-awareness-and-self-examination",
      title: "Oral Cancer Awareness, Warning Signs & Self-Examination Guide",
      category: "Preventive Health",
      readTime: "5 min read",
      author: "Dr. N. B. Panda",
      summary: "Understand the early clinical signs of oral cancer including persistent non-healing mouth ulcers, red or white patches, and a step-by-step monthly self-examination guide.",
      sources: [{ label: "NHS: Symptoms of mouth cancer", url: "https://www.nhs.uk/conditions/mouth-cancer/symptoms/" }],
      image: "/images/education/oral-cancer-guide.jpg",
      content: [
        "Oral cancer is among the most treatable malignancies when identified in its early stages. At Satyabhama Dental Clinic, routine soft-tissue screenings are an integral component of every dental examination.",
        "Warning Signs to Watch For: Persistent pain or numbness in the mouth; mouth ulcers that do not heal within 10 to 14 days; eroded areas of lips or oral mucosa; velvety white (leukoplakia) or red (erythroplakia) patches; spontaneous bleeding sores; and hard, raised crusts or lumps in the neck or cheeks.",
        "Monthly Self-Examination: Stand before a mirror under good lighting. 1) Examine upper gums and palate for color anomalies. 2) Check inner lips. 3) Inspect buccal mucosa (inner cheeks). 4) Check lower gums. 5) Tilt head back to inspect the hard and soft palate. 6) Say 'Ah' to examine the uvula and tonsillar pillars. 7) Gently hold your tongue with clean gauze to examine both the top surface and the lateral borders. 8) Lift the tongue to inspect the floor of the mouth.",
        "Important Clinical Advice: If you observe any lesion persisting beyond two weeks, schedule an immediate professional clinical examination with Dr. N. B. Panda.",
      ],
    },
    {
      id: "correct-brushing-technique",
      slug: "correct-brushing-techniques-for-life",
      title: "The Clinical Guide to Correct Tooth Brushing & Flossing",
      category: "Oral Hygiene",
      readTime: "4 min read",
      author: "Dr. N. B. Panda",
      summary: "Master the modified Bass brushing method, proper bristle angle, and daily flossing technique to eliminate plaque while protecting delicate gums from recession.",
      sources: [{ label: "American Dental Association: Brushing your teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/brushing-your-teeth/" }],
      image: "/images/education/dental-care-tips-frames.jpg",
      content: [
        "Brushing is part of daily preventive dental care. Use a soft-bristled toothbrush and fluoride toothpaste, taking care to reach the inside, outside and chewing surfaces of your teeth.",
        "The Modified Bass Technique: Place a soft-bristled toothbrush at a 45-degree angle toward the gumline where the tooth meets the gum tissue. Use gentle, vibratory circular motions for several seconds per group of two teeth, followed by a gentle sweep away from the gums.",
        "Timing and Frequency: Brush twice daily—once after breakfast and once before retiring to bed at night—spending a full two minutes each time. Avoid aggressive back-and-forth sawing motions, which erode enamel and cause gum recession.",
        "Don't Skip Flossing: A toothbrush cannot reach every space between teeth. Clean between your teeth daily and ask your dentist to demonstrate a suitable flossing or interdental cleaning technique.",
      ],
    },
    {
      id: "tooth-sensitivity",
      slug: "understanding-and-treating-tooth-sensitivity",
      title: "Tooth Sensitivity: Causes, Triggers & Long-Term Solutions",
      category: "Restorative Dentistry",
      readTime: "4 min read",
      author: "Dr. N. B. Panda",
      summary: "Discover why hot, cold, or sweet foods cause sharp dental twinges, how exposed dentinal tubules trigger discomfort, and clinical treatment options.",
      sources: [{ label: "American Dental Association: Sensitive teeth", url: "https://www.mouthhealthy.org/all-topics-a-z/sensitive-teeth/" }],
      image: "/images/education/dental-care-tips-frames.jpg",
      content: [
        "A sudden, sharp jolt of pain when enjoying an ice cream or hot cup of tea is a classic indicator of dentin hypersensitivity. Dentin contains thousands of microscopic tubules leading directly to the tooth's nerve center.",
        "Common Causes: Enamel abrasion from hard toothbrushes; acid erosion from carbonated drinks or gastroesophageal reflux; localized gum recession exposing cementum; clenching or grinding (bruxism); and micro-cracks in teeth.",
        "Clinical Interventions: At Satyabhama Dental Clinic, we utilize desensitizing agents, fluoride iontophoresis, diode laser tubule occlusion, and protective composite bonding to seal exposed root surfaces and restore pain-free living.",
      ],
    },
    {
      id: "root-canal-preservation",
      slug: "why-preserving-your-natural-tooth-matters",
      title: "Why Preserving Your Natural Tooth With Root Canal Therapy Matters",
      category: "Endodontics",
      readTime: "5 min read",
      author: "Dr. N. B. Panda",
      summary: "Understanding the physiological benefits of preserving your natural tooth roots over premature extractions, and debunking common root canal myths.",
      sources: [{ label: "American Association of Endodontists: Root canal treatment", url: "https://www.aae.org/patients/root-canal-treatment/" }],
      image: "/images/treatment-room/dental-operatory.jpg",
      content: [
        "There is no artificial substitute that completely replicates the delicate periodontal ligament proprioception of a natural tooth root. Root canal therapy allows you to retain this natural sensory feedback.",
        "When an infected tooth is pulled rather than treated endodontically, the surrounding bone begins to resorb and adjacent teeth gradually tilt into the void, causing bite misalignment.",
        "Root canal treatment removes inflamed or infected pulp, cleans the canals and seals the space. Your dentist will assess whether the tooth can be saved and explain the treatment plan; the number of visits and long-term outcome depend on your individual case.",
      ],
    },
  ],

  certificates: [
    {
      id: "scb-medical-college",
      title: "SCB Medical College Dental Wing, Cuttack",
      subtitle: "Academic Foundation & Historic Dental Heritage",
      description: "Framed citation recognizing Dr. Nagendra Behari Panda's institutional association with the historic Dental Wing of SCB Medical College, established in 1944.",
      image: "/images/certificates/scb-medical-college.jpg",
      type: "Academic Credential",
    },
    {
      id: "idea-2022",
      title: "International Dental Education Assembly (IDEA 2022)",
      subtitle: "Moderator & Academic Contribution",
      description: "Plaque awarded to Dr. Nagendra Behari Panda as Session Moderator recognizing his contribution to dental education at IDEA conclave on 8th May 2022.",
      image: "/images/certificates/idea-2022-award.jpg",
      type: "Plaque & Award",
    },
    {
      id: "famdent-orthodontics",
      title: "FAMDENT Inter-Disciplinary Orthodontics",
      subtitle: "Advanced Clinical Orthodontics Certification",
      description: "Certificate of Attendance awarded to Dr. N. B. Panda for full-day workshop on Inter-Disciplinary Orthodontics, conducted by Dr. Akshay Rathi at Bhubaneswar.",
      image: "/images/certificates/famdent-orthodontics-certificate.jpg",
      type: "Continuing Education",
    },
    {
      id: "dr-reddys-mission",
      title: "Dr. Reddy's 'My Mission is to Spread Smiles'",
      subtitle: "Clinical Dedication & Public Oral Health Citation",
      description: "Public interest citation honouring Dr. N. B. Panda's commitment to community dental health and patient smiles.",
      image: "/images/certificates/dr-reddys-mission-smiles.jpg",
      type: "Honorary Citation",
    },
    {
      id: "guinness-sun-pharma-2022",
      title: "Guinness World Records Official Attempt",
      subtitle: "Sun Pharma Record Participation, Mumbai · 2022",
      description: "Participation certificate issued by Sun Pharmaceutical Industries Ltd. for the Guinness World Records attempt for the largest online video album of people declaring support, held in Mumbai on 31 August 2022.",
      image: "/images/certificates/guinness-sun-pharma-2022.png",
      type: "Participation Certificate",
    },
    {
      id: "dentsply-ida-laser-2012",
      title: "Laser Applications in Dentistry & Retreatement Endodontics",
      subtitle: "Dentsply Academy & IDA Odisha · 2012",
      description: "Certificate recognizing Dr. Nagendra Bihari Panda's attendance at a lecture with hands-on training in laser applications in dentistry and retreatment endodontics. Awarded 6 CDE points in Bhubaneswar on 30 August 2012.",
      image: "/images/certificates/dentsply-ida-laser-2012.png",
      type: "Continuing Dental Education",
    },
    {
      id: "mind-body-medicine-2014",
      title: "30th National Conference on Mind-Body Medicine",
      subtitle: "Certificate of Participation · Mount Abu · 2014",
      description: "Certificate recognizing Dr. Nagendra Behari Panda's participation as a delegate or speaker at the 30th National Conference on Mind-Body Medicine, held at Gyan Sarovar, Mount Abu, from 1 to 4 August 2014.",
      image: "/images/certificates/mind-body-medicine-2014.png",
      type: "Conference Participation",
    },
  ],

  testimonials: [
    {
      id: "test-1",
      patientName: "Bijay K. Mohapatra",
      location: "Saheed Nagar, Bhubaneswar",
      treatment: "Root Canal Treatment & Ceramic Crown",
      date: "October 2024",
      comment: "Dr. N. B. Panda has been our family dentist for over 20 years. When I suffered acute pain from a lower molar, he performed the root canal with zero pain. The clinic is clean, well-maintained, and very gentle with patients.",
      rating: 5,
    },
    {
      id: "test-2",
      patientName: "Rashmi Rekha Rout",
      location: "Jayadev Vihar, Bhubaneswar",
      treatment: "Smile Enhancement & Teeth Whitening",
      date: "December 2024",
      comment: "I visited Satyabhama Dental Clinic for smile makeover before my wedding. Dr. Panda's cosmetic consultation was thorough, without pushing unnecessary procedures. The whitening and bonding result is radiant and completely natural.",
      rating: 5,
    },
    {
      id: "test-3",
      patientName: "Pradeep C. Nayak",
      location: "Cuttack Road, Bhubaneswar",
      treatment: "Dental Implant & Prosthodontic Bridge",
      date: "January 2025",
      comment: "Outstanding experience. The clinic's decades of service show in Dr. Panda's calm confidence and meticulous attention to detail. Chewing is effortless again. Highly recommended in Bhubaneswar.",
      rating: 5,
    },
    {
      id: "test-4",
      patientName: "Ananya Mishra",
      location: "Khandagiri, Bhubaneswar",
      treatment: "Orthodontic Appliance & Consultation",
      date: "March 2025",
      comment: "Very helpful and welcoming atmosphere. The reception and consultation room are spacious, and Dr. Panda explains the entire treatment course clearly before starting.",
      rating: 5,
    },
  ],
};
