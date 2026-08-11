import React, { useState } from 'react';
import { MEDICAL_SERVICES } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import {
  Ambulance,
  Activity,
  FlaskConical,
  Scan,
  Scissors,
  Pill,
  Truck,
  ShieldCheck,
  Droplet,
  HeartPulse,
  Home,
  Video,
  CheckCircle2,
  ArrowRight,
  X
} from 'lucide-react';
import { MedicalService } from '../types';

const iconMap: Record<string, React.ReactNode> = {
  Ambulance: <Ambulance className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Activity: <Activity className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  FlaskConical: <FlaskConical className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Scan: <Scan className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Scissors: <Scissors className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Pill: <Pill className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Truck: <Truck className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  ShieldCheck: <ShieldCheck className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Droplet: <Droplet className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  HeartPulse: <HeartPulse className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Home: <Home className="w-8 h-8 text-blue-600 dark:text-blue-400" />,
  Video: <Video className="w-8 h-8 text-blue-600 dark:text-blue-400" />
};

export const ServicesPage: React.FC = () => {
  const { openBookingModal } = useAppointment();
  const [selectedService, setSelectedService] = useState<MedicalService | null>(null);

  return (
    <>
      <Seo
        title="Medical Services | Medicare Plus Multispeciality Hospital"
        description="Explore 24/7 Emergency Care, ICU, Diagnostics, Surgery, Pharmacy, Ambulance, Telemedicine, Blood Bank, and Preventive Checkup services."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Page Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              World-Class Healthcare Services
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Comprehensive Medical Services
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Equipped with modern medical technology, 24/7 emergency care, advanced surgical robotics, digital diagnostics, and compassionate healthcare professionals.
            </p>
          </div>

          {/* Medical Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {MEDICAL_SERVICES.map((service) => (
              <div
                key={service.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm hover:shadow-xl transition-all border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="relative h-48 rounded-2xl overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute top-3 left-3 w-12 h-12 rounded-2xl bg-white/90 dark:bg-slate-950/90 backdrop-blur-md flex items-center justify-center shadow-lg">
                      {iconMap[service.iconName] || <Activity className="w-6 h-6 text-blue-600" />}
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {service.category}
                    </span>
                    <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                      {service.name}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 line-clamp-2 leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  <div className="space-y-1.5 pt-2">
                    {service.keyBenefits.slice(0, 2).map((benefit, idx) => (
                      <div key={idx} className="flex items-center space-x-2 text-xs text-slate-700 dark:text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 flex-shrink-0" />
                        <span>{benefit}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-6 flex items-center gap-3 border-t border-slate-100 dark:border-slate-800 mt-6">
                  <button
                    onClick={() => setSelectedService(service)}
                    className="flex-1 py-2.5 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white font-extrabold text-xs rounded-xl transition-colors flex items-center justify-center space-x-1"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => openBookingModal(service.name)}
                    className="py-2.5 px-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs rounded-xl hover:from-blue-700 hover:to-indigo-700 shadow transition-all"
                  >
                    Book
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedService(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center">
                {iconMap[selectedService.iconName]}
              </div>
              <div>
                <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-wider">
                  {selectedService.category}
                </span>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  {selectedService.name}
                </h3>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedService.description}
            </p>

            <div className="space-y-2">
              <h4 className="text-xs font-black uppercase text-slate-900 dark:text-white">Key Features & Benefits</h4>
              {selectedService.keyBenefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center space-x-2 text-xs font-semibold text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 flex items-center justify-end space-x-3">
              <button
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
              >
                Close
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  openBookingModal(selectedService.name);
                }}
                className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md"
              >
                Book Service
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
