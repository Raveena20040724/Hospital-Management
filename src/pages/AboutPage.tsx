import React from 'react';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import { Award, ShieldCheck, Heart, Building2, UserCheck, Stethoscope, CheckCircle2, Calendar, Target, Eye, Sparkles } from 'lucide-react';

export const AboutPage: React.FC = () => {
  const { openBookingModal } = useAppointment();

  return (
    <>
      <Seo
        title="About Us | Medicare Plus Multispeciality Hospital"
        description="Discover Medicare Plus Hospital's mission, vision, 15+ years legacy, 500+ beds, robotic surgeries, and patient-centered care."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          
          {/* Header Banner */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              About Medicare Plus
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Compassionate Care, Advanced Medicine, Better Lives
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Medicare Plus Hospital is a premier multispeciality medical center committed to providing world-class healthcare, advanced diagnostics, and compassionate patient services.
            </p>
          </div>

          {/* Mission, Vision, Values */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 text-blue-600 flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Our Mission</h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                To deliver ethical, evidence-based, and accessible multispeciality healthcare utilizing state-of-the-art medical technology while putting patient comfort and healing first.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-slate-800 text-indigo-600 flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Our Vision</h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                To be globally recognized as a premier healthcare institution for clinical excellence, robotic surgical innovation, and compassionate patient outcome benchmarks.
              </p>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 dark:bg-slate-800 text-emerald-600 flex items-center justify-center">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Core Values</h3>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                Integrity, Empathy, Precision, Continuous Learning, Hygiene Safety, and Uncompromising Commitment to Patient Well-being.
              </p>
            </div>
          </div>

          {/* Key Feature Points */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-8">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white text-center">
              Our Core Pillars of Excellence
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-xs">
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Patient-Centered Care</span>
                </div>
                <p className="text-slate-500">Every treatment protocol is tailored specifically to patient comfort and medical history.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Advanced Medical Technology</span>
                </div>
                <p className="text-slate-500">Equipped with 3T MRI, 128-Slice CT, Da Vinci Robotic Surgical Systems, and Cath Labs.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Experienced Specialists</span>
                </div>
                <p className="text-slate-500">Over 50+ senior doctors and surgeons with international fellowships and clinical expertise.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>24/7 Emergency Services</span>
                </div>
                <p className="text-slate-500">Level-1 Trauma Emergency Care with ACLS Mobile ICU Ambulances operating 24/7/365.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Affordable Healthcare</span>
                </div>
                <p className="text-slate-500">High quality care delivered with transparent pricing and cashless insurance TPA support.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800 space-y-2">
                <div className="flex items-center space-x-2 font-black text-slate-900 dark:text-white text-sm">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>Safe & Hygienic Environment</span>
                </div>
                <p className="text-slate-500">NABH & JCI certified infection control protocols with HEPA filtered air operating suites.</p>
              </div>
            </div>

            <div className="text-center pt-4">
              <button
                onClick={() => openBookingModal()}
                className="px-8 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all hover:scale-105"
              >
                Book OPD Consultation
              </button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};
