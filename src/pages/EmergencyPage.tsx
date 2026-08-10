import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import { PhoneCall, ShieldAlert, Ambulance, Clock, MapPin, CheckCircle2 } from 'lucide-react';

export const EmergencyPage: React.FC = () => {
  const { activeEmergency, dispatchAmbulance, cancelEmergency } = useAppointment();

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [emergencyType, setEmergencyType] = useState('Cardiac Arrest / Chest Pain');

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !phone || !location) {
      alert('Please fill out patient name, phone, and emergency pickup location.');
      return;
    }
    dispatchAmbulance(patientName, phone, location, emergencyType);
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      <Seo
        title="24/7 Trauma Emergency & ICU Ambulance Hotline | Medicare Plus Hospital"
        description="Immediate 24/7 cardiac, stroke, accident & trauma emergency ambulance dispatch. Hotline: +1 (800) 555-9111."
      />

      {/* Emergency Header Banner */}
      <div className="p-8 bg-gradient-to-r from-rose-900 via-red-800 to-rose-950 text-white rounded-3xl shadow-2xl space-y-4">
        <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-white/20 rounded-full text-xs font-bold uppercase tracking-wider animate-pulse">
          <ShieldAlert className="w-4 h-4 text-rose-200" />
          <span>24/7 Level-1 Trauma Emergency Active</span>
        </div>

        <h1 className="text-3xl sm:text-4xl font-black">24/7 Cardiac & Trauma Emergency Center</h1>
        <p className="text-xs sm:text-sm text-rose-100 max-w-2xl leading-relaxed">
          Call our Emergency Hotline at <a href="tel:+18005559111" className="font-extrabold underline text-white">+1 (800) 555-9111</a> for immediate mobile ICU ambulance dispatch with cardiac monitor, ventilator, and trained paramedic staff on board.
        </p>
      </div>

      {/* Active Ambulance Tracking Status Card */}
      {activeEmergency ? (
        <div className="p-8 bg-rose-500/10 border-2 border-rose-500 rounded-3xl space-y-4 text-slate-900 dark:text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Ambulance className="w-8 h-8 text-rose-600 animate-bounce" />
              <div>
                <h3 className="text-lg font-extrabold">ICU Ambulance Dispatched ({activeEmergency.ambulanceId})</h3>
                <p className="text-xs text-rose-600 font-bold">Estimated Arrival Time: ~{activeEmergency.etaMinutes} Minutes</p>
              </div>
            </div>
            <button
              onClick={cancelEmergency}
              className="px-4 py-2 bg-slate-900 text-white text-xs font-bold rounded-xl"
            >
              Cancel Request
            </button>
          </div>

          <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl text-xs space-y-2">
            <div>Patient: <span className="font-bold">{activeEmergency.patientName}</span></div>
            <div>Pickup Location: <span className="font-bold">{activeEmergency.location}</span></div>
            <div>Emergency Nature: <span className="font-bold text-rose-600">{activeEmergency.emergencyType}</span></div>
          </div>
        </div>
      ) : (
        /* Dispatch Form */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
            <div>
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Request Emergency ICU Ambulance</h3>
              <p className="text-xs text-slate-500">Dispatch nearest mobile ICU unit directly to your location.</p>
            </div>

            <form onSubmit={handleDispatch} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Nature of Emergency *
                </label>
                <select
                  value={emergencyType}
                  onChange={(e) => setEmergencyType(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                >
                  <option value="Cardiac Arrest / Severe Chest Pain">Cardiac Arrest / Severe Chest Pain</option>
                  <option value="Stroke / Unconsciousness / Seizure">Stroke / Sudden Paralysis / Seizure</option>
                  <option value="Road Accident & Severe Trauma">Road Accident & Severe Trauma</option>
                  <option value="Respiratory Distress / Oxygen Loss">Respiratory Distress / Asthma Crisis</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Patient Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={patientName}
                    onChange={(e) => setPatientName(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Contact Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (800) 555-0199"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Exact Pickup Location / Address *
                </label>
                <input
                  type="text"
                  required
                  placeholder="Street address, building, landmark..."
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2"
              >
                <Ambulance className="w-5 h-5" />
                <span>Dispatch ICU Ambulance Instantly</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-5 space-y-6 text-slate-900 dark:text-white">
            <div className="p-6 bg-slate-100 dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-extrabold">Emergency Capabilities</h3>
              <ul className="space-y-3 text-xs text-slate-600 dark:text-slate-400">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>24/7 Cardiac Cath Lab on Standby</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>Dedicated Stroke ICU & Neuro-Thrombectomy Unit</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span>Level-3 Neonatal Intensive Care Unit (NICU)</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
