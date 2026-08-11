import React, { useState } from 'react';
import { HEALTH_PACKAGES } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  ShieldCheck,
  CheckCircle2,
  Clock,
  User,
  Heart,
  Sparkles,
  Search,
  Calendar
} from 'lucide-react';
import { HealthPackage } from '../types';

export const HealthPackagesPage: React.FC = () => {
  const { openBookingModal } = useAppointment();
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', 'Full Body', 'Women', 'Men', 'Senior Citizen', 'Diabetes', 'Heart'];

  const filteredPackages = selectedCategory === 'All'
    ? HEALTH_PACKAGES
    : HEALTH_PACKAGES.filter((p) => p.category === selectedCategory);

  return (
    <>
      <Seo
        title="Preventive Health Checkup Packages | Medicare Plus"
        description="Book executive health checkup packages: General Health, Women's Wellness, Men's Executive, Senior Citizen, Diabetes Screening, and Heart Protection."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              Preventive Health & Wellness
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Executive Health Packages
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Early detection is the best prevention. Choose from our comprehensive, discounted health checkup packages curated by senior medical specialists.
            </p>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs font-extrabold transition-all ${
                  selectedCategory === cat
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25 scale-105'
                    : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-blue-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Packages Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border transition-all flex flex-col justify-between relative overflow-hidden group hover:shadow-xl ${
                  pkg.isPopular
                    ? 'border-blue-500/80 dark:border-blue-500/80 ring-2 ring-blue-500/20'
                    : 'border-slate-200/80 dark:border-slate-800'
                }`}
              >
                {pkg.isPopular && (
                  <div className="absolute top-0 right-0 bg-gradient-to-l from-amber-500 to-orange-500 text-white px-4 py-1 rounded-bl-2xl text-[10px] font-black uppercase tracking-wider shadow">
                    Most Popular
                  </div>
                )}

                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {pkg.category} Checkup
                    </span>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">
                      {pkg.name}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {pkg.description}
                  </p>

                  {/* Pricing Box */}
                  <div className="p-4 rounded-2xl bg-blue-50/50 dark:bg-slate-800/50 border border-blue-100/50 dark:border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-xs text-slate-400 line-through mr-2">₹{pkg.originalPrice}</span>
                      <span className="text-2xl font-black text-slate-900 dark:text-white">₹{pkg.price}</span>
                    </div>
                    <span className="px-3 py-1 bg-emerald-500 text-white font-extrabold text-xs rounded-xl shadow-sm">
                      {pkg.discount}
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-semibold text-slate-500 dark:text-slate-400 pt-1">
                    <span className="flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-blue-600" />
                      <span>{pkg.totalTests} Included Tests</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-600" />
                      <span>{pkg.duration || '3 Hours'}</span>
                    </span>
                  </div>

                  {/* Test List */}
                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                    <span className="text-[11px] font-extrabold text-slate-900 dark:text-white uppercase tracking-wider block">
                      Includes Key Diagnostics:
                    </span>
                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                      {pkg.testsIncluded.map((test, idx) => (
                        <li key={idx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />
                          <span>{test}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  onClick={() => openBookingModal(`Package: ${pkg.name}`)}
                  className="w-full mt-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all hover:scale-105 flex items-center justify-center space-x-2"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Book Health Package</span>
                </button>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  );
};
