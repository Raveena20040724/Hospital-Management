export interface Doctor {
  id: string;
  name: string;
  qualification: string;
  department: string;
  experience: number;
  consultationFee: number;
  availableTime: string;
  availableDays?: string[];
  rating: number;
  reviewsCount: number;
  image: string;
  specialization: string[];
  about?: string;
  education?: string[];
  certifications?: string[];
}

export interface Department {
  id: string;
  name: string;
  iconName: string;
  image: string;
  shortDescription: string;
  description: string;
  keyServices: string[];
  keyTreatments?: string[];
  diagnosticProcedures?: string[];
  availableDoctorsCount?: number;
  headDoctor: string;
  roomNumber: string;
  phone: string;
}

export interface HealthPackage {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  discount: string;
  totalTests: number;
  duration?: string;
  idealFor: string;
  description: string;
  isPopular?: boolean;
  testsIncluded: string[];
}

export interface LabTest {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice: number;
  reportDeliveryTime: string;
  sampleType: string;
  fastingRequired: boolean;
  parametersCount: number;
  description: string;
  preparationInstructions?: string;
}

export interface PatientReport {
  id: string;
  reportName: string;
  category: string;
  date: string;
  doctorName: string;
  status: 'Ready' | 'Processing' | 'Pending';
  downloadUrl: string;
  summary: string;
}

export interface MedicalRecord {
  id: string;
  date: string;
  doctorName: string;
  department: string;
  diagnosis: string;
  prescriptionSummary: string;
  notes: string;
  downloadUrl?: string;
}

export interface PrescriptionItem {
  name: string;
  dosage: string;
  duration: string;
  frequency: string;
}

export interface PatientPrescription {
  id: string;
  date: string;
  doctorName: string;
  department: string;
  status: 'Active' | 'Completed';
  medicines: PrescriptionItem[];
}

export interface PatientBill {
  id: string;
  invoiceNumber: string;
  date: string;
  serviceName: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  dueDate: string;
}

export interface EmergencyRequest {
  id: string;
  patientName: string;
  phone: string;
  location: string;
  emergencyType: string;
  timestamp: string;
  status: 'Dispatched' | 'En Route' | 'Arrived' | 'Resolved';
  ambulanceId: string;
  etaMinutes: number;
}

export interface Appointment {
  id: string;
  tokenNumber: string;
  doctorId: string;
  doctorName: string;
  department: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientPhone: string;
  patientEmail: string;
  date: string;
  timeSlot: string;
  consultationType?: 'In-Person' | 'Video Consultation' | 'Follow-up';
  symptoms: string;
  status: 'Confirmed' | 'Completed' | 'Cancelled';
  createdAt: string;
}

export interface HospitalBranch {
  id: string;
  name: string;
  city: string;
  address: string;
  lat: number;
  lng: number;
  phone: string;
  emergencyHotline: string;
  bedsCount: number;
  icuBedsCount: number;
  image: string;
}

export interface PharmaProduct {
  id: string;
  name: string;
  category: 'Prescription' | 'OTC' | 'First Aid' | 'Vitamins & Wellness' | 'Medical Equipment' | 'Personal Care' | 'Baby Care';
  price: number;
  originalPrice?: number;
  discount?: string;
  rating: number;
  reviewsCount: number;
  image: string;
  shortDescription: string;
  fullDescription: string;
  dosageForm: string;
  packSize: string;
  inStock: boolean;
  stockCount: number;
  requiresPrescription: boolean;
  manufacturer: string;
  usageInstructions?: string;
  warnings?: string;
}

export interface CartItem {
  product: PharmaProduct;
  quantity: number;
  selectedDosage?: string;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: string;
  author: string;
  authorRole: string;
  authorAvatar?: string;
  publishedDate: string;
  readTime: string;
  shortDescription: string;
  content: string;
  image: string;
  tags: string[];
}

export interface Testimonial {
  id: string;
  patientName: string;
  age: number;
  location: string;
  rating: number;
  treatment: string;
  feedback: string;
  doctorName: string;
  date: string;
  image: string;
}

export interface MedicalService {
  id: string;
  name: string;
  iconName: string;
  description: string;
  keyBenefits: string[];
  category: string;
  image: string;
}

export interface InsuranceProvider {
  id: string;
  name: string;
  code: string;
  logo: string;
  cashlessFacility: boolean;
  claimSettlementRatio: string;
  contactNumber: string;
  popularPlans: string[];
}

export interface HospitalStat {
  label: string;
  value: number;
  suffix: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}
