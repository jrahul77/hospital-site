import type { CmsContent } from "./types";

export const BRAND_LOGO_TEXT =
  process.env.NEXT_PUBLIC_LOGO_TEXT?.trim() || "ThemeStacker Hospital";

export const FOOTER_CREDITS =
  process.env.NEXT_PUBLIC_FOOTER_CREDITS?.trim() || "Copyright ThemeStacker";

export const APP_CONFIG = {
  slug: "hospital",
  brand: BRAND_LOGO_TEXT,
  footerCredits: FOOTER_CREDITS,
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
    "label": "Book Specialist Outpatient Appointment"
  },
  {
    "value": "health_package",
    "label": "Preventive Health Screening Panel"
  },
  {
    "value": "diagnostics",
    "label": "Pathology / Radiology Booking"
  },
  {
    "value": "tele_consult",
    "label": "Telehealth / Video Consultation"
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
    "placeholder": "e.g., Tomorrow Morning / Dec 12"
  }
],
  workflowSteps: [
  {
    "step": "01",
    "title": "Choose Specialist or Service",
    "desc": "Browse live clinical departments, board-certified specialists, and diagnostic modalities."
  },
  {
    "step": "02",
    "title": "Instant Desk Confirmation",
    "desc": "Your appointment request lands directly in our Hospital Admin Panel for rapid slot confirmation."
  },
  {
    "step": "03",
    "title": "Unified Clinical Consultation",
    "desc": "Outpatient visits, lab orders, radiology scans, and e-prescriptions connect under one HIPAA-compliant EHR."
  },
  {
    "step": "04",
    "title": "Digital Reports & Follow-Up",
    "desc": "Receive SMS/voice reminders, diagnostic reports, and clear itemized discharge summaries."
  }
],
} as const;

