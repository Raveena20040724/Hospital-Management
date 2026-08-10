import React from 'react';
import { Seo } from '../components/common/Seo';
import { INDUSTRIES } from '../data/mockData';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const IndustriesPage: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      <Seo title="Industries We Serve | Tailored Logistics Strategies" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Industry Solutions
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Tailored Logistics Across 12 Major Sectors
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            From high-tech electronics and bio-pharma cold chain to JIT auto manufacturing and e-commerce fulfillment.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {INDUSTRIES.map((ind) => (
            <div
              key={ind.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={ind.image}
                    alt={ind.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-4 text-white text-lg font-extrabold flex items-center space-x-2">
                    <span>{ind.title}</span>
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {ind.description}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-navy-800">
                    <div className="text-[11px] font-bold uppercase text-slate-400">Key Sector Strategies:</div>
                    {ind.keySolutions.map((sol, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span>{sol}</span>
                      </div>
                    ))}
                  </div>

                  <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl text-[11px] space-y-1">
                    <span className="text-slate-400 flex items-center space-x-1">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Compliance Standard:</span>
                    </span>
                    <div className="font-bold text-slate-800 dark:text-slate-200">{ind.complianceSpecs}</div>
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0">
                <Link
                  to="/contact#quote"
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>Request {ind.title} Solution</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
