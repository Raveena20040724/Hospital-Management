import React from 'react';
import { Seo } from '../components/common/Seo';
import { HEALTH_PACKAGES, LAB_TESTS } from '../data/mockData';
import { CheckCircle2, Clock, ShieldCheck, FileText, FlaskConical } from 'lucide-react';
import { toast } from 'react-toastify';

export const LabTestsPage: React.FC = () => {
  const handleBookTest = (testName: string) => {
    toast.success(`Booking request received for ${testName}. Our lab coordinator will call you for home sample collection.`);
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 text-left">
      <Seo
        title="Diagnostic Labs & Health Packages | Medicare Plus Hospital"
        description="Book full body health checkups, blood tests, thyroid profiles, lipid screens, and CT scan appointments online."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          24/7 Diagnostics & Pathology
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          Full Body Checkups & Diagnostic Tests
        </h1>
        <p className="text-sm text-slate-500">
          NABL accredited automated pathology lab with home sample pickup and digital reports within 6 hours.
        </p>
      </div>

      {/* Health Checkup Packages Section */}
      <section className="space-y-8">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white border-l-4 border-blue-600 pl-3">
          Popular Health Screening Packages
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {HEALTH_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-6"
            >
              <div className="space-y-4">
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">{pkg.category}</span>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{pkg.name}</h3>

                <div className="flex items-baseline space-x-2">
                  <span className="text-3xl font-black text-slate-900 dark:text-white">${pkg.price}</span>
                  <span className="text-xs text-slate-400 line-through">${pkg.originalPrice}</span>
                  <span className="text-xs font-bold text-emerald-500">{pkg.discount}</span>
                </div>

                <p className="text-xs text-slate-500">{pkg.description}</p>

                <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300">
                  {pkg.testsIncluded.map((t, i) => (
                    <li key={i} className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                onClick={() => handleBookTest(pkg.name)}
                className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all"
              >
                Book Package Online
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Individual Diagnostic Blood Tests */}
      <section className="space-y-8">
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white border-l-4 border-blue-600 pl-3">
          Individual Blood & Pathology Tests
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LAB_TESTS.map((test) => (
            <div
              key={test.id}
              className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-lg space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 rounded-full">
                    {test.category}
                  </span>
                  <span className="text-xs font-semibold text-slate-400">{test.reportDeliveryTime}</span>
                </div>

                <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{test.name}</h3>
                <p className="text-xs text-slate-500 leading-relaxed">{test.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-lg font-black text-slate-900 dark:text-white">${test.price}</span>
                  <span className="text-xs text-slate-400 line-through ml-1">${test.originalPrice}</span>
                </div>

                <button
                  onClick={() => handleBookTest(test.name)}
                  className="px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Book Test
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
