import {
  Doctor,
  Department,
  HealthPackage,
  LabTest,
  PatientReport,
  HospitalBranch,
  PharmaProduct,
  BlogPost,
  Testimonial,
  HospitalStat,
  FaqItem
} from '../types';

export const HOSPITAL_STATS: HospitalStat[] = [
  { label: 'Years of Excellence', value: 25, suffix: '+' },
  { label: 'Specialist Doctors', value: 150, suffix: '+' },
  { label: 'Surgeries Completed', value: 50000, suffix: '+' },
  { label: 'Patient Satisfaction', value: 99.4, suffix: '%' },
  { label: '24/7 ICU & Trauma Beds', value: 120, suffix: '+' },
  { label: 'Diagnostic Labs', value: 15, suffix: '+' }
];

export const DEPARTMENTS: Department[] = [
  {
    id: 'cardiology',
    name: 'Cardiology Science',
    iconName: 'Heart',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Advanced cardiac care, interventional angioplasty, electrophysiology, and open-heart surgeries.',
    description: 'Our Cardiology Center of Excellence features 24/7 Cath Labs, dedicated Coronary Care Units (CCU), and world-renowned cardiac surgeons delivering precision heart therapies.',
    keyServices: ['Coronary Angioplasty', 'Heart Failure Management', 'Pacemaker Implantation', 'Echocardiography (ECG)', 'Cardiac Rehabilitation'],
    headDoctor: 'Dr. Rajesh Sharma',
    roomNumber: 'Building A, 3rd Floor - Wing 1',
    phone: '+1 (800) 555-CARD'
  },
  {
    id: 'neurology',
    name: 'Neurology & Neurosurgery',
    iconName: 'Brain',
    image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Cutting-edge brain, spine, stroke management and neuromuscular disorder treatments.',
    description: 'Equipped with 3T MRI, neuro-navigation systems, and a dedicated Stroke ICU, our team handles intricate neurosurgeries and neuro-degenerative illness therapies.',
    keyServices: ['Acute Stroke Care', 'Brain Tumor Surgery', 'Epilepsy Evaluation', 'Spinal Fusion Surgery', 'Parkinsons Management'],
    headDoctor: 'Dr. Ananya Roy',
    roomNumber: 'Building B, 4th Floor',
    phone: '+1 (800) 555-NEURO'
  },
  {
    id: 'orthopedics',
    name: 'Orthopedics & Joint Care',
    iconName: 'Bone',
    image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Robotic joint replacements, sports injury medicine, and complex trauma reconstruction.',
    description: 'We deliver world-class orthopedic interventions using minimally invasive robotic joint restoration, arthroscopy, and custom pediatric orthopedic therapies.',
    keyServices: ['Robotic Knee Replacement', 'Hip Resurfacing', 'Arthroscopic Shoulder Repair', 'Spine & Scoliosis Surgery', 'Sports Injury Rehabilitation'],
    headDoctor: 'Dr. Vikramaditya Verma',
    roomNumber: 'Building A, 1st Floor',
    phone: '+1 (800) 555-ORTHO'
  },
  {
    id: 'pediatrics',
    name: 'Pediatrics & Child Care',
    iconName: 'Baby',
    image: 'https://images.unsplash.com/photo-1584515979956-d9f6e5d09982?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Compassionate pediatric care, NICU, PICU, and adolescent developmental medicine.',
    description: 'Providing round-the-clock specialized healthcare for infants, children, and teens with Level-III Neonatal Intensive Care Unit (NICU) capabilities.',
    keyServices: ['Neonatal ICU (NICU)', 'Pediatric Surgery', 'Child Immunization Programs', 'Developmental Pediatrics', 'Pediatric Cardiology'],
    headDoctor: 'Dr. Meera Nambiar',
    roomNumber: 'Building C, 2nd Floor',
    phone: '+1 (800) 555-PEDS'
  },
  {
    id: 'dermatology',
    name: 'Dermatology & Cosmetology',
    iconName: 'Sparkles',
    image: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Expert clinical skin care, laser treatments, hair restoration & cosmetic surgery.',
    description: 'Addressing skin allergies, chronic psoriasis, skin cancers, and modern aesthetic rejuvenation with state-of-the-art medical lasers.',
    keyServices: ['Laser Skin Resurfacing', 'Psoriasis & Eczema Clinic', 'Acne Scar Revision', 'Hair Transplant Surgery', 'Skin Cancer Screening'],
    headDoctor: 'Dr. Sunita Kapoor',
    roomNumber: 'Building A, 4th Floor',
    phone: '+1 (800) 555-DERM'
  },
  {
    id: 'ent',
    name: 'ENT & Head-Neck Surgery',
    iconName: 'Ear',
    image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Comprehensive ear, nose, throat, voice, cochlear implant & sinus surgeries.',
    description: 'Advanced diagnostic endoscopy, microscopic otology, sinus endoscopic surgeries (FESS), and hearing restoration procedures.',
    keyServices: ['Endoscopic Sinus Surgery', 'Cochlear Implantation', 'Thyroid & Parathyroid Surgery', 'Snoring & Sleep Apnea Care', 'Tinnitus Treatment'],
    headDoctor: 'Dr. Alok Chatterjee',
    roomNumber: 'Building B, 2nd Floor',
    phone: '+1 (800) 555-ENT'
  },
  {
    id: 'oncology',
    name: 'Comprehensive Oncology',
    iconName: 'Activity',
    image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Multidisciplinary cancer care combining medical, surgical, and precision radiation oncology.',
    description: 'Featuring LINAC radiation therapy, targeted immunotherapy, bone marrow transplant unit, and compassionate palliative support.',
    keyServices: ['Chemotherapy & Immunotherapy', 'Stereotactic Radiation (SBRT)', 'Onco-Surgery', 'Bone Marrow Transplant', 'Pain & Palliative Care'],
    headDoctor: 'Dr. S. K. Mehta',
    roomNumber: 'Building D, 5th Floor',
    phone: '+1 (800) 555-ONCO'
  },
  {
    id: 'gynecology',
    name: 'Gynecology & Obstetrics',
    iconName: 'UserPlus',
    image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?auto=format&fit=crop&q=80&w=800',
    shortDescription: 'Complete women’s health, high-risk maternity suite, IVF, and laparoscopic gynecology.',
    description: 'Dedicated to women through every stage of life, offering painless birthing suites, fetal medicine, and minimally invasive gynecological procedures.',
    keyServices: ['High-Risk Pregnancy Suite', 'Laparoscopic Hysterectomy', 'In-Fertility & IVF Center', 'PCOS & Menopause Clinic', 'Fetal Ultrasound'],
    headDoctor: 'Dr. Priya Deshmukh',
    roomNumber: 'Building C, 3rd Floor',
    phone: '+1 (800) 555-WOMEN'
  }
];

