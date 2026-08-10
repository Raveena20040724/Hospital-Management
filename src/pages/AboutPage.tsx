import React from 'react';
import { Seo } from '../components/common/Seo';
import { HOSPITAL_STATS } from '../data/mockData';
import { Award, ShieldCheck, Heart, Building2, UserCheck, Stethoscope } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-left">
      <Seo
        title="About Medicare Plus Hospital | NABH & JCI Accredited Medical Center"
        description="Learn about Medicare Plus Hospital, our 25-year legacy of clinical excellence, 500+ beds, robotic surgical equipment, and patient-first healthcare."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          About Medicare Plus Hospital
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          25 Years of Clinical Leadership & Innovation
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed">
          Founded in 2001, Medicare Plus Hospital has grown into a premier 500-bed multispecialty research institute delivering advanced medical care, robotic joint surgery, and comprehensive cancer therapies.
        </p>
      </div>

      {/* Grid Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-blue-500/10 text-blue-600 flex items-center justify-center text-xl">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">International Accreditations</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Accredited by both NABH (National Accreditation Board for Hospitals) and JCI (Joint Commission International) for quality patient safety.
          </p>
        </div>

        <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 flex items-center justify-center text-xl">
            <Stethoscope className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">150+ Renowned Consultants</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Our medical staff includes international fellowship doctors, chief surgical oncologists, and interventional cardiologists.
          </p>
        </div>

        <div className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-xl">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Robotic & Hybrid OTs</h3>
          <p className="text-xs text-slate-500 leading-relaxed">
            Equipped with DaVinci robotic surgical assistants, 3T MRI imaging, LINAC radiation suites, and 24/7 automated pathology labs.
          </p>
        </div>
      </div>
    </div>
  );
};