export const DEFAULT_CMS: CmsContent = {
  "site_name": BRAND_LOGO_TEXT,
  "tagline": "Multi-Specialty Hospital & Unified Clinical Care ERP",
  "logo_text": BRAND_LOGO_TEXT,
  "announcement_bar": "24\u00d77 Emergency, ICU & Trauma Care Active \u2022 Book Specialist Outpatient & Telehealth Visits Online",
  "announcement_active": true,
  "hero_badge": "Joint Commission Accredited \u2022 HIPAA-Compliant EHR",
  "hero_title": "Compassionate Multi-Specialty Care Backed by Real-Time Clinical Intelligence",
  "hero_subtitle": `Find board-certified MD/DO specialists across departments, explore CAP-accredited laboratory and radiology diagnostics, check medical center campuses, and book care inquiries \u2014 powered directly by ${BRAND_LOGO_TEXT} ERP.`,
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
  "features_section_subtitle": "Seamless coordination from outpatient registration and diagnostics to inpatient units, pharmacy, and discharge.",
  "features_json": [
    {
      "title": "Multi-Specialty Outpatient Care",
      "description": "Scheduled physician time slots, digital prescriptions, and unified SMS/voice/telehealth follow-ups.",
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
  "showcase_subtitle": `Synced directly with our ${BRAND_LOGO_TEXT} Laravel ERP \u2014 browse active departments, specialist clinicians, medical services, and diagnostic exams.`,
  "testimonials_json": [
    {
      "name": "Robert Callahan",
      "role": "Cardiology Patient",
      "organization": "Outpatient & Diagnostics",
      "quote": "From booking my specialist slot to getting lab reports and follow-up SMS reminders, everything was calm and effortless.",
      "rating": 5
    },
    {
      "name": "Dr. Megan Sorensen, MD",
      "role": "Senior Attending Physician",
      "organization": "Internal Medicine",
      "quote": `Having patient histories, lab results, and radiology orders unified in ${BRAND_LOGO_TEXT} lets us focus completely on clinical outcomes.`,
      "rating": 5
    },
    {
      "name": "Rebecca Torres",
      "role": "Family Caregiver",
      "organization": "Inpatient Surgical Wing",
      "quote": "Transparent itemized billing, attentive nursing staff, and clear daily updates gave our family tremendous reassurance.",
      "rating": 5
    }
  ],
  "faq_json": [
    {
      "question": "Are the doctors, departments, and diagnostic tests listed live?",
      "answer": `Yes. Our directory of board-certified physicians, clinical departments, medical services, lab tests, radiology exams, and campuses is fetched live from ${BRAND_LOGO_TEXT} ERP.`
    },
    {
      "question": "How do I request an appointment or second opinion?",
      "answer": "Fill out the Contact & Appointment Inquiry form on our Contact page; our patient access team sees it immediately in the Hospital Admin Panel and confirms your slot."
    },
    {
      "question": "Do you offer emergency care and ambulance support?",
      "answer": "Yes, our Emergency & Trauma wing operates 24\u00d77. For immediate life-threatening emergencies, please dial 911 or visit the nearest Emergency Department immediately."
    },
    {
      "question": "Are my medical inquiries kept private?",
      "answer": "Yes. All patient inquiries and clinical records are protected under strict HIPAA and CCPA healthcare privacy standards."
    }
  ],
  "cta_banner_title": "Need Specialist Guidance or a Preventive Screening?",
  "cta_banner_subtitle": "Reach our Patient Care Desk to schedule an outpatient visit, preventive health panel, or telehealth consultation.",
  "cta_banner_button_text": "Reach Patient Care Desk",
  "cta_banner_button_link": "/contact",
  "about_title": `About ${BRAND_LOGO_TEXT}`,
  "about_subtitle": "Delivering ethical, evidence-based healthcare supported by unified clinical technology.",
  "about_story": `${BRAND_LOGO_TEXT} brings together board-certified MD/DO specialists, compassionate nursing teams, modern diagnostics, and unified clinical communications under one roof. Powered by our comprehensive HIPAA-compliant Hospital Management ERP, every department \u2014 from outpatient appointments and pathology labs to radiology, pharmacy, and inpatient care \u2014 works in seamless harmony for better patient outcomes.`,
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
      "name": "Dr. Steven Harrison, MD, FACC",
      "role": "Medical Director",
      "bio": "22 years in internal medicine, Joint Commission quality accreditation, and clinical governance."
    },
    {
      "name": "Dr. Claire Holloway, MD, FACS",
      "role": "Chief of Surgery & Critical Care",
      "bio": "Leads minimally invasive surgical programs and 24\u00d77 ICU protocols."
    },
    {
      "name": "Daniel Cooper, MHA",
      "role": "Chief Hospital Administrator",
      "bio": "Oversees multi-campus hospital operations, patient services, and HIPAA-compliant EHR systems."
    }
  ],
  "contact_email": "care@thrumble-hospital.org",
  "contact_phone": "+1 (206) 555-0180",
  "contact_address": "1400 Madison Street, Suite 200, Seattle, WA 98104",
  "business_hours": "Emergency: 24\u00d77 | Outpatient: Mon \u2013 Sat, 7:30 AM \u2013 7:00 PM PST",
  "map_embed_url": "",
  "privacy_policy_content": `## 1. Healthcare & Inquiry Information Collected\nWhen you submit an appointment request, feedback, or general inquiry through ${BRAND_LOGO_TEXT}, we collect your name, contact details, preferred department or physician, and non-emergency health inquiry notes.\n\n## 2. HIPAA & CCPA Compliance\nProtected Health Information (PHI) is handled strictly in accordance with the Health Insurance Portability and Accountability Act (HIPAA) and applicable state privacy laws including the California Consumer Privacy Act (CCPA). Your data is used to schedule consultations, coordinate diagnostics, respond to inquiries, and deliver clinical care.\n\n## 3. Security of Electronic Health Records\nMedical histories, e-prescriptions, lab results, and radiology reports are protected by end-to-end encryption, role-based clinical permissions, and audit logging.\n\n## 4. Non-Disclosure\nWe never sell patient data. Health information is disclosed only to treating clinicians, CAP-accredited diagnostic partners, health insurers (when authorized by you), or as mandated by U.S. federal and state public health law.\n\n## 5. Patient Rights\nTo request your Notice of Privacy Practices, update your contact information, or obtain copies of your medical records, contact our Privacy & Medical Records Officer at care@thrumble-hospital.org.`,
  "terms_of_service_content": `## 1. Not a Substitute for Emergency Care\nThis website and its inquiry forms are intended for general medical center information and non-emergency appointment requests. In a medical emergency, dial 911 or visit the nearest Emergency Department immediately.\n\n## 2. Physician Availability & Schedules\nSpecialist directories, outpatient hours, and service catalogs reflect live EHR listings and may occasionally adjust due to emergency procedures or clinical rounds.\n\n## 3. Billing, Insurance & Good Faith Estimates\nFinal diagnostic, outpatient, and inpatient charges are governed by our published chargemaster, your health insurance benefit terms, and the federal No Surprises Act Good Faith Estimate guidelines.\n\n## 4. Intellectual Property\nAll clinical articles, branding, and portal materials belong to ${BRAND_LOGO_TEXT}.\n\n## 5. Governing Law\nThese terms are governed by the laws of the State of Washington and applicable U.S. federal healthcare regulations, under the jurisdiction of courts in King County, Washington.`,
  "footer_description": `Multi-specialty hospital & unified clinical care network powered by ${BRAND_LOGO_TEXT} ERP.`,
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
      "name": "Dr. Steven Harrison, MD",
      "department": "Cardiology & Interventional Heart Care",
      "profile": "MD, FACC (Board-Certified Cardiology) \u2022 22 Yrs \u2022 $225 Consult",
      "email": "s.harrison@thrumble-hospital.org",
      "phone": "+1 (206) 555-0181"
    },
    {
      "id": 2,
      "name": "Dr. Claire Holloway, MD",
      "department": "Orthopedics & Joint Replacement",
      "profile": "MD, FAAOS (Orthopedic Surgery) \u2022 17 Yrs \u2022 $250 Consult",
      "email": "c.holloway@thrumble-hospital.org",
      "phone": "+1 (206) 555-0182"
    },
    {
      "id": 3,
      "name": "Dr. Samuel Kwon, DO",
      "department": "Neurology & Stroke Center",
      "profile": "DO, FAAN (Board-Certified Neurology) \u2022 15 Yrs \u2022 $240 Consult",
      "email": "s.kwon@thrumble-hospital.org",
      "phone": "+1 (206) 555-0183"
    },
    {
      "id": 4,
      "name": "Dr. Elena Martinez, MD",
      "department": "Pediatrics & Neonatology (NICU)",
      "profile": "MD, FAAP (Board-Certified Pediatrics) \u2022 14 Yrs \u2022 $150 Consult",
      "email": "e.martinez@thrumble-hospital.org",
      "phone": "+1 (206) 555-0184"
    }
  ],
  "services": [
    {
      "id": 1,
      "title": "Executive Preventive Health Panel ($695)",
      "description": "65+ blood biomarkers, lipid & thyroid panel, ECG, ultrasound, and board-certified physician review."
    },
    {
      "id": 2,
      "title": "Comprehensive Cardiac & Metabolic Screening ($395)",
      "description": "Fasting lipid profile, HbA1c, high-sensitivity CRP, resting ECG, and preventive cardiology consult."
    },
    {
      "id": 3,
      "title": "Telehealth & Video Follow-Ups ($150)",
      "description": "Consult your specialist remotely via HIPAA-compliant video with synced e-prescriptions."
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
      "name": "Seattle First Hill Medical Center",
      "address": "1400 Madison Street, Seattle, WA 98104",
      "phone": "+1 (206) 555-0180",
      "active": true
    },
    {
      "id": 2,
      "name": "Bellevue Eastside Outpatient & Diagnostics",
      "address": "10500 NE 8th Street, Bellevue, WA 98004",
      "phone": "+1 (425) 555-0190",
      "active": true
    }
  ]
};
