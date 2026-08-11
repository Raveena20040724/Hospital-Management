import React, { useState } from 'react';
import { useAppointment } from '../../context/AppointmentContext';
import { DOCTORS, DEPARTMENTS } from '../../data/mockData';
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

  const [department, setDepartment] = useState<string>(
    selectedDoctor?.department || DEPARTMENTS[0].name
  );
  const [chosenDoctorId, setChosenDoctorId] = useState<string>(selectedDoctor?.id || '');
  const [chosenDate, setChosenDate] = useState<string>(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [chosenTimeSlot, setChosenTimeSlot] = useState<string>('09:30 AM');

  // Sync state when modal is opened or selectedDoctor changes
  React.useEffect(() => {
    if (isBookingOpen && selectedDoctor) {
      setDepartment(selectedDoctor.department);
      setChosenDoctorId(selectedDoctor.id);
    }
  }, [isBookingOpen, selectedDoctor]);

  // Patient Info
  const [patientName, setPatientName] = useState('');
  const [patientAge, setPatientAge] = useState<string>('');
  const [patientGender, setPatientGender] = useState<'Male' | 'Female' | 'Other'>('Male');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [symptoms, setSymptoms] = useState('');

  const [createdAppointment, setCreatedAppointment] = useState<Appointment | null>(null);

  if (!isBookingOpen) return null;

  const filteredDoctors = DOCTORS.filter((d) =>
    department ? d.department.toLowerCase().includes(department.toLowerCase()) || department.toLowerCase().includes(d.department.toLowerCase()) : true
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!patientName || !patientPhone) {
      alert('Please fill out your full name and contact phone number.');
      return;
    }

    const docId = chosenDoctorId || (filteredDoctors[0]?.id || DOCTORS[0].id);

    const apt = bookAppointment(
      docId,
      chosenDate,
      chosenTimeSlot,
      patientName,
      Number(patientAge) || 30,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md overflow-y-auto animate-fade-in">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border border-slate-200 overflow-hidden my-6 p-6 sm:p-10 text-left space-y-6">
        
        {/* Close Button */}
        <button
          onClick={closeBookingModal}
          className="absolute top-6 right-6 p-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors z-20"
        >
          <X className="w-5 h-5" />
        </button>

        {createdAppointment ? (
          /* Confirmation Token Screen */
          <div className="py-8 text-center space-y-6 max-w-md mx-auto">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div>
              <span className="px-3 py-1 bg-blue-50 text-blue-600 text-xs font-black uppercase rounded-full">
                Appointment Digital Pass
              </span>
              <h2 className="text-3xl font-black text-slate-900 mt-2 font-mono tracking-wider">
                {createdAppointment.tokenNumber}
              </h2>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 text-left space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">Doctor:</span>
                <span className="font-extrabold text-slate-900">{createdAppointment.doctorName} ({createdAppointment.department})</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">Patient:</span>
                <span className="font-extrabold text-slate-900">{createdAppointment.patientName} ({createdAppointment.patientAge} yrs, {createdAppointment.patientGender})</span>
              </div>
              <div className="flex justify-between border-b border-slate-200 pb-2">
                <span className="text-slate-500 font-bold">Date & Slot:</span>
                <span className="font-bold text-blue-600">{createdAppointment.date} at {createdAppointment.timeSlot}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500 font-bold">Contact:</span>
                <span className="font-mono text-slate-900">{createdAppointment.patientPhone}</span>
              </div>
            </div>

            <button
              onClick={handleReset}
              className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all"
            >
              Done & Close Window
            </button>
          </div>
        ) : (
          /* Form Screen Matching Screenshot Exactly */
          <div className="space-y-6">
            
            {/* Dialog Title & Subtitle */}
            <div className="space-y-1 pr-10">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                Book Your Appointment Online
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 font-medium">
                Select your preferred doctor & instant consultation time slot. Instant confirmation delivered via SMS & email.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              
              {/* Row 1: Patient Full Name, Age, Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                <div className="sm:col-span-5 space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    PATIENT FULL NAME *
                  </label>
                  <div className="relative">
                    <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={patientName}
                      onChange={(e) => setPatientName(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="sm:col-span-3 space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    AGE *
                  </label>
                  <input
                    type="number"
                    required
                    placeholder="e.g. 34"
                    value={patientAge}
                    onChange={(e) => setPatientAge(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                  />
                </div>

                <div className="sm:col-span-4 space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    GENDER *
                  </label>
                  <select
                    value={patientGender}
                    onChange={(e) => setPatientGender(e.target.value as any)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Phone Number, Email Address */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    PHONE NUMBER *
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="tel"
                      required
                      placeholder="+1 (555) 000-0000"
                      value={patientPhone}
                      onChange={(e) => setPatientPhone(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    EMAIL ADDRESS *
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                    <input
                      type="email"
                      required
                      placeholder="john@example.com"
                      value={patientEmail}
                      onChange={(e) => setPatientEmail(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: Select Department, Select Doctor, Preferred Date, Time Slot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    SELECT DEPARTMENT *
                  </label>
                  <div className="relative">
                    <Stethoscope className="w-4 h-4 text-blue-600 absolute left-3.5 top-3.5 pointer-events-none" />
                    <select
                      value={department}
                      onChange={(e) => {
                        setDepartment(e.target.value);
                        setChosenDoctorId('');
                      }}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-blue-600 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    >
                      {DEPARTMENTS.map((dept) => (
                        <option key={dept.id} value={dept.name}>
                          {dept.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    SELECT DOCTOR (OPTIONAL)
                  </label>
                  <select
                    value={chosenDoctorId}
                    onChange={(e) => setChosenDoctorId(e.target.value)}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                  >
                    <option value="">Any Available Senior Specialist</option>
                    {filteredDoctors.map((doc) => (
                      <option key={doc.id} value={doc.id}>
                        {doc.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    PREFERRED DATE *
                  </label>
                  <div className="relative">
                    <input
                      type="date"
                      required
                      value={chosenDate}
                      onChange={(e) => setChosenDate(e.target.value)}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    TIME SLOT *
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-amber-500 absolute left-3.5 top-3.5 pointer-events-none" />
                    <select
                      value={chosenTimeSlot}
                      onChange={(e) => setChosenTimeSlot(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    >
                      <option value="09:00 AM">09:00 AM</option>
                      <option value="09:30 AM">09:30 AM</option>
                      <option value="10:00 AM">10:00 AM</option>
                      <option value="11:30 AM">11:30 AM</option>
                      <option value="02:30 PM">02:30 PM</option>
                      <option value="04:30 PM">04:30 PM</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 4: Symptoms / Reason for Visit */}
              <div className="space-y-1">
                <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                  SYMPTOMS / REASON FOR VISIT
                </label>
                <textarea
                  rows={3}
                  placeholder="Briefly describe your symptoms or health concern..."
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                />
              </div>

              {/* Row 5: Confirm Button (Screenshot Blue Button) */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-xl hover:shadow-2xl transition-all flex items-center justify-center space-x-2"
                >
                  <CheckCircle2 className="w-5 h-5 text-white" />
                  <span>Confirm Appointment Booking</span>
                </button>
              </div>

            </form>
          </div>
        )}
      </div>
    </div>
  );
};