export const DOCTORS: Doctor[] = [
  {
    id: 'doc-1',
    name: 'Dr. Rajesh Sharma',
    qualification: 'MD (Cardiology), DM (Interventional Cardiology), FACC',
    department: 'Cardiology Science',
    experience: 18,
    consultationFee: 120,
    availableTime: 'Mon - Fri (09:00 AM - 02:00 PM)',
    rating: 4.9,
    reviewsCount: 342,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=400',
    specialization: ['Coronary Angioplasty', 'Transcatheter Aortic Valve (TAVI)', 'Heart Failure Management']
  },
  {
    id: 'doc-2',
    name: 'Dr. Ananya Roy',
    qualification: 'MBBS, MS, MCh (Neurosurgery), Fellowship (USA)',
    department: 'Neurology & Neurosurgery',
    experience: 14,
    consultationFee: 140,
    availableTime: 'Mon, Wed, Sat (10:00 AM - 04:00 PM)',
    rating: 4.9,
    reviewsCount: 289,
    image: 'https://images.unsplash.com/photo-1594824813566-78a9c2b9a76d?auto=format&fit=crop&q=80&w=400',
    specialization: ['Endoscopic Brain Surgery', 'Stroke Thrombectomy', 'Spinal Decompression']
  },
  {
    id: 'doc-3',
    name: 'Dr. Vikramaditya Verma',
    qualification: 'MS (Ortho), DNB (Ortho), Fellowship in Robotic Joint Surgery (Germany)',
    department: 'Orthopedics & Joint Care',
    experience: 16,
    consultationFee: 110,
    availableTime: 'Tue - Sat (11:00 AM - 05:00 PM)',
    rating: 4.8,
    reviewsCount: 412,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    specialization: ['Robotic Knee Replacement', 'Complex Hip Revision', 'Sports Injury Rehabilitation']
  },
  {
    id: 'doc-4',
    name: 'Dr. Meera Nambiar',
    qualification: 'MD (Pediatrics), Fellowship in Neonatology (UK)',
    department: 'Pediatrics & Child Care',
    experience: 12,
    consultationFee: 90,
    availableTime: 'Mon - Sat (08:30 AM - 01:30 PM)',
    rating: 4.9,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    specialization: ['Neonatal Care (NICU)', 'Pediatric Immunization', 'Pediatric Asthma']
  },
  {
    id: 'doc-5',
    name: 'Dr. Sunita Kapoor',
    qualification: 'MD (Dermatology), Diploma in Aesthetic Medicine (USA)',
    department: 'Dermatology & Cosmetology',
    experience: 10,
    consultationFee: 100,
    availableTime: 'Mon, Thu, Fri (02:00 PM - 07:00 PM)',
    rating: 4.7,
    reviewsCount: 198,
    image: 'https://images.unsplash.com/photo-1594824813566-78a9c2b9a76d?auto=format&fit=crop&q=80&w=400',
    specialization: ['Laser Skin Resurfacing', 'Biological Therapy', 'Cosmetic Dermatology']
  },
  {
    id: 'doc-6',
    name: 'Dr. Alok Chatterjee',
    qualification: 'MS (ENT), DLO, Fellowship in Head & Neck Surgery',
    department: 'ENT & Head-Neck Surgery',
    experience: 15,
    consultationFee: 95,
    availableTime: 'Mon - Fri (10:00 AM - 03:00 PM)',
    rating: 4.8,
    reviewsCount: 275,
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=400',
    specialization: ['Endoscopic Sinus Surgery', 'Cochlear Surgery', 'Sleep Apnea Surgery']
  },
  {
    id: 'doc-7',
    name: 'Dr. S. K. Mehta',
    qualification: 'MD (Medicine), DM (Medical Oncology), ESMO Certified',
    department: 'Comprehensive Oncology',
    experience: 20,
    consultationFee: 150,
    availableTime: 'Mon, Wed, Fri (09:30 AM - 02:30 PM)',
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=400',
    specialization: ['Targeted Immunotherapy', 'Bone Marrow Therapy', 'Lymphoma & Leukemia']
  },
  {
    id: 'doc-8',
    name: 'Dr. Priya Deshmukh',
    qualification: 'MD (OBGYN), DNB, Fellowship in Fetal Medicine & Laparoscopy',
    department: 'Gynecology & Obstetrics',
    experience: 13,
    consultationFee: 105,
    availableTime: 'Tue - Sun (09:00 AM - 03:00 PM)',
    rating: 4.9,
    reviewsCount: 460,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=400',
    specialization: ['High-Risk Delivery', 'Laparoscopic Surgery', 'IVF & Reproductive Care']
  }
];

