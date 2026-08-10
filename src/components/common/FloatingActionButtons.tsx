import React from 'react';
import { PhoneCall, Calendar } from 'lucide-react';
import { useAppointment } from '../../context/AppointmentContext';

export const FloatingActionButtons: React.FC = () => {
  const { openBookingModal } = useAppointment();

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3 font-sans">
      
      {/* Floating Book Appointment Trigger */}
      <button
        onClick={() => openBookingModal()}
        className="w-14 h-14 rounded-full bg-blue-600 hover:bg-blue-700 text-white shadow-2xl hover:scale-110 transition-all border border-blue-400 flex items-center justify-center group"
        title="Book OPD Doctor Appointment"
      >
        <Calendar className="w-6 h-6 text-white group-hover:rotate-12 transition-transform" />
        <span className="absolute right-16 bg-slate-900 text-white text-xs font-bold py-1.5 px-3.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          Book Doctor OPD Slot
        </span>
      </button>

      {/* Floating 24/7 Trauma Emergency Hotline Button */}
      <a
        href="tel:+18005559111"
        className="w-14 h-14 rounded-full bg-rose-600 hover:bg-rose-700 text-white shadow-2xl hover:scale-110 transition-all border border-rose-400 flex items-center justify-center group animate-pulse"
        title="Call 24/7 Emergency Trauma Hotline"
      >
        <PhoneCall className="w-6 h-6 text-white" />
        <span className="absolute right-16 bg-rose-900 text-white text-xs font-bold py-1.5 px-3.5 rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          24/7 Trauma Hotline (+1 800 555-9111)
        </span>
      </a>

    </div>
  );
};
