import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { LOGISTICS_SERVICES } from '../data/mockData';
import { QuoteForm } from '../components/forms/QuoteForm';
import {
  CheckCircle2,
  Clock,
  MapPin,
  Truck,
  DollarSign,
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  Plus,
  Minus,
  HelpCircle
} from 'lucide-react';

export const ServiceDetailsPage: React.FC = () => {
  const { serviceId } = useParams<{ serviceId: string }>();
  const navigate = useNavigate();

  const service = LOGISTICS_SERVICES.find(s => s.id === serviceId) || LOGISTICS_SERVICES[0];
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="space-y-16 pb-16">
      <Seo title={`${service.title} | SwiftRoute Logistics Service Details`} />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <Link
            to="/services"
            className="inline-flex items-center space-x-2 text-brand-orange text-xs font-bold hover:underline mb-2"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Logistics Services</span>
          </Link>
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2">
              <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
                {service.category} service
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-white">
                {service.title}
              </h1>
            </div>

            <div className="bg-navy-900 p-5 rounded-2xl border border-navy-800 space-y-1 shrink-0">
              <div className="text-xs text-slate-400">Starting Tariff:</div>
              <div className="text-2xl font-black text-brand-orange font-mono">
                {service.pricingStartingAt}
              </div>
              <div className="text-[11px] text-slate-400 flex items-center space-x-1">
                <Clock className="w-3.5 h-3.5 text-brand-orange" />
                <span>Timelines: {service.deliveryTimelines}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Grid: Details Left, Quote Right */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Col: Overview & Benefits */}
        <div className="lg:col-span-7 space-y-12">
          
          {/* Main Hero Image */}
          <div className="rounded-3xl overflow-hidden shadow-2xl border border-slate-200 dark:border-navy-700 h-[380px]">
            <img
              src={service.image}
              alt={service.title}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Overview */}
          <div className="space-y-4">
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Service Overview
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
              {service.fullDescription}
            </p>
          </div>

          {/* Key Benefits */}
          <div className="bg-white dark:bg-navy-900 p-8 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-xl space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Key Strategic Benefits
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {service.benefits.map((b, idx) => (
                <div key={idx} className="flex items-start space-x-3 p-3 rounded-xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800">
                  <CheckCircle2 className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                  <span className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Operational Process */}
          <div className="space-y-4">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Operational Process & Workflow
            </h3>
            <div className="space-y-3">
              {service.processSteps.map((step, idx) => (
                <div key={idx} className="flex items-center space-x-4 p-4 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700">
                  <span className="w-8 h-8 rounded-xl bg-brand-orange text-white font-mono font-bold flex items-center justify-center text-sm shrink-0">
                    0{idx + 1}
                  </span>
                  <span className="text-sm font-bold text-slate-800 dark:text-slate-200">{step}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Coverage & Suitable Vehicles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            
            <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 space-y-3">
              <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <MapPin className="w-5 h-5 text-brand-orange" />
                <span>Coverage Areas</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {service.coverageAreas.map((cov, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span>{cov}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 space-y-3">
              <h4 className="font-extrabold text-base text-slate-900 dark:text-white flex items-center space-x-2">
                <Truck className="w-5 h-5 text-brand-orange" />
                <span>Suitable Fleet</span>
              </h4>
              <ul className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
                {service.vehicleTypes.map((vh, idx) => (
                  <li key={idx} className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange" />
                    <span>{vh}</span>
                  </li>
                ))}
              </ul>
            </div>

          </div>

          {/* Service FAQs */}
          {service.faqs && service.faqs.length > 0 && (
            <div className="space-y-4 pt-4">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                <HelpCircle className="w-5 h-5 text-brand-orange" />
                <span>Service FAQs</span>
              </h3>
              <div className="space-y-3">
                {service.faqs.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div key={idx} className="bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 overflow-hidden">
                      <button
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left font-bold text-sm text-slate-900 dark:text-white flex items-center justify-between"
                      >
                        <span>{faq.question}</span>
                        {isOpen ? <Minus className="w-4 h-4 text-brand-orange" /> : <Plus className="w-4 h-4 text-slate-400" />}
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-4 text-xs text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-navy-800 pt-2">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

        </div>

        {/* Right Col: Quote Request Form Embed */}
        <div className="lg:col-span-5">
          <div className="sticky top-28">
            <QuoteForm preselectedService={service.title} />
          </div>
        </div>

      </section>
    </div>
  );
};