export const HEALTH_PACKAGES: HealthPackage[] = [
  {
    id: 'pkg-1',
    name: 'Comprehensive Executive Health Shield',
    category: 'Full Body',
    price: 149,
    originalPrice: 299,
    discount: '50% OFF',
    totalTests: 68,
    idealFor: 'Men & Women aged 25 - 60 years',
    description: 'Thorough screening of vital organ functions including heart, liver, kidney, thyroid, blood sugar, lipid profile, and vitamin levels.',
    isPopular: true,
    testsIncluded: [
      'Complete Blood Count (CBC) with ESR',
      'Comprehensive Lipid Profile (7 Parameters)',
      'Liver Function Test (LFT - 11 Parameters)',
      'Kidney Function Test (KFT - 8 Parameters)',
      'Thyroid Profile (T3, T4, TSH)',
      'HbA1c Glycated Hemoglobin',
      'Vitamin D3 & Vitamin B12',
      'ECG 12-Lead Resting',
      'Senior Physician Consultation'
    ]
  },
  {
    id: 'pkg-2',
    name: "Women's Wellness & Vitality Screening",
    category: 'Women',
    price: 129,
    originalPrice: 249,
    discount: '48% OFF',
    totalTests: 60,
    idealFor: 'Women aged 20+ years',
    description: 'Specially crafted health checkup focusing on hormonal balance, anemia risk, bone health, thyroid, and cervical screening.',
    isPopular: true,
    testsIncluded: [
      'All General Health Package Tests',
      'Vitamin D3 & Vitamin B12 Screening',
      'Iron Profile & Ferritin Test',
      'Pap Smear / Cytology Screening',
      'Breast Mammogram / Ultrasound',
      'Calcium & Phosphorus',
      'Gynecologist Consultation'
    ]
  },
  {
    id: 'pkg-3',
    name: "Men's Executive Health Screen",
    category: 'Men',
    price: 139,
    originalPrice: 279,
    discount: '50% OFF',
    totalTests: 55,
    idealFor: 'Men aged 30+ years',
    description: 'Focused profile monitoring prostate health, cardiovascular risk parameters, uric acid, liver health, and stress markers.',
    testsIncluded: [
      'All General Health Package Tests',
      'Prostate Specific Antigen (PSA)',
      'Uric Acid Level',
      'Vitamin D3 & B12',
      'HbA1c Glycated Hemoglobin',
      'Abdominal Ultrasound (USG)',
      'Urologist / Senior Physician Consultation'
    ]
  },
  {
    id: 'pkg-4',
    name: 'Senior Citizen Active Life Care',
    category: 'Senior Citizen',
    price: 179,
    originalPrice: 350,
    discount: '48% OFF',
    totalTests: 72,
    idealFor: 'Senior Adults aged 60+ years',
    description: 'Extensive geriatric checkup for cardiac risk, arthritis, kidney function, diabetes control, vision & hearing screening.',
    isPopular: true,
    testsIncluded: [
      'Complete Metabolic & Lipid Profile',
      'Cardiac Echo & Treadmill Test (TMT)',
      'Bone Mineral Density (DEXA Scan)',
      'Renal & Liver Function Panels',
      'Ophthalmology (Eye) & Audiometry Check',
      'Physiotherapy Assessment',
      'Geriatrician Comprehensive Consultation'
    ]
  },
  {
    id: 'pkg-5',
    name: 'Advanced Diabetes Control & Care',
    category: 'Diabetes',
    price: 89,
    originalPrice: 160,
    discount: '44% OFF',
    totalTests: 35,
    idealFor: 'Diabetic & Pre-diabetic Individuals',
    description: 'Specialized profile designed to assess glycemic control, diabetic nephropathy, eye microvascular risk, and nerve health.',
    testsIncluded: [
      'Fasting & Post Prandial Glucose',
      'HbA1c Average Blood Glucose',
      'Urine Microalbumin / Creatinine Ratio',
      'Diabetic Retinopathy Eye Screening',
      'Diabetic Foot Neuropathy Check',
      'Lipid & Renal Safety Markers',
      'Endocrinologist & Dietitian Consultation'
    ]
  },
  {
    id: 'pkg-6',
    name: 'Advanced Heart Protection Screening',
    category: 'Heart',
    price: 199,
    originalPrice: 399,
    discount: '50% OFF',
    totalTests: 50,
    idealFor: 'Individuals with hypertension, family heart history, high stress',
    description: 'Comprehensive advanced cardiac assessment including calcium scoring, stress testing, and biomarkers to prevent heart failure and strokes.',
    testsIncluded: [
      'Hs-CRP (High-Sensitivity C-Reactive Protein)',
      'Apolipoprotein A1 & B',
      'Homocysteine Cardiac Risk Factor',
      '2D Echo with Doppler Studies',
      'Treadmill Stress Test (TMT)',
      'CT Coronary Calcium Scoring / ECG',
      'Senior Cardiologist Consultation'
    ]
  }
];

