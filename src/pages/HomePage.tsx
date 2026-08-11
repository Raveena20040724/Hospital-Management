import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import CountUpRaw from 'react-countup';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

const CountUp: React.ComponentType<any> = (CountUpRaw as any)?.default || CountUpRaw;
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  HOSPITAL_STATS,
  DEPARTMENTS,
  DOCTORS,
  HEALTH_PACKAGES,
  PATIENT_TESTIMONIALS,
  HOSPITAL_FAQS,
  INSURANCE_PARTNERS,
  MEDICAL_SERVICES
} from '../data/mockData';
import {
  Heart,
  ShieldCheck,
  Award,
  PhoneCall,
  Calendar,
  Stethoscope,
  Activity,
  ArrowRight,
  ChevronRight,
  UserCheck,
  CheckCircle2,
  Clock,
  HelpCircle,
  Ambulance,
  Search,
  Building,
  Sparkles,
  Users,
  Lock,
  ChevronDown,
  Cpu,
  Mail,
  ShieldAlert,
  Star,
  Pill,
  FileText
} from 'lucide-react';
import { toast } from 'react-toastify';
import heroImg from '../assets/hero.png';

export const HomePage: React.FC = () => {
  const { openBookingModal } = useAppointment();

  const [searchTerm, setSearchTerm] = useState('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [reviewIdx, setReviewIdx] = useState(0);

  const patientReviewsList = [
    {
      name: 'Marcus Vance',
      treatment: 'Minimally Invasive Neuro Surgery',
      doctor: 'Dr. Ananya Roy',
      location: 'Austin, TX',
      date: 'June 2026',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=400',
      quote: 'Outstanding medical care and state-of-the-art facilities. The patient portal made tracking my lab reports and scheduling follow-ups completely seamless.'
    },
    {
      name: 'Sarah Jenkins',
      treatment: 'Robotic Cardiac Bypass',
      doctor: 'Dr. Rajesh Verma',
      location: 'Houston, TX',
      date: 'May 2026',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400',
      quote: 'The emergency cardiac ICU team saved my father\'s life within minutes of arrival. The cashless insurance processing took only 10 minutes!'
    },
    {
      name: 'David Miller',
      treatment: 'Joint Replacement & Rehab',
      doctor: 'Dr. Vikram Sethi',
      location: 'Dallas, TX',
      date: 'April 2026',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400',
      quote: 'From pre-op consultation to post-surgery rehabilitation, every doctor and nurse treated me with deep compassion and clinical excellence.'
    }
  ];

  const activeReview = patientReviewsList[reviewIdx];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address');
      return;
    }
    toast.success('Subscribed successfully to Medicare Plus Health Newsletter!');
    setNewsletterEmail('');
  };

  const patientJourneySteps = [
    { step: 1, title: 'Book OPD', desc: 'Select specialist doctor & time slot online.', icon: Calendar, tag: 'Step 01', color: 'bg-blue-600' },
    { step: 2, title: 'Consultation', desc: 'Detailed clinical diagnosis by top specialist.', icon: Stethoscope, tag: 'Step 02', color: 'bg-indigo-600' },
    { step: 3, title: 'Digital Labs', desc: 'Rapid 24/7 MRI, CT scan & blood testing.', icon: FileText, tag: 'Step 03', color: 'bg-sky-600' },
    { step: 4, title: 'Treatment', desc: 'Evidence-based robotic & medical care.', icon: Activity, tag: 'Step 04', color: 'bg-purple-600' },
    { step: 5, title: 'Pharmacy', desc: '100% genuine medicine dispensing.', icon: Pill, tag: 'Step 05', color: 'bg-pink-600' },
    { step: 6, title: 'Follow-up', desc: 'Continuous tele-consults & rehab care.', icon: Clock, tag: 'Step 06', color: 'bg-amber-600' },
    { step: 7, title: 'Full Recovery', desc: 'Holistic wellness & lifestyle guidance.', icon: Sparkles, tag: 'Step 07', color: 'bg-emerald-600' }
  ];

  const whyChooseUsCards = [
    { title: 'Experienced Specialists', stat: '50+ Senior Consultants', desc: 'Super-specialist surgeons trained at Mayo Clinic, Johns Hopkins & AIIMS.', icon: Stethoscope, color: 'text-blue-600 bg-blue-50 border-blue-200' },
    { title: 'Da Vinci Robotics & 3T MRI', stat: '4th Gen Robotic Suite', desc: 'Minimally invasive precision surgeries with faster recovery & zero blood loss.', icon: Cpu, color: 'text-purple-600 bg-purple-50 border-purple-200' },
    { title: '24/7 Level-1 Trauma Care', stat: '< 12-Min Arrival', desc: 'ACLS ICU mobile ambulances with continuous cardiac monitoring & emergency doctors.', icon: PhoneCall, color: 'text-red-600 bg-red-50 border-red-200' },
    { title: '14 Ultra-Clean OTs', stat: 'Zero Infection Rate', desc: 'HEPA air filtration and modular sterile suites maintaining global accreditation.', icon: ShieldCheck, color: 'text-emerald-600 bg-emerald-50 border-emerald-200' },
    { title: '24/7 Digital Patient Portal', stat: 'Instant Report Access', desc: 'Access lab test results, prescriptions, and radiology scans anytime online.', icon: Users, color: 'text-indigo-600 bg-indigo-50 border-indigo-200' },
    { title: '100% Cashless Panel', stat: '40+ TPA Insurers', desc: 'Instant pre-authorization approval desk for zero-wait emergency admissions.', icon: Building, color: 'text-sky-600 bg-sky-50 border-sky-200' }
  ];

  const hospitalFacilities = [
    { title: 'Modern Operation Theatres', image: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=600' },
    { title: 'Advanced ICU Units', image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=600' },
    { title: 'Private & Deluxe Rooms', image: 'https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=600' },
    { title: 'Emergency Department', image: 'https://images.unsplash.com/photo-1587745416684-47953f16f02f?auto=format&fit=crop&q=80&w=600' },
    { title: 'Diagnostic Imaging Center', image: 'https://images.unsplash.com/photo-1579154204601-01588f351e67?auto=format&fit=crop&q=80&w=600' },
    { title: '24/7 Pharmacy', image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=600' },
    { title: 'NAT Blood Bank', image: 'https://images.unsplash.com/photo-1615461066841-6116e61058f4?auto=format&fit=crop&q=80&w=600' },
    { title: 'Cafeteria & Lounge', image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600' }
  ];

  return (
    <div className="font-sans space-y-20 pb-16">
      <Seo
        title="Medicare Plus Multispeciality Hospital | Compassionate Care, Advanced Medicine"
        description="Premier multispeciality hospital providing 24/7 emergency trauma care, robotic surgery, 50+ specialist doctors, online OPD booking, pharmacy, and diagnostic labs."
      />

      {/* Hero Section matching Screenshot Design with Upward/Downward Floating Corner Badges */}
      <section className="relative bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-950 text-white overflow-hidden pt-12 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Hero Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-blue-500/20 border border-blue-300/30 text-blue-200 text-xs font-extrabold uppercase tracking-wider backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>LEADING MULTISPECIALTY HEALTHCARE INSTITUTION</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1]">
              Advanced Clinical <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-200 via-sky-300 to-indigo-200">
                Care with Compassion
              </span>
            </h1>

            <p className="text-sm sm:text-base text-blue-100/90 max-w-2xl leading-relaxed font-medium">
              Experience world-class robotic surgeries, 24/7 cardiac ICU emergency response, and personalized healing journeys powered by top-tier medical specialists.
            </p>

            {/* Hero Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => openBookingModal()}
                className="px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-extrabold text-xs shadow-xl shadow-blue-500/30 hover:scale-105 transition-all flex items-center space-x-2"
              >
                <Calendar className="w-4 h-4" />
                <span>Book Appointment</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </button>

              <a
                href="tel:+919876543210"
                className="px-6 py-3.5 rounded-full bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs shadow-xl shadow-red-600/30 hover:scale-105 transition-all flex items-center space-x-2"
              >
                <PhoneCall className="w-4 h-4 animate-pulse" />
                <span>Emergency: (800) 911-HEAL</span>
              </a>
            </div>

            {/* Trust Badges Row */}
            <div className="pt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10">
              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300 flex-shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">JCI Accredited</div>
                  <div className="text-[10px] text-blue-200">Global Gold Standard</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300 flex-shrink-0">
                  <CheckCircle2 className="w-5 h-5 text-sky-400" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">100% Cashless</div>
                  <div className="text-[10px] text-blue-200">Top Insurers Covered</div>
                </div>
              </div>

              <div className="flex items-center space-x-3 p-3 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10">
                <div className="w-9 h-9 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-300 flex-shrink-0">
                  <Cpu className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <div className="text-xs font-black text-white">Robotic Surgery</div>
                  <div className="text-[10px] text-blue-200">Minimally Invasive</div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Hero Image Column with Corner Floating Badges (Moving Upward & Downward) */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/20 bg-slate-900 group">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Medicare Plus Campus & Super Specialty Facility"
                className="w-full h-[480px] object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Bottom Image Overlay Text */}
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-slate-950 via-slate-950/70 to-transparent p-6 pt-16 space-y-1 text-white z-10">
                <span className="text-[10px] font-black text-blue-400 tracking-widest uppercase">MEDICARE PLUS CAMPUS</span>
                <h3 className="text-lg font-black text-white">500+ Bed Super Specialty Facility</h3>
              </div>
            </div>

            {/* Corner Border Floating Badge 1: Upward Movement (Screenshot 1) */}
            <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 bg-white/95 backdrop-blur-md text-slate-900 px-4 py-2.5 rounded-2xl shadow-2xl flex items-center space-x-3 border border-white/80 z-30 animate-float">
              <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">4.9 ★ Rating</div>
                <div className="text-[10px] text-slate-500 font-semibold">Over 10,000+ Reviews</div>
              </div>
            </div>

            {/* Corner Border Floating Badge 2: Downward Movement (Screenshot 1) */}
            <div className="absolute -bottom-4 -right-4 sm:-bottom-6 sm:-right-6 bg-white/95 backdrop-blur-md text-slate-900 px-4 py-2.5 rounded-2xl shadow-2xl flex items-center space-x-3 border border-white/80 z-30 animate-float-reverse">
              <div className="w-9 h-9 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xs font-extrabold text-slate-900">&lt; 12 Mins Response</div>
                <div className="text-[10px] text-slate-500 font-semibold">24/7 Critical Ambulance</div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4 Feature Action Cards + 4 White Stat Cards (Screenshot 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20">
        {/* 4 Hero Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Link
            to="/doctors"
            className="p-6 bg-blue-900/95 hover:bg-blue-900 text-white rounded-3xl border border-blue-700/50 shadow-xl space-y-3 group transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Find a Specialist</h3>
              <p className="text-xs text-blue-200 mt-1">Book consultation with 50+ doctors</p>
            </div>
          </Link>

          <button
            onClick={() => openBookingModal()}
            className="p-6 bg-blue-900/95 hover:bg-blue-900 text-white rounded-3xl border border-blue-700/50 shadow-xl space-y-3 group text-left transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Book Appointment</h3>
              <p className="text-xs text-blue-200 mt-1">Select preferred slot online instantly</p>
            </div>
          </button>

          <Link
            to="/health-packages"
            className="p-6 bg-blue-900/95 hover:bg-blue-900 text-white rounded-3xl border border-blue-700/50 shadow-xl space-y-3 group transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <Activity className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Health Packages</h3>
              <p className="text-xs text-blue-200 mt-1">Up to 50% discount on wellness checks</p>
            </div>
          </Link>

          <Link
            to="/emergency"
            className="p-6 bg-blue-900/95 hover:bg-blue-900 text-white rounded-3xl border border-blue-700/50 shadow-xl space-y-3 group transition-all hover:-translate-y-1"
          >
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              <PhoneCall className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-white">Emergency Services</h3>
              <p className="text-xs text-blue-200 mt-1">Immediate ICU & Ambulance dispatch</p>
            </div>
          </Link>
        </div>

        {/* 4 White Stat Cards in a Row (Screenshot 2) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 pt-10">
          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center mx-auto shadow-md">
              <Stethoscope className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">50+</div>
            <div className="font-extrabold text-xs text-slate-900">Expert Doctors</div>
            <div className="text-[11px] text-slate-500">Specialists & Surgeons</div>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
              <Building className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">20+</div>
            <div className="font-extrabold text-xs text-slate-900">Specialized Depts</div>
            <div className="text-[11px] text-slate-500">Advanced Care Centers</div>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center mx-auto shadow-md">
              <Users className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">10,000+</div>
            <div className="font-extrabold text-xs text-slate-900">Happy Patients</div>
            <div className="text-[11px] text-slate-500">Treated Annually</div>
          </div>

          <div className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md space-y-3 text-center">
            <div className="w-12 h-12 rounded-2xl bg-red-600 text-white flex items-center justify-center mx-auto shadow-md">
              <Clock className="w-6 h-6" />
            </div>
            <div className="text-3xl font-black text-slate-900">24/7</div>
            <div className="font-extrabold text-xs text-slate-900">Emergency Care</div>
            <div className="text-[11px] text-slate-500">ICU & Trauma Hotline</div>
          </div>
        </div>
      </section>

      {/* About Medicare Plus Hospital Section (Screenshot 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Image Card */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-slate-900">
              <img
                src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800"
                alt="Medicare Plus Reception & Facility"
                className="w-full h-[420px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 text-white text-xs space-y-1">
                <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-[10px] font-black uppercase tracking-wider inline-flex items-center space-x-1">
                  <Award className="w-3 h-3" />
                  <span>RECOGNIZED EXCELLENCE</span>
                </span>
                <p className="font-extrabold text-sm text-white pt-1">Ranked #1 Super Specialty Hospital in Clinical Robotics & Cardiology</p>
              </div>
            </div>
          </div>

          {/* Right Column Text & Checklist */}
          <div className="lg:col-span-6 space-y-6 text-left">
            <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest">
              ABOUT MEDICARE PLUS HOSPITAL
            </span>

            <h2 className="text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
              Pioneering Modern Healthcare with Empathy & Innovation
            </h2>

            <p className="text-sm text-slate-600 leading-relaxed font-medium">
              Medicare Plus Hospital is a premier multispecialty hospital providing comprehensive healthcare across 20+ specialized clinical departments. With 500+ patient beds, 14 advanced operation theaters, and robotic surgical suites, we ensure gold-standard medical treatments.
            </p>

            {/* Checklist Grid (Screenshot 3) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>JCI & NABH Global Accreditation</span>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>24/7 Level-1 Trauma Response</span>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>50+ Internationally Trained Doctors</span>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>100% Cashless Insurance Panel</span>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>DaVinci Robotic Surgery Suite</span>
              </div>
              <div className="p-3.5 rounded-2xl border border-slate-200 bg-white flex items-center space-x-2.5 shadow-sm text-xs font-bold text-slate-800">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <span>Full NABL Certified Diagnostic Labs</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center space-x-2 px-7 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all hover:scale-105"
              >
                <span>Learn More About Us</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Centers of Medical Excellence (Screenshots 4 & 5) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-left">
            <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest">
              CLINICAL SPECIALIZATIONS
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
              Centers of Medical Excellence
            </h2>
          </div>
          <Link
            to="/departments"
            className="inline-flex items-center space-x-2 text-xs font-extrabold text-blue-600 hover:text-blue-700"
          >
            <span>Explore All 20 Departments</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Departments Cards Grid (Screenshots 4 & 5) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {DEPARTMENTS.slice(0, 8).map((dept) => (
            <div
              key={dept.id}
              className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all space-y-4 flex flex-col justify-between group"
            >
              <div className="space-y-4">
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={dept.image}
                    alt={dept.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 w-10 h-10 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg">
                    <Heart className="w-5 h-5" />
                  </div>
                </div>

                <div className="px-6 space-y-2 text-left">
                  <h3 className="text-lg font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                    {dept.name}
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed line-clamp-3 font-medium">
                    {dept.shortDescription}
                  </p>

                  {/* Key Specialties Pills */}
                  {dept.keyServices && (
                    <div className="pt-2 space-y-1.5">
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">KEY CLINICAL SPECIALTIES</span>
                      <div className="flex flex-wrap gap-1.5">
                        {dept.keyServices.slice(0, 3).map((service, sIdx) => (
                          <span key={sIdx} className="px-2.5 py-1 rounded-lg bg-blue-50 text-blue-600 text-[10px] font-bold">
                            {service}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              <div className="px-6 pb-6 pt-2 flex items-center gap-2">
                <Link
                  to={`/departments/${dept.id}`}
                  className="flex-1 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-extrabold rounded-xl text-center transition-colors"
                >
                  Learn More →
                </Link>
                <Link
                  to="/doctors"
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl text-center shadow transition-colors"
                >
                  View Doctors
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Doctors Directory Preview */}
      <section className="bg-slate-100 dark:bg-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="text-left space-y-1">
              <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">Consultant Faculty</span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white">Meet Our Specialist Doctors</h2>
            </div>
            <Link
              to="/doctors"
              className="px-6 py-3 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-xs font-extrabold text-slate-800 dark:text-white rounded-2xl shadow-sm hover:border-blue-500 transition-all"
            >
              View All 50+ Doctors →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DOCTORS.slice(0, 4).map((doc) => (
              <div key={doc.id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-sm space-y-4 text-left flex flex-col justify-between">
                <div className="space-y-3">
                  <img src={doc.image} alt={doc.name} className="w-full h-44 rounded-2xl object-cover" />
                  <div>
                    <span className="text-[10px] font-extrabold text-blue-600 uppercase">{doc.department}</span>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">{doc.name}</h3>
                    <p className="text-[11px] text-slate-500 font-semibold">{doc.qualification}</p>
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-2">
                  <Link
                    to={`/doctors/${doc.id}`}
                    className="flex-1 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl text-center"
                  >
                    Profile
                  </Link>
                  <button
                    onClick={() => openBookingModal(doc.department, doc.name)}
                    className="flex-1 py-2.5 bg-blue-600 text-white text-xs font-bold rounded-xl shadow"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Unique 7-Step Patient Journey Stepper Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest inline-flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-blue-600" />
            <span>SEAMLESS HEALTHCARE PIPELINE</span>
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Your 7-Step Patient Journey
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            From initial booking to full recovery, our streamlined care pathway ensures zero wait times and gold-standard treatment.
          </p>
        </div>

        {/* Stepper Grid Container */}
        <div className="relative">
          {/* Connecting Line (Desktop) */}
          <div className="hidden lg:block absolute top-1/2 left-8 right-8 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-emerald-500 -translate-y-6 z-0 rounded-full opacity-30" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-4 relative z-10">
            {patientJourneySteps.map((step) => {
              const IconComp = step.icon;
              return (
                <div
                  key={step.step}
                  className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col justify-between text-left group hover:-translate-y-2 space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-11 h-11 rounded-2xl ${step.color} text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                        <IconComp className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest bg-slate-100 px-2 py-0.5 rounded-full">
                        {step.tag}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-black text-sm text-slate-900 group-hover:text-blue-600 transition-colors">
                        {step.title}
                      </h3>
                      <p className="text-[11px] text-slate-500 leading-relaxed font-medium mt-1">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Unique Why Choose Medicare Plus Showcase Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest">
            CLINICAL STANDARDS
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight">
            Why Choose Medicare Plus Hospital?
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Discover how our advanced surgical robotics, internationally trained faculty, and patient-centered protocols elevate healthcare standards.
          </p>
        </div>

        {/* 2-Column Split Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column Highlight Card */}
          <div className="lg:col-span-5 bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950 text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col justify-between space-y-8 border border-blue-800/50">
            <div className="space-y-4">
              <span className="px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-300 text-[10px] font-black uppercase tracking-wider border border-blue-400/30 inline-flex items-center space-x-1.5">
                <Award className="w-3.5 h-3.5 text-amber-300" />
                <span>CLINICAL EXCELLENCE & TRUST</span>
              </span>

              <h3 className="text-2xl sm:text-3xl font-black leading-tight">
                Why 50,000+ Patients Trust Medicare Plus Every Year
              </h3>

              <p className="text-xs sm:text-sm text-blue-100/90 leading-relaxed font-medium">
                We combine world-class medical specialists, 4th-generation surgical robotics, 24/7 level-1 emergency response, and 100% transparent cashless billing to deliver unmatched clinical outcomes.
              </p>

              {/* Stat Highlights Pills */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 space-y-0.5">
                  <div className="text-lg font-black text-emerald-400">99.4%</div>
                  <div className="text-[10px] text-blue-200 font-extrabold">Patient Satisfaction</div>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 space-y-0.5">
                  <div className="text-lg font-black text-amber-300">&lt; 12 Mins</div>
                  <div className="text-[10px] text-blue-200 font-extrabold">Emergency Dispatch</div>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 space-y-0.5">
                  <div className="text-lg font-black text-sky-300">100%</div>
                  <div className="text-[10px] text-blue-200 font-extrabold">Cashless Pre-Auth</div>
                </div>
                <div className="p-3 bg-white/10 rounded-2xl border border-white/10 space-y-0.5">
                  <div className="text-lg font-black text-purple-300">Da Vinci Xi</div>
                  <div className="text-[10px] text-blue-200 font-extrabold">Robotic Surgery</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column 6 Feature Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {whyChooseUsCards.map((card, idx) => {
              const CardIcon = card.icon;
              return (
                <div
                  key={idx}
                  className="p-6 bg-white rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all space-y-3 text-left flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl ${card.color} border flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform`}>
                        <CardIcon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-extrabold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-100">
                        {card.stat}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-extrabold text-base text-slate-900 group-hover:text-blue-600 transition-colors">
                        {card.title}
                      </h4>
                      <p className="text-xs text-slate-500 leading-relaxed font-medium mt-1">
                        {card.desc}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Hospital Facilities */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            State-of-the-Art Infrastructure
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Hospital Facilities & Infrastructure
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {hospitalFacilities.map((fac, idx) => (
            <div key={idx} className="relative rounded-3xl overflow-hidden shadow-lg h-44 group">
              <img src={fac.image} alt={fac.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent flex items-end p-4">
                <span className="font-black text-xs text-white">{fac.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 24/7 Critical Emergency & Trauma Care Section (Screenshot 1) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-red-950 via-red-900 to-rose-950 text-white rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden border border-red-700/50 space-y-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            
            <div className="space-y-3 text-left max-w-2xl">
              <span className="px-4 py-1.5 rounded-full bg-red-500/20 text-red-200 border border-red-400/30 text-xs font-black uppercase tracking-widest inline-flex items-center space-x-1.5">
                <span className="w-2 h-2 rounded-full bg-red-400 animate-ping" />
                <span>NON-STOP EMERGENCY RESPONSE</span>
              </span>

              <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight">
                24/7 Critical Emergency & Trauma Care
              </h2>

              <p className="text-sm sm:text-base text-red-100/90 leading-relaxed font-medium">
                For acute heart attacks, strokes, accidents, severe breathing distress, or immediate blood requirements.
              </p>
            </div>

            {/* Direct Emergency Hotline Box (Screenshot 1) */}
            <div className="w-full lg:w-auto bg-white rounded-3xl p-6 shadow-2xl text-center space-y-1 border-4 border-red-500/40 flex-shrink-0">
              <span className="text-xs font-black text-red-600 tracking-wider uppercase block">
                DIRECT EMERGENCY HOTLINE
              </span>
              <a href="tel:+18009114325" className="text-2xl sm:text-3xl font-black text-red-600 tracking-tight hover:underline block font-mono">
                +1 (800) 911-HEAL
              </a>
              <div className="text-[11px] text-slate-500 font-bold flex items-center justify-center space-x-1 pt-1">
                <span>📍</span>
                <span>Avg Ambulance Arrival &lt; 12 Mins</span>
              </div>
            </div>

          </div>

          {/* 5 Emergency Action Cards Grid (Screenshot 1) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 pt-4 border-t border-red-800/60">
            <div className="p-5 bg-red-900/60 rounded-2xl border border-red-700/50 space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-red-600 text-white flex items-center justify-center shadow">
                <PhoneCall className="w-5 h-5 animate-pulse" />
              </div>
              <span className="text-[10px] font-extrabold text-red-300 uppercase tracking-wider block">IMMEDIATE DISPATCH</span>
              <h3 className="font-extrabold text-sm text-white">ACLS Ambulance</h3>
              <p className="text-[11px] text-red-100/80 leading-relaxed">GPS-enabled mobile ICU ambulances with paramedics arriving in under 12 mins.</p>
            </div>

            <div className="p-5 bg-red-900/60 rounded-2xl border border-red-700/50 space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-rose-600 text-white flex items-center justify-center shadow">
                <Activity className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold text-red-300 uppercase tracking-wider block">CRITICAL CARE</span>
              <h3 className="font-extrabold text-sm text-white">Level-1 Cardiac ICU</h3>
              <p className="text-[11px] text-red-100/80 leading-relaxed">Dedicated 50-bed intensive coronary care unit with continuous cardiac monitoring.</p>
            </div>

            <div className="p-5 bg-red-900/60 rounded-2xl border border-red-700/50 space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center shadow">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold text-red-300 uppercase tracking-wider block">TRAUMA UNIT</span>
              <h3 className="font-extrabold text-sm text-white">Advanced Trauma Center</h3>
              <p className="text-[11px] text-red-100/80 leading-relaxed">Round-the-clock emergency neurosurgeons, orthopedic trauma, and burn specialists.</p>
            </div>

            <div className="p-5 bg-red-900/60 rounded-2xl border border-red-700/50 space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center shadow">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold text-red-300 uppercase tracking-wider block">INSTANT OT</span>
              <h3 className="font-extrabold text-sm text-white">Emergency Surgery OT</h3>
              <p className="text-[11px] text-red-100/80 leading-relaxed">Modular sterile emergency operating theaters ready 24/7 for acute surgeries.</p>
            </div>

            <div className="p-5 bg-red-900/60 rounded-2xl border border-red-700/50 space-y-2 text-left">
              <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center shadow">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-extrabold text-red-300 uppercase tracking-wider block">RARE BLOOD BANK</span>
              <h3 className="font-extrabold text-sm text-white">24/7 Blood Bank & Plasma</h3>
              <p className="text-[11px] text-red-100/80 leading-relaxed">NABH certified blood bank maintaining all rare blood groups and single donor platelets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Empaneled Insurance Partners Section (Screenshot 2) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest">
            CASHLESS HOSPITALIZATION
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Empaneled Insurance Partners
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Card 1: Star Health Insurance */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md space-y-5 flex flex-col justify-between hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <img
                  src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=120"
                  alt="Star Health"
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                />
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-extrabold border border-emerald-200">
                  ✓ Cashless Approved
                </span>
              </div>

              <div className="text-left space-y-1">
                <h3 className="text-lg font-black text-slate-900">Star Health Insurance</h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Claim Settlement Ratio:</span>
                  <span className="font-extrabold text-slate-900">98.6%</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Network Hospitals:</span>
                  <span className="font-extrabold text-slate-900">14,000+</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold">
              <span className="text-slate-500 flex items-center space-x-1">
                <span>📞</span>
                <span>1800-425-2255</span>
              </span>
              <Link to="/insurance" className="text-blue-600 hover:text-blue-700 font-extrabold">
                Pre-Authorize →
              </Link>
            </div>
          </div>

          {/* Card 2: ICICI Lombard */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md space-y-5 flex flex-col justify-between hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <img
                  src="https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=120"
                  alt="ICICI Lombard"
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                />
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-extrabold border border-emerald-200">
                  ✓ Cashless Approved
                </span>
              </div>

              <div className="text-left space-y-1">
                <h3 className="text-lg font-black text-slate-900">ICICI Lombard</h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Claim Settlement Ratio:</span>
                  <span className="font-extrabold text-slate-900">97.8%</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Network Hospitals:</span>
                  <span className="font-extrabold text-slate-900">12,500+</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold">
              <span className="text-slate-500 flex items-center space-x-1">
                <span>📞</span>
                <span>1800-266-6</span>
              </span>
              <Link to="/insurance" className="text-blue-600 hover:text-blue-700 font-extrabold">
                Pre-Authorize →
              </Link>
            </div>
          </div>

          {/* Card 3: HDFC ERGO */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-md space-y-5 flex flex-col justify-between hover:shadow-xl transition-all">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <img
                  src="https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=120"
                  alt="HDFC ERGO"
                  className="w-14 h-14 rounded-2xl object-cover border border-slate-200"
                />
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-600 text-[11px] font-extrabold border border-emerald-200">
                  ✓ Cashless Approved
                </span>
              </div>

              <div className="text-left space-y-1">
                <h3 className="text-lg font-black text-slate-900">HDFC ERGO</h3>
              </div>

              <div className="bg-slate-50 rounded-2xl p-3.5 space-y-2 text-xs">
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Claim Settlement Ratio:</span>
                  <span className="font-extrabold text-slate-900">99.1%</span>
                </div>
                <div className="flex justify-between font-medium">
                  <span className="text-slate-500">Network Hospitals:</span>
                  <span className="font-extrabold text-slate-900">13,200+</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold">
              <span className="text-slate-500 flex items-center space-x-1">
                <span>📞</span>
                <span>1800-266-4332</span>
              </span>
              <Link to="/insurance" className="text-blue-600 hover:text-blue-700 font-extrabold">
                Pre-Authorize →
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Patient Stories & Reviews Section (Screenshot 3) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <span className="px-4 py-1.5 rounded-full bg-blue-100 text-blue-600 text-xs font-extrabold uppercase tracking-widest inline-flex items-center space-x-1">
            <span>❤️</span>
            <span>PATIENT STORIES & REVIEWS</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900">
            Trusted by Thousands of Families
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            Read real experiences from patients who underwent critical surgeries, emergency care, and long-term treatment at Medicare Plus.
          </p>
        </div>

        {/* Dynamic Card matching Screenshot 3 */}
        <div className="max-w-4xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-slate-200/80 shadow-xl relative overflow-hidden text-left">
          
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-8">
            <img
              src={activeReview.image}
              alt={activeReview.name}
              className="w-28 h-28 rounded-3xl object-cover shadow-lg border-2 border-slate-100 flex-shrink-0"
            />

            <div className="space-y-4 flex-1">
              {/* 5 Yellow Stars */}
              <div className="flex items-center space-x-1 text-amber-400">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Quote Text */}
              <p className="text-base sm:text-lg text-slate-700 italic font-medium leading-relaxed">
                "{activeReview.quote}"
              </p>

              {/* Patient Details */}
              <div className="space-y-1 pt-2">
                <h3 className="text-lg font-black text-slate-900">{activeReview.name}</h3>
                <div className="text-xs font-bold text-blue-600">
                  Treatment: {activeReview.treatment} • Treated by {activeReview.doctor}
                </div>
                <div className="text-[11px] text-slate-400 font-medium">
                  {activeReview.location} • {activeReview.date}
                </div>
              </div>
            </div>
          </div>

          {/* Carousel Navigation Controls (Screenshot 3) */}
          <div className="flex items-center justify-between pt-8 mt-6 border-t border-slate-100">
            {/* Pagination Dots */}
            <div className="flex items-center space-x-2">
              {patientReviewsList.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setReviewIdx(idx)}
                  className={`h-2.5 rounded-full transition-all ${
                    reviewIdx === idx ? 'w-8 bg-blue-600' : 'w-2.5 bg-slate-200 hover:bg-slate-300'
                  }`}
                />
              ))}
            </div>

            {/* Navigation Arrows */}
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setReviewIdx((prev) => (prev === 0 ? patientReviewsList.length - 1 : prev - 1))}
                className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors font-bold text-base"
              >
                ‹
              </button>
              <button
                onClick={() => setReviewIdx((prev) => (prev === patientReviewsList.length - 1 ? 0 : prev + 1))}
                className="w-10 h-10 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center transition-colors font-bold text-base"
              >
                ›
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white">Patient Information & FAQs</h2>
        </div>

        <div className="space-y-3">
          {HOSPITAL_FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div key={idx} className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-sm">
                <button
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between text-xs font-extrabold text-slate-900 dark:text-white"
                >
                  <span>{faq.question}</span>
                  <ChevronDown className={`w-4 h-4 text-blue-600 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white rounded-3xl p-8 sm:p-12 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left max-w-xl">
            <h3 className="text-2xl font-black">Subscribe to Medicare Plus Health Newsletter</h3>
            <p className="text-xs text-blue-200">Get monthly expert health tips, preventive checkup discounts, and medical news directly in your inbox.</p>
          </div>

          <form onSubmit={handleNewsletterSubmit} className="flex items-center w-full md:w-auto gap-2">
            <input
              type="email"
              placeholder="Enter your email address..."
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              className="px-4 py-3.5 rounded-2xl bg-white/10 border border-white/20 text-xs text-white placeholder-slate-400 outline-none focus:ring-2 focus:ring-blue-400 w-full sm:w-72"
            />
            <button
              type="submit"
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg flex-shrink-0"
            >
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};
