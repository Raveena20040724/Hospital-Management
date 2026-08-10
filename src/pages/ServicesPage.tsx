import React, { useState, useMemo } from 'react';
import { Seo } from '../components/common/Seo';
import { LOGISTICS_SERVICES } from '../data/mockData';
import { LogisticsService } from '../types';
import {
  Truck,
  Plane,
  Ship,
  Search,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
  ShieldCheck,
  Building2,
  Zap
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const ServicesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredServices = useMemo(() => {
    return LOGISTICS_SERVICES.filter((srv) => {
      const matchCat = selectedCategory === 'all' || srv.category === selectedCategory;
      const matchQuery =
        srv.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        srv.keyFeatures.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchQuery;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="space-y-16 pb-16">
      <Seo title="Logistics Services | SwiftRoute Road, Air, Sea & Storage Freight" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase">
            Our Logistics Services
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Complete Transport & Supply Chain Solutions
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            From road freight and cold-chain storage to global ocean containers and same-day express delivery.
          </p>
        </div>
      </section>

      {/* Search & Category Filter Controls */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-navy-900 p-4 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-lg">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            {[
              { id: 'all', label: 'All Services' },
              { id: 'freight', label: 'Freight Transport' },
              { id: 'warehousing', label: 'Warehousing & Storage' },
              { id: 'delivery', label: 'Express & Last Mile' },
              { id: 'supply-chain', label: 'Supply Chain & Customs' }
            ].map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                    : 'bg-slate-100 dark:bg-navy-950 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
            <input
              type="text"
              placeholder="Search services or features..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
            />
          </div>

        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((srv) => (
            <div
              key={srv.id}
              id={srv.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  <span className="absolute top-4 right-4 px-3 py-1 bg-navy-950/80 backdrop-blur-md text-brand-orange text-xs font-bold rounded-full">
                    {srv.pricingStartingAt}
                  </span>
                </div>

                <div className="p-6 space-y-4">
                  <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors">
                    {srv.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {srv.shortDescription}
                  </p>

                  <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-navy-800">
                    <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      Key Highlights:
                    </div>
                    {srv.keyFeatures.map((ft, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                        <span>{ft}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 space-y-2">
                <Link
                  to={`/services/${srv.id}`}
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors"
                >
                  <span>View Service Details & Pricing</span>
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
