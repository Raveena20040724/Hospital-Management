import React from 'react';
import { Seo } from '../components/common/Seo';
import { DEPARTMENTS } from '../data/mockData';
import { useAppointment } from '../context/AppointmentContext';
import { Stethoscope, CheckCircle2, ArrowRight, PhoneCall } from 'lucide-react';

export const DepartmentsPage: React.FC = () => {
  const { openBookingModal } = useAppointment();

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      <Seo
        title="Medical Specialties & Centers of Excellence | Medicare Plus Hospital"
        description="Explore our specialized medical departments including Cardiology, Neurosurgery, Orthopedics, Pediatrics, Oncology, and Gynecology."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          Centers of Excellence
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          World-Class Medical Specialties
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed">
          Medicare Plus features 8 dedicated Centers of Excellence with state-of-the-art diagnostic ICUs, robotic surgery suites, and internationally certified doctors.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {DEPARTMENTS.map((dept) => (
          <div
            key={dept.id}
            id={dept.id}
            className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-4">
              <img
                src={dept.image}
                alt={dept.name}
                className="w-full h-56 rounded-2xl object-cover"
              />

              <div>
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{dept.name}</h2>
                  <span className="text-xs font-bold px-3 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 rounded-full">
                    {dept.roomNumber}
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">{dept.description}</p>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">Key Clinical Procedures & Therapies:</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 dark:text-slate-300">
                  {dept.keyServices.map((service, idx) => (
                    <div key={idx} className="flex items-center space-x-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 flex-shrink-0" />
                      <span>{service}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-xs">
                <span className="text-slate-400 block">Department Head:</span>
                <span className="font-extrabold text-slate-900 dark:text-white">{dept.headDoctor}</span>
              </div>

              <button
                onClick={() => openBookingModal()}
                className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all"
              >
                Book OPD Slot
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
