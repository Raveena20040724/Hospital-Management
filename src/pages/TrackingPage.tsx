import React from 'react';
import { Seo } from '../components/common/Seo';
import { ShipmentTracker } from '../components/tracking/ShipmentTracker';
import { ShieldCheck, PhoneCall, Clock, MapPin } from 'lucide-react';

export const TrackingPage: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      <Seo title="Live Shipment Tracking | SwiftRoute Real-Time Telemetry" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Live Telemetry Engine
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Track & Trace Your Shipment
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Get instant real-time location updates, estimated arrival times, driver details, and digital proof of delivery.
          </p>
        </div>
      </section>

      {/* Tracking Box */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <ShipmentTracker />
      </section>

      {/* Help Banner */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white dark:bg-navy-900 p-8 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-xl grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
          
          <div className="space-y-2 p-4">
            <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center mx-auto">
              <PhoneCall className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Need Support?</h4>
            <p className="text-xs text-slate-500">Call our 24/7 hotline: +1 (800) 555-SWIFT</p>
          </div>

          <div className="space-y-2 p-4 border-y md:border-y-0 md:border-x border-slate-200 dark:border-navy-800">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center mx-auto">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">Tamper Proof Seals</h4>
            <p className="text-xs text-slate-500">Digital locks verified at every dock transition.</p>
          </div>

          <div className="space-y-2 p-4">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-500 flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="font-extrabold text-base text-slate-900 dark:text-white">98% On-Time Arrival</h4>
            <p className="text-xs text-slate-500">AI route optimization minimizes delay risk.</p>
          </div>

        </div>
      </section>

    </div>
  );
};