export const LAB_TESTS: LabTest[] = [
  {
    id: 'test-1',
    name: 'Complete Blood Count (CBC) with ESR',
    category: 'Hematology',
    price: 18,
    originalPrice: 30,
    reportDeliveryTime: 'Same Day (6 Hours)',
    sampleType: 'Blood',
    fastingRequired: false,
    parametersCount: 24,
    description: 'Evaluates overall health and detects a wide range of conditions including anemia, infection, and leukemia.'
  },
  {
    id: 'test-2',
    name: 'Lipid Profile Complete',
    category: 'Cardiology',
    price: 25,
    originalPrice: 45,
    reportDeliveryTime: 'Same Day (8 Hours)',
    sampleType: 'Blood',
    fastingRequired: true,
    parametersCount: 8,
    description: 'Measures total cholesterol, HDL, LDL, VLDL, and triglycerides to evaluate cardiovascular stroke risk.'
  },
  {
    id: 'test-3',
    name: 'Thyroid Profile Total (T3, T4, TSH)',
    category: 'Endocrinology',
    price: 22,
    originalPrice: 40,
    reportDeliveryTime: '24 Hours',
    sampleType: 'Blood',
    fastingRequired: false,
    parametersCount: 3,
    description: 'Checks thyroid gland function and helps diagnose hypothyroidism or hyperthyroidism.'
  },
  {
    id: 'test-4',
    name: 'HbA1c Glycated Hemoglobin',
    category: 'Diabetes',
    price: 20,
    originalPrice: 35,
    reportDeliveryTime: 'Same Day (4 Hours)',
    sampleType: 'Blood',
    fastingRequired: false,
    parametersCount: 2,
    description: 'Reflects average blood sugar levels over the past 2 to 3 months for effective diabetes tracking.'
  },
  {
    id: 'test-5',
    name: 'Liver Function Test (LFT)',
    category: 'Gastroenterology',
    price: 30,
    originalPrice: 55,
    reportDeliveryTime: 'Same Day (8 Hours)',
    sampleType: 'Blood',
    fastingRequired: true,
    parametersCount: 11,
    description: 'Measures enzymes, proteins, and bilirubin levels to assess liver health and bile ducts.'
  },
  {
    id: 'test-6',
    name: 'Kidney Function Test (KFT)',
    category: 'Nephrology',
    price: 28,
    originalPrice: 50,
    reportDeliveryTime: 'Same Day (8 Hours)',
    sampleType: 'Blood & Urine',
    fastingRequired: false,
    parametersCount: 9,
    description: 'Evaluates serum creatinine, blood urea nitrogen (BUN), and electrolytes for renal safety.'
  }
];

