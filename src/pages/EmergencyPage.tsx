import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { useAppointment } from '../context/AppointmentContext';
import { PhoneCall, ShieldAlert, Ambulance, Clock, MapPin, CheckCircle2, HeartPulse, Cross } from 'lucide-react';
import { toast } from 'react-toastify';

export const EmergencyPage: React.FC = () => {
  const { activeEmergency, dispatchAmbulance, cancelEmergency } = useAppointment();

  const [patientName, setPatientName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [emergencyType, setEmergencyType] = useState('Cardiac Arrest / Chest Pain');

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !phone || !location) {
      toast.error('Please enter patient name, phone, and pickup location.');
      return;
    }
    dispatchAmbulance(patientName, phone, location, emergencyType);
    toast.success('ACLS ICU Ambulance Dispatched! Driver will call +91 ' + phone);
  };

  const ambulanceFleet = [
    {
      type: 'Basic Life Support (BLS)',
      description: 'First-aid, oxygen cylinder, stretcher, paramedic',
      responseTime: '10 - 15 Mins',
      status: 'Available 24/7'
    },
    {
      type: 'Advanced Life Support (ACLS)',
      description: 'ECG, Defibrillator, Syringe Pump, Emergency Drugs',
      responseTime: '12 - 15 Mins',
      status: 'Available 24/7'
    },
    {
      type: 'Mobile ICU Ambulance',
      description: 'Invasive Ventilator, Multi-Para Monitor, Intensivist Doctor',
      responseTime: '15 Mins',
      status: 'High Priority'
    },
    {
      type: 'Neonatal & Pediatric Transport',
      description: 'Transport Incubator, Newborn Resuscitation Unit',
      responseTime: '15 Mins',
      status: 'Available 24/7'
    }
  ];

  return (
    <>
      <Seo
        title="24/7 Trauma Emergency & Ambulance Service | Medicare Plus"
        description="24/7 emergency care, cardiac arrest response, stroke unit, mobile ICU ambulance dispatch. Helpline: +91 98765 43210."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* High Visibility Red Emergency Header */}
          <div className="p-8 sm:p-12 bg-gradient-to-r from-red-900 via-rose-800 to-red-950 text-white rounded-3xl shadow-2xl space-y-6 relative overflow-hidden border border-red-700/50">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-3 text-center md:text-left">
                <div className="inline-flex items-center space-x-2 px-3.5 py-1 bg-red-600 rounded-full text-xs font-black uppercase tracking-wider animate-pulse">
                  <ShieldAlert className="w-4 h-4 text-white" />
                  <span>24/7 Level-1 Trauma Emergency Active</span>
                </div>
                <h1 className="text-3xl sm:text-5xl font-black">
                  Emergency & Critical Trauma Center
                </h1>
                <p className="text-xs sm:text-sm text-red-100 max-w-2xl leading-relaxed">
                  Call our Emergency Hotline immediately for instant cardiac, stroke, and trauma care or ambulance dispatch.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row items-center gap-3">
                <a
                  href="tel:+919876543210"
                  className="px-6 py-4 bg-white text-red-700 hover:bg-red-50 font-black text-sm uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-2 transition-transform hover:scale-105"
                >
                  <PhoneCall className="w-5 h-5 text-red-600 animate-bounce" />
                  <span>Call Hotline: +91 98765 43210</span>
                </a>
              </div>
            </div>

            <div className="pt-4 border-t border-red-800/80 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-semibold text-red-100">
              <div>• 24/7 Cath Lab Standby</div>
              <div>• Stroke Thrombectomy Unit</div>
              <div>• Level-3 NICU & PICU</div>
              <div>• Blood Bank & Trauma OR</div>
            </div>
          </div>

          {/* Active Ambulance Tracking Status */}
          {activeEmergency ? (
            <div className="p-8 bg-rose-500/10 border-2 border-rose-500 rounded-3xl space-y-4 text-slate-900 dark:text-white animate-in fade-in">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <div className="w-14 h-14 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-lg">
                    <Ambulance className="w-8 h-8 animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-slate-900 dark:text-white">
                      Mobile ICU Ambulance Dispatched ({activeEmergency.ambulanceId})
                    </h3>
                    <p className="text-xs text-rose-600 font-extrabold">
                      Estimated Time of Arrival (ETA): ~{activeEmergency.etaMinutes} Minutes
                    </p>
                  </div>
                </div>

                <button
                  onClick={cancelEmergency}
                  className="px-5 py-2.5 bg-slate-900 text-white text-xs font-bold rounded-xl hover:bg-slate-800"
                >
                  Cancel Ambulance Request
                </button>
              </div>

              <div className="p-4 bg-white dark:bg-slate-900 rounded-2xl text-xs space-y-2 border border-slate-200 dark:border-slate-800">
                <div>Patient Name: <span className="font-bold">{activeEmergency.patientName}</span></div>
                <div>Pickup Address: <span className="font-bold">{activeEmergency.location}</span></div>
                <div>Emergency Nature: <span className="font-extrabold text-rose-600">{activeEmergency.emergencyType}</span></div>
              </div>
            </div>
          ) : (
            /* Dispatch Form & Ambulance Fleet */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Request Form */}
              <div className="lg:col-span-7 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
                <div>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white">Request Emergency ICU Ambulance</h3>
                  <p className="text-xs text-slate-500">Dispatch nearest mobile ICU unit directly to your pickup location.</p>
                </div>

                <form onSubmit={handleDispatch} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Nature of Emergency *
                    </label>
                    <select
                      value={emergencyType}
                      onChange={(e) => setEmergencyType(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                    >
                      <option value="Cardiac Arrest / Severe Chest Pain">Cardiac Arrest / Severe Chest Pain</option>
                      <option value="Stroke / Sudden Paralysis / Seizure">Stroke / Sudden Paralysis / Seizure</option>
                      <option value="Road Accident & Trauma Surgery">Road Accident & Trauma Surgery</option>
                      <option value="Respiratory Failure / Severe Asthma">Respiratory Failure / Severe Asthma</option>
                      <option value="Obstetric & High Risk Maternity">Obstetric & High Risk Maternity</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Patient Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="e.g. Robert Vance"
                        value={patientName}
                        onChange={(e) => setPatientName(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Contact Phone Number *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="10-digit phone number"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Exact Pickup Address / Landmark *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Street address, building, colony..."
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2"
                  >
                    <Ambulance className="w-5 h-5" />
                    <span>Dispatch Emergency Ambulance Now</span>
                  </button>
                </form>
              </div>

              {/* Ambulance Fleet Cards */}
              <div className="lg:col-span-5 space-y-4">
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Medicare Plus Ambulance Fleet</h3>
                
                <div className="space-y-3">
                  {ambulanceFleet.map((fleet, idx) => (
                    <div key={idx} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-1.5 text-xs">
                      <div className="flex items-center justify-between">
                        <h4 className="font-black text-slate-900 dark:text-white">{fleet.type}</h4>
                        <span className="px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-extrabold text-[10px]">
                          {fleet.status}
                        </span>
                      </div>
                      <p className="text-slate-500">{fleet.description}</p>
                      <div className="flex items-center space-x-1 text-slate-400 font-semibold pt-1">
                        <Clock className="w-3.5 h-3.5 text-blue-600" />
                        <span>Avg Response Time: {fleet.responseTime}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

        </div>
      </div>
    </>
  );
};
