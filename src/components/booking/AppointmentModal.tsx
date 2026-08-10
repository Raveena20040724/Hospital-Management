import React, { useState } from 'react';
import { useAppointment } from '../../context/AppointmentContext';
import { DOCTORS } from '../../data/mockData';
import { Doctor, Appointment } from '../../types';
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  CheckCircle2,
  Stethoscope,
  Building2,
  FileText,
  ShieldCheck
} from 'lucide-react';

export const AppointmentModal: React.FC = () => {
  const { isBookingOpen, closeBookingModal, selectedDoctor, bookAppointment } = useAppointment();

  const [chosenDoctorId, setChosenDoctorId] = useState<string>(selectedDoctor?.id || DOCTORS[0].id);
  const [chosenDate, setChosenDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [chosenTimeSlot, setChosenTimeSlot] = useState<string>('09:30 AM');

  // Patient Info
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<number>(30);
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [symptoms, setSymptoms] = useState('');

  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);

  if (!isBookingOpen) return null;

  const currentDoctor: Doctor = DOCTORS.find((d) => d.id === chosenDoctorId) || selectedDoctor || DOCTORS[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) {
      alert('Please fill out patient name and contact phone number.');
      return;
    }

    const apt = bookAppointment(
      currentDoctor.id,
      chosenDate,
      chosenTimeSlot,
      patientName,
      patientAge,
      patientGender,
      patientPhone,
      patientEmail,
      symptoms
    );

    setCreatedAppointment(apt);
  };

  const handleReset = () => {
    setCreatedAppointment(null);
    closeBookingModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-2xl bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden my-8">
        
        {/* Header */}
        <div className="px-6 py-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 bg-white/10 rounded-2xl">
              <Stethoscope className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-extrabold">Book Doctor OPD Appointment</h3>
              <p className="text-xs text-blue-100 font-medium">Instant Token & Confirmed Consultation Slot</p>
            </div>
          </div>
          <button
            onClick={closeBookingModal}
            className="p-2 rounded-full hover:bg-white/20 text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {createdAppointment ? (
          /* Confirmation Pass Screen */
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase rounded-full">
                Appointment Token Code
              </span>
              <h2 className="text-3xl font-black text-slate-900 dark:text-white mt-2 font-mono tracking-wider">
                {createdAppointment.tokenNumber}
              </h2>
            </div>

            <div className="p-6 bg-slate-50 dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">Doctor:</span>
                <span className="font-bold text-slate-900 dark:text-white">{createdAppointment.doctorName} ({createdAppointment.department})</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">Patient:</span>
                <span className="font-bold text-slate-900 dark:text-white">{createdAppointment.patientName} ({createdAppointment.patientAge} yrs, {createdAppointment.patientGender})</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <span className="text-slate-500">Date & Slot:</span>
                <span className="font-bold text-blue-600 dark:text-blue-400">{createdAppointment.date} at {createdAppointment.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Contact:</span>
                <span className="font-mono text-slate-900 dark:text-white">{createdAppointment.patientPhone}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all"
            >
              Done & Close Window
            </button>
          </div>
        ) : (
          /* Form Screen */
          <form onSubmit={handleSubmit} className="p-6 space-y-5 text-left max-h-[80vh] overflow-y-auto">
            {/* Doctor Selection */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Select Specialist Doctor
              </label>
              <select
                value={chosenDoctorId}
                onChange={(e) => setChosenDoctorId(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              >
                {DOCTORS.map((doc) => (
                  <option key={doc.id} value={doc.id}>
                    {doc.name} - {doc.department} (${doc.consultationFee})
                  </option>
                ))}
              </select>
            </div>

            {/* Doctor Info Card */}
            <div className="p-4 bg-blue-50 dark:bg-blue-950/40 rounded-2xl border border-blue-200 dark:border-blue-900/50 flex items-center space-x-4">
              <img
                src={currentDoctor.image}
                alt={currentDoctor.name}
                className="w-14 h-14 rounded-2xl object-cover"
              />
              <div className="text-xs space-y-0.5">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">{currentDoctor.name}</div>
                <div className="text-blue-600 dark:text-blue-400 font-semibold">{currentDoctor.qualification}</div>
                <div className="text-slate-500">Consultation Fee: <span className="font-bold text-emerald-600">${currentDoctor.consultationFee}</span></div>
              </div>
            </div>

            {/* Date and Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Appointment Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="date"
                    required
                    value={chosenDate}
                    onChange={(e) => setChosenDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Time Slot *
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <select
                    value={chosenTimeSlot}
                    onChange={(e) => setChosenTimeSlot(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="09:00 AM">09:00 AM - Morning Slot</option>
                    <option value="09:30 AM">09:30 AM - Morning Slot</option>
                    <option value="11:00 AM">11:00 AM - Morning Slot</option>
                    <option value="02:30 PM">02:30 PM - Afternoon Slot</option>
                    <option value="04:00 PM">04:00 PM - Evening Slot</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Patient Name and Age */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-8">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Patient Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Johnathan Doe"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div className="sm:col-span-4">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Age *
                </label>
                <input
                  type="number"
                  required
                  min={1}
                  max={120}
                  value={patientAge}
                  onChange={(e) => setPatientAge(Number(e.target.value))}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Phone & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Contact Phone *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (800) 555-0199"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="patient@example.com"
                  value={patientEmail}
                  onChange={(e) => setPatientEmail(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Symptoms */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                Primary Symptoms / Health Concern
              </label>
              <textarea
                rows={2}
                placeholder="Describe your current health issue..."
                value={symptoms}
                onChange={(e) => setSymptoms(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2"
            >
              <ShieldCheck className="w-5 h-5" />
              <span>Confirm & Generate Digital OPD Token</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
