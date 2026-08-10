import React from 'react';
import { Seo } from '../components/common/Seo';
import { ContactForm } from '../components/forms/ContactForm';
import { QuoteForm } from '../components/forms/QuoteForm';
import { InteractiveMap } from '../components/common/InteractiveMap';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Building2,
  ShieldCheck,
  Headphones,
  Globe
} from 'lucide-react';

export const ContactPage: React.FC = () => {
  const branchLocations = [
    { city: 'Chicago HQ', address: '100 Logistics Way, Suite 500, Chicago, IL 60601', phone: '+1 (312) 555-0199', email: 'chicago@swiftroute.com' },
    { city: 'New York Branch', address: '450 Freight Ave, Newark Port Complex, NJ 07114', phone: '+1 (201) 555-0144', email: 'ny@swiftroute.com' },
    { city: 'Dallas Terminal', address: '8800 Commerce Blvd, Dallas, TX 75201', phone: '+1 (214) 555-0899', email: 'texas@swiftroute.com' },
    { city: 'Los Angeles Hub', address: '1200 Pacific Gateway, Long Beach, CA 90802', phone: '+1 (310) 555-0211', email: 'la@swiftroute.com' }
  ];

  return (
    <div className="space-y-16 pb-16">
      <Seo title="Contact SwiftRoute Logistics | Head Office & 24/7 Operations Hotline" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            24/7 Global Support
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Get in Touch with SwiftRoute
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Our logistics dispatchers, rate estimators, and customer account managers are available 24/7.
          </p>
        </div>
      </section>

      {/* Contact Cards Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-6">
        
        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-lg text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mx-auto">
            <MapPin className="w-6 h-6" />
          </div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Head Office</h4>
          <p className="text-xs text-slate-500">100 Logistics Way, Suite 500<br />Chicago, IL 60601, USA</p>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-lg text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
            <Phone className="w-6 h-6" />
          </div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Direct Line</h4>
          <p className="text-xs text-slate-500">+1 (800) 555-SWIFT<br />+1 (312) 555-0199</p>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-lg text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center mx-auto">
            <Mail className="w-6 h-6" />
          </div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Email Address</h4>
          <p className="text-xs text-slate-500">support@swiftroute-logistics.com<br />quotes@swiftroute-logistics.com</p>
        </div>

        <div className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-lg text-center space-y-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mx-auto">
            <Clock className="w-6 h-6" />
          </div>
          <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Operations Hours</h4>
          <p className="text-xs text-slate-500">Dispatch Desk: 24/7/365<br />Office: Mon-Fri 8 AM - 6 PM</p>
        </div>

      </section>

      {/* Main Form & Map Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6">
          <ContactForm />
        </div>

        <div className="lg:col-span-6 space-y-8">
          <div>
            <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
              Our Primary Logistics Terminals
            </h3>
            <p className="text-xs text-slate-500">Inspect our major regional operations hubs nationwide.</p>
          </div>

          <InteractiveMap height="h-[350px]" />

          {/* Branch Offices List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {branchLocations.map((br, idx) => (
              <div key={idx} className="p-4 bg-white dark:bg-navy-900 rounded-2xl border border-slate-200 dark:border-navy-700 text-xs space-y-1">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white text-brand-orange">{br.city}</div>
                <div className="text-slate-500">{br.address}</div>
                <div className="text-slate-400 font-mono pt-1">{br.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote Form Section anchor */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <QuoteForm />
      </section>

    </div>
  );
};