export const MOCK_PATIENT_REPORTS: PatientReport[] = [
  {
    id: 'rep-8841',
    reportName: 'Executive Full Body Health Screening Report',
    category: 'Health Package',
    date: 'Aug 02, 2026',
    doctorName: 'Dr. Rajesh Sharma',
    status: 'Ready',
    downloadUrl: '#',
    summary: 'All parameters normal. Vitamin D slightly low (22 ng/mL). Supplement recommended.'
  },
  {
    id: 'rep-8842',
    reportName: '2D Echocardiography & Color Doppler Study',
    category: 'Cardiology',
    date: 'Jul 28, 2026',
    doctorName: 'Dr. Rajesh Sharma',
    status: 'Ready',
    downloadUrl: '#',
    summary: 'Normal LVEF (62%). No valvular regurgitation noted. Good cardiac contraction.'
  },
  {
    id: 'rep-8843',
    reportName: 'Brain 3T MRI & Neuro-Vascular Scan',
    category: 'Neurology',
    date: 'Jul 15, 2026',
    doctorName: 'Dr. Ananya Roy',
    status: 'Ready',
    downloadUrl: '#',
    summary: 'No acute intracranial pathology. Age-appropriate brain parenchymal signals.'
  }
];

export const HOSPITAL_BRANCHES: HospitalBranch[] = [
  {
    id: 'branch-main',
    name: 'Medicare Plus Main Campus & Trauma Center',
    city: 'Metropolis Central',
    address: '742 Healthcare Boulevard, Medical Park Zone, NY 10001',
    lat: 40.7128,
    lng: -74.006,
    phone: '+1 (800) 555-CARE',
    emergencyHotline: '+1 (800) 555-9111',
    bedsCount: 500,
    icuBedsCount: 85,
    image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'branch-south',
    name: 'Medicare Plus South Wing Cardiac & Neuro Center',
    city: 'South Avenue',
    address: '120 Apex Health Park, Innovation District, NY 10012',
    lat: 40.7306,
    lng: -73.9352,
    phone: '+1 (800) 555-SOUTH',
    emergencyHotline: '+1 (800) 555-9222',
    bedsCount: 250,
    icuBedsCount: 40,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800'
  }
];

export const PATIENT_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    patientName: 'Robert Vance',
    age: 54,
    location: 'New York, NY',
    rating: 5,
    treatment: 'Emergency Coronary Angioplasty',
    feedback: 'The cardiology team led by Dr. Rajesh Sharma saved my life! From emergency admission to post-stent rehabilitation, the nursing care and doctors were world-class.',
    doctorName: 'Dr. Rajesh Sharma',
    date: 'June 2026',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'test-2',
    patientName: 'Sophia Chen',
    age: 38,
    location: 'Boston, MA',
    rating: 5,
    treatment: 'Robotic Knee Replacement',
    feedback: 'I walked without joint pain just 3 days after my robotic knee surgery. Dr. Vikramaditya Verma and the physio team were incredibly attentive and reassuring.',
    doctorName: 'Dr. Vikramaditya Verma',
    date: 'May 2026',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'test-3',
    patientName: 'David & Sarah Jenkins',
    age: 32,
    location: 'Chicago, IL',
    rating: 5,
    treatment: 'High-Risk NICU Care',
    feedback: 'When our twins were born premature, the Level-3 NICU doctors under Dr. Meera Nambiar provided around-the-clock warmth and care. We are forever grateful.',
    doctorName: 'Dr. Meera Nambiar',
    date: 'July 2026',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  }
];

