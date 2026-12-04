import type { CmsContent } from "./types";

export const APP_CONFIG = {
  slug: "hospital",
  brand: "thrumble.hospital",
  defaultApiUrl: "http://127.0.0.1:8005",
  frontendPort: 3005,
  navShowcaseLabel: "Doctors & Specialties",
  theme: {
  "heroBg": "from-[#F2F9F7] via-[#F7FCFA] to-[#FFFFFF]",
  "accentBg": "bg-[#0D5C56] hover:bg-[#094540] text-white",
  "accentText": "text-[#0D5C56]",
  "accentSoft": "bg-[#E6F4F0] text-[#0D5C56] border-[#D5E8E3]",
  "badgeDark": "bg-[#E6F4F0] text-[#0D5C56] border-[#D5E8E3]",
  "surfaceTint": "bg-[#F2F9F7]",
  "primaryHex": "#0D5C56",
  "accentHex": "#0284C7"
},
  inquiryTypes: [
  {
    "value": "opd_appointment",
    "label": "Book Specialist OPD Appointment"
  },
  {
    "value": "health_package",
    "label": "Preventive Health Checkup Package"
  },
  {
    "value": "diagnostics",
    "label": "Pathology / Radiology Booking"
  },
  {
    "value": "tele_consult",
    "label": "Video / Tele-Consultation"
  },
  {
    "value": "general",
    "label": "Patient Care & General Inquiry"
  }
],
  extraFields: [
  {
    "key": "preferred_department",
    "label": "Clinical Department / Specialist",
    "placeholder": "e.g., Cardiology / Orthopedics / Pediatrics"
  },
  {
    "key": "preferred_date",
    "label": "Preferred Appointment Date",
    "placeholder": "e.g., Tomorrow Morning / 12 Dec"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Choose Specialist or Service",
    "desc": "Browse live clinical departments, specialist doctors, and diagnostic modalities."
  },
  {
    "step": "02",
    "title": "Instant Desk Confirmation",
    "desc": "Your appointment request lands directly in our Hospital Admin Panel for rapid slot confirmation."
  },
  {
    "step": "03",
    "title": "Unified Clinical Consultation",
    "desc": "OPD visits, lab orders, radiology scans, and e-prescriptions connect under one patient record."
  },
  {
    "step": "04",
    "title": "Digital Reports & Follow-Up",
    "desc": "Receive SMS/voice reminders, diagnostic reports, and clear itemized discharge summaries."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": "thrumble.hospital",
  "tagline": "Multi-Specialty Hospital & Unified Clinical Care ERP",
  "logo_text": "thrumble.hospital",
  "announcement_bar": "24\u00d77 Emergency, ICU & Trauma Care Active \u2022 Book Specialist OPD & Tele-Consultations Online",
  "announcement_active": true,
  "hero_badge": "NABH-Grade Clinical Care \u2022 Live Hospital ERP",
  "hero_title": "Compassionate Multi-Specialty Care Backed by Real-Time Clinical Intelligence",
  "hero_subtitle": "Find specialist doctors across departments, explore NABL-grade laboratory and radiology diagnostics, check hospital branches, and book care inquiries \u2014 powered directly by thrumble.hospital ERP.",
  "hero_cta_text": "Book Appointment / Inquiry",
  "hero_cta_link": "/contact",
  "hero_secondary_cta_text": "Find a Specialist Doctor",
  "hero_secondary_cta_link": "#erp-showcase",
  "hero_image_url": "",
  "stats_json": [
    {
      "label": "Specialist Doctors",
      "value": "85",
      "suffix": "+"
    },
    {
      "label": "Clinical Departments",
      "value": "24",
      "suffix": ""
    },
    {
      "label": "Patients Cared Annually",
      "value": "120K",
      "suffix": "+"
    },
    {
      "label": "Emergency Readiness",
      "value": "24\u00d77",
      "suffix": ""
    }
  ],
  "features_section_title": "Integrated Care Across Every Clinical Touchpoint",
  "features_section_subtitle": "Seamless coordination from OPD registration and diagnostics to inpatient wards, pharmacy, and discharge.",
  "features_json": [
    {
      "title": "Multi-Specialty OPD & Consults",
      "description": "Scheduled doctor time slots, digital prescriptions, and unified SMS/voice/video follow-ups.",
      "icon": "stethoscope",
      "badge": "Outpatient"
    },
    {
      "title": "24\u00d77 Emergency & ICU Wards",
      "description": "Real-time bed management across ICU, HDU, private suites, and general inpatient wards.",
      "icon": "heart-pulse",
      "badge": "Critical Care"
    },
    {
      "title": "Pathology & Lab Diagnostics",
      "description": "Rapid automated lab testing with structured reference ranges and digital diagnostic reports.",
      "icon": "microscope",
      "badge": "Pathology"
    },
    {
      "title": "Advanced Radiology Imaging",
      "description": "MRI, CT, Ultrasound, and Digital X-Ray modalities with fast specialist reporting.",
      "icon": "scan-line",
      "badge": "Imaging"
    },
    {
      "title": "In-House 24\u00d77 Pharmacy",
      "description": "Direct prescription-to-pharmacy fulfillment ensuring genuine medicines and zero wait friction.",
      "icon": "pill",
      "badge": "Pharmacy"
    },
    {
      "title": "Multi-Branch Network",
      "description": "Connected hospital branches sharing unified patient medical histories and transparent billing.",
      "icon": "building",
      "badge": "Connected"
    }
  ],
  "showcase_title": "Specialist Doctors, Clinical Departments & Diagnostics",
  "showcase_subtitle": "Synced directly with our thrumble.hospital Laravel ERP \u2014 browse active departments, specialist clinicians, medical services, and diagnostic exams.",
  "testimonials_json": [
    {
      "name": "Harishankar Nair",
      "role": "Cardiology Patient",
      "organization": "OPD & Diagnostics",
      "quote": "From booking my specialist slot to getting lab reports and follow-up SMS reminders, everything was calm and effortless.",
      "rating": 5
    },
    {
      "name": "Dr. Farida Siddiqui",
      "role": "Senior Consultant",
      "organization": "Internal Medicine",
      "quote": "Having patient histories, lab results, and radiology orders unified in thrumble.hospital lets us focus completely on clinical outcomes.",
      "rating": 5
    },
    {
      "name": "Shalini Verma",
      "role": "Caregiver",
      "organization": "Inpatient Surgical Wing",
      "quote": "Transparent itemized billing, attentive nursing staff, and clear daily updates gave our family tremendous reassurance.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the doctors, departments, and diagnostic tests listed live?",
      "answer": "Yes. Our directory of doctors, clinical departments, medical services, lab tests, radiology exams, and branches is fetched live from thrumble.hospital ERP."
    },
    {
      "question": "How do I request an appointment or second opinion?",
      "answer": "Fill out the Contact & Appointment Inquiry form on our Contact page; our front-desk team sees it immediately in the Hospital Admin Panel and confirms your slot."
    },
    {
      "question": "Do you offer emergency care and ambulance support?",
      "answer": "Yes, our Emergency & Trauma wing operates 24\u00d77. For immediate life-threatening emergencies, please call our Emergency Hotline directly."
    },
    {
      "question": "Are my medical inquiries kept private?",
      "answer": "Yes. All patient inquiries and clinical data are protected under strict healthcare confidentiality protocols."
    }
  ],
  "cta_banner_title": "Need Specialist Guidance or a Preventive Checkup?",
  "cta_banner_subtitle": "Reach our Patient Care Desk to schedule an OPD visit, health package, or tele-consultation.",
  "cta_banner_button_text": "Reach Patient Care Desk",
  "cta_banner_button_link": "/contact",
  "about_title": "About thrumble.hospital",
  "about_subtitle": "Delivering ethical, evidence-based healthcare supported by unified clinical technology.",
  "about_story": "thrumble.hospital brings together experienced specialists, compassionate nursing teams, modern diagnostics, and unified clinical communications under one roof. Powered by our comprehensive Hospital Management ERP, every department \u2014 from OPD appointments and pathology labs to radiology, pharmacy, and inpatient care \u2014 works in seamless harmony for better patient outcomes.",
  "mission": "To provide accessible, high-quality, patient-first medical care anchored in clinical excellence and transparent communication.",
  "vision": "To lead as a benchmark community hospital network where connected healthcare technology elevates healing and human dignity.",
  "values_json": [
    {
      "title": "Patient Safety First",
      "description": "Rigorous infection control, verified medication workflows, and continuous clinical monitoring."
    },
    {
      "title": "Empathy & Dignity",
      "description": "Respectful communication with every patient and caregiver at every step of care."
    },
    {
      "title": "Transparent Ethics",
      "description": "Clear treatment estimates, itemized bills, and evidence-based medical recommendations."
    }
  ],
  "team_json": [
    {
      "name": "Dr. Madhavan Krishnan, MD",
      "role": "Medical Director",
      "bio": "22 years in internal medicine, hospital quality accreditation, and clinical governance."
    },
    {
      "name": "Dr. Ayesha Qureshi, MS",
      "role": "Chief of Surgery & Critical Care",
      "bio": "Leads minimally invasive surgical programs and 24\u00d77 ICU protocols."
    },
    {
      "name": "Suresh Menon",
      "role": "Chief Hospital Administrator",
      "bio": "Oversees multi-branch hospital operations, patient services, and clinical ERP systems."
    }
  ],
  "contact_email": "care@thrumble-hospital.org",
  "contact_phone": "+91 44 4900 1080",
  "contact_address": "14 Health Avenue, Anna Nagar East, Chennai, Tamil Nadu 600102",
  "business_hours": "Emergency: 24\u00d77 | OPD: Mon \u2013 Sat, 8:00 AM \u2013 8:00 PM IST",
  "map_embed_url": "",
  "privacy_policy_content": "## 1. Healthcare & Inquiry Information Collected\nWhen you submit an appointment request, feedback, or general inquiry through thrumble.hospital, we collect your name, contact details, preferred department or doctor, and non-emergency health inquiry notes.\n\n## 2. Clinical Confidentiality & Usage\nYour data is used strictly to schedule consultations, coordinate diagnostic services, respond to patient inquiries via our hospital admin desk, and deliver clinical care.\n\n## 3. Security of Electronic Medical Records\nMedical histories, prescriptions, lab results, and radiology reports are protected by strict role-based clinical permissions and audit logging.\n\n## 4. Non-Disclosure\nWe never sell patient data. Health information is disclosed only to treating clinicians, accredited diagnostic partners, insurers (when authorized by you), or as mandated by public health law.\n\n## 5. Patient Rights\nTo update your contact information or inquire about your medical records, contact our Medical Records Officer at care@thrumble-hospital.org.",
  "terms_of_service_content": "## 1. Not a Substitute for Emergency Care\nThis website and its inquiry forms are intended for general hospital information and non-emergency appointment requests. In a medical emergency, call our emergency hotline or visit the nearest Emergency Department immediately.\n\n## 2. Doctor Availability & Schedules\nSpecialist directories, OPD timings, and service catalogs reflect live ERP listings and may occasionally adjust due to emergency surgeries or clinical rounds.\n\n## 3. Billing & Service Estimates\nFinal diagnostic, OPD, and inpatient charges are governed by the hospital's official tariff schedule and clinical requirements determined by your treating physician.\n\n## 4. Intellectual Property\nAll clinical articles, branding, and portal materials belong to thrumble.hospital.\n\n## 5. Governing Law\nThese terms are governed by the laws of India, under the jurisdiction of courts in Chennai, Tamil Nadu.",
  "footer_description": "Multi-specialty hospital & unified clinical care network powered by thrumble.hospital ERP.",
  "social_links_json": {
    "linkedin": "https://linkedin.com/company/hospital-erp",
    "twitter": "https://x.com/hospital_erp",
    "instagram": "https://instagram.com/hospital.erp"
  },
  "primary_color": "#0F766E",
  "accent_color": "#0284C7"
};

export const FALLBACK_ERP: Record<string, any> = {
  "domain": "hospital",
  "stats": {
    "departments_count": 24,
    "doctors_count": 88,
    "services_count": 42,
    "beds_count": 260,
    "branches_count": 4,
    "appointments_count": 14800
  },
  "departments": [
    {
      "id": 1,
      "name": "Cardiology & Interventional Heart Care",
      "description": "24\u00d77 Cath Lab, ECG/Echo diagnostics, and preventive cardiac wellness."
    },
    {
      "id": 2,
      "name": "Orthopedics & Joint Replacement",
      "description": "Arthroscopy, sports injury rehab, and computer-navigated joint care."
    },
    {
      "id": 3,
      "name": "Neurology & Stroke Center",
      "description": "Dedicated neuro-ICU, EEG/EMG diagnostics, and acute stroke response."
    },
    {
      "id": 4,
      "name": "Pediatrics & Neonatology (NICU)",
      "description": "Comprehensive newborn intensive care, immunization, and child nutrition."
    },
    {
      "id": 5,
      "name": "Internal Medicine & Diabetology",
      "description": "Chronic disease management, preventive checkups, and fever clinics."
    },
    {
      "id": 6,
      "name": "Obstetrics, Gynecology & Maternity",
      "description": "High-risk pregnancy care, modern birthing suites, and women's wellness."
    }
  ],
  "doctors": [
    {
      "id": 1,
      "name": "Dr. Madhavan Krishnan",
      "department": "Cardiology & Interventional Heart Care",
      "profile": "MD, DM (Cardiology) \u2022 22 Yrs Experience",
      "email": "m.krishnan@thrumble-hospital.org",
      "phone": "+91 44 4900 1081"
    },
    {
      "id": 2,
      "name": "Dr. Ayesha Qureshi",
      "department": "Orthopedics & Joint Replacement",
      "profile": "MS (Ortho), Fellowship Joint Arthroplasty \u2022 17 Yrs",
      "email": "a.qureshi@thrumble-hospital.org",
      "phone": "+91 44 4900 1082"
    },
    {
      "id": 3,
      "name": "Dr. Raghavendra Rao",
      "department": "Neurology & Stroke Center",
      "profile": "MD, DM (Neurology) \u2022 15 Yrs Experience",
      "email": "r.rao@thrumble-hospital.org",
      "phone": "+91 44 4900 1083"
    },
    {
      "id": 4,
      "name": "Dr. Meera Sundaram",
      "department": "Pediatrics & Neonatology (NICU)",
      "profile": "MD (Pediatrics), IAP Fellow \u2022 14 Yrs Experience",
      "email": "m.sundaram@thrumble-hospital.org",
      "phone": "+91 44 4900 1084"
    }
  ],
  "services": [
    {
      "id": 1,
      "title": "Executive Full-Body Preventive Checkup",
      "description": "65+ blood biomarkers, lipid & thyroid panel, ECG, ultrasound, and physician review."
    },
    {
      "id": 2,
      "title": "24\u00d77 Trauma & Cardiac Emergency",
      "description": "Rapid triage bay, ACLS ambulances, and immediate specialist mobilization."
    },
    {
      "id": 3,
      "title": "Tele-Consultation & Video Follow-Ups",
      "description": "Consult your hospital specialist remotely with synced digital prescriptions."
    }
  ],
  "radiology_exams": [
    {
      "id": 1,
      "name": "3-Tesla MRI Brain & Spine",
      "modality": "MRI",
      "active": true
    },
    {
      "id": 2,
      "name": "128-Slice Cardiac CT Angiogram",
      "modality": "CT Scan",
      "active": true
    },
    {
      "id": 3,
      "name": "High-Resolution Doppler Ultrasound",
      "modality": "Ultrasound",
      "active": true
    },
    {
      "id": 4,
      "name": "Digital Chest & Orthopedic X-Ray",
      "modality": "X-Ray",
      "active": true
    }
  ],
  "branches": [
    {
      "id": 1,
      "name": "Anna Nagar Main Tertiary Hospital",
      "address": "14 Health Avenue, Anna Nagar East, Chennai",
      "phone": "+91 44 4900 1080",
      "active": true
    },
    {
      "id": 2,
      "name": "OMR Specialty Clinic & Diagnostics",
      "address": "IT Expressway, Sholinganallur, Chennai",
      "phone": "+91 44 4900 1090",
      "active": true
    }
  ]
};