export const HOSPITAL_FAQS: FaqItem[] = [
  {
    question: 'How do I book an OPD doctor appointment online?',
    answer: 'Click "Book OPD Appointment" anywhere on our website, choose your required specialty or doctor, select an available date and time slot, enter patient details, and receive an instant digital appointment token.'
  },
  {
    question: 'Are 24/7 Trauma and Emergency services available without appointment?',
    answer: 'Yes! Our Trauma and Emergency Center operates 24/7/365. You can call our Emergency Hotline at +1 (800) 555-9111 for immediate cardiac & ICU ambulance dispatch.'
  },
  {
    question: 'Does Medicare Plus accept major health insurance and cashless claims?',
    answer: 'We tie up with 40+ national and international health insurance providers for seamless cashless hospitalization, TPA claim desk support, and instant pre-authorizations.'
  },
  {
    question: 'Can I access lab test reports online?',
    answer: 'Yes, navigate to the Patient Portal page and log in to view, print, or download your diagnostic lab reports and medical history in digital format.'
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: 'post-1',
    slug: 'preventing-cardiovascular-disease-in-modern-life',
    title: 'Top 7 Heart Health Habits: Insights from Interventional Cardiology',
    category: 'Cardiology',
    author: 'Dr. Rajesh Sharma',
    authorRole: 'Head of Cardiology',
    publishedDate: 'August 02, 2026',
    readTime: '5 min read',
    shortDescription: 'Simple daily lifestyle choices, nutritional adjustments, and exercise routines that protect your heart arteries and reduce cholesterol.',
    content: 'Cardiovascular diseases remain the leading health challenge worldwide. Early screening, controlling blood pressure, maintaining optimal lipid profiles, and managing stress are key factors in protecting your heart.',
    image: 'https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&q=80&w=800',
    tags: ['Cardiology', 'Heart Care', 'Wellness', 'Prevention']
  },
  {
    id: 'post-2',
    slug: 'pediatric-immunization-and-child-growth-guide',
    title: 'Essential Child Immunization & Development Milestones Guide',
    category: 'Pediatrics',
    author: 'Dr. Meera Nambiar',
    authorRole: 'Senior Pediatrician',
    publishedDate: 'July 20, 2026',
    readTime: '4 min read',
    shortDescription: 'Key vaccination schedules, hygiene protocols, and early warning symptoms every parent should monitor during early childhood.',
    content: 'Timely immunization protects children from vaccine-preventable diseases. Tracking physical growth, speech milestones, and immunity nutrition supports holistic child health.',
    image: 'https://images.unsplash.com/photo-1584367369853-8b966cf223f4?auto=format&fit=crop&q=80&w=800',
    tags: ['Pediatrics', 'Vaccinations', 'Child Care']
  }
];

export const PHARMA_PRODUCTS: PharmaProduct[] = [
  {
    id: 'pharma-101',
    name: 'Crestor 10mg Cholesterol Care (Rosuvastatin)',
    category: 'Prescription',
    price: 24.50,
    originalPrice: 32.00,
    rating: 4.9,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Statin medication to manage LDL cholesterol levels and reduce cardiovascular disease risks.',
    fullDescription: 'Rosuvastatin calcium is a competitive inhibitor of HMG-CoA reductase, reducing total cholesterol and LDL levels. Doctor prescription required.',
    dosageForm: 'Tablet',
    packSize: '30 Tablets / Box',
    inStock: true,
    stockCount: 150,
    requiresPrescription: true,
    manufacturer: 'AstraZeneca Pharma'
  },
  {
    id: 'pharma-102',
    name: 'Digital Upper Arm Blood Pressure Monitor',
    category: 'Medical Equipment',
    price: 49.99,
    originalPrice: 65.00,
    rating: 4.8,
    reviewsCount: 210,
    image: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&w=600&q=80',
    shortDescription: 'Clinical precision automatic digital BP monitor with irregular heartbeat detector and memory storage.',
    fullDescription: 'Features Intellisense technology for comfortable inflation, dual user memory for 120 readings, and high blood pressure indicator display.',
    dosageForm: 'Device',
    packSize: '1 Unit',
    inStock: true,
    stockCount: 45,
    requiresPrescription: false,
    manufacturer: 'Omron Healthcare'
  }
];
