import React, { useState } from 'react';
import { DEPARTMENTS, DOCTORS } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { toast } from 'react-toastify';
import {
  Calendar,
  Clock,
  User,
  Phone,
  Mail,
  Stethoscope,
  CheckCircle,
  FileText,
  Video,
  UserCheck,
  Printer
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const appointmentSchema = z.object({
  patientName: z.string().min(2, 'Patient name must be at least 2 characters'),
  patientAge: z.coerce.number().min(1, 'Enter valid age').max(120, 'Enter valid age'),
  patientGender: z.string().min(1, 'Please select gender'),
  patientPhone: z.string().min(10, 'Valid 10-digit phone number required'),
  patientEmail: z.string().email('Enter valid email address'),
  department: z.string().min(1, 'Please select department'),
  doctorName: z.string().min(1, 'Please select doctor'),
  appointmentDate: z.string().min(1, 'Select appointment date'),
  timeSlot: z.string().min(1, 'Select preferred time slot'),
  consultationType: z.enum(['In-Person', 'Video Consultation', 'Follow-up']),
  symptoms: z.string().min(5, 'Please provide symptoms or reason for visit')
});

type AppointmentFormValues = z.infer<typeof appointmentSchema>;

export const AppointmentPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<AppointmentFormValues & { tokenNumber: string; appointmentId: string } | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors }
  } = useForm<AppointmentFormValues>({
    resolver: zodResolver(appointmentSchema),
    defaultValues: {
      patientGender: 'Male',
      consultationType: 'In-Person',
      department: DEPARTMENTS[0].name
    }
  });

  const selectedDeptName = watch('department');
  const availableDoctors = DOCTORS.filter((d) => d.department.toLowerCase().includes(selectedDeptName.toLowerCase()) || selectedDeptName.toLowerCase().includes(d.department.toLowerCase()));

  const onSubmitAppointment = (data: AppointmentFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const bookingData = {
        ...data,
        tokenNumber: `MP-${Math.floor(1000 + Math.random() * 9000)}`,
        appointmentId: `APT-2026-${Math.floor(10000 + Math.random() * 90000)}`
      };
      setConfirmedBooking(bookingData);
      toast.success(`Appointment Confirmed! Booking ID: ${bookingData.appointmentId}`);
      reset();
    }, 1200);
  };

  const timeSlots = [
    '09:00 AM - 09:30 AM',
    '10:00 AM - 10:30 AM',
    '11:30 AM - 12:00 PM',
    '02:00 PM - 02:30 PM',
    '04:00 PM - 04:30 PM',
    '06:00 PM - 06:30 PM'
  ];

  return (
    <>
      <Seo
        title="Book OPD Doctor Appointment Online | Medicare Plus"
        description="Book online in-person OPD consultation or video telemedicine appointment with top specialist doctors at Medicare Plus Multispeciality Hospital."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              Online Appointment Portal
            </span>
            <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
              Book OPD Doctor Consultation
            </h1>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Instant digital token confirmation. Choose between in-person hospital visit or video consultation.
            </p>
          </div>

          {/* Form or Confirmation Card */}
          {confirmedBooking ? (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-xl border border-emerald-500/40 space-y-6 text-center animate-in fade-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mx-auto text-2xl font-bold">
                ✓
              </div>

              <div className="space-y-2">
                <span className="px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 text-xs font-extrabold uppercase">
                  Appointment Confirmed
                </span>
                <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                  Token Number: {confirmedBooking.tokenNumber}
                </h2>
                <p className="text-xs text-slate-500">Booking ID: {confirmedBooking.appointmentId}</p>
              </div>

              <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-800 text-left space-y-3 text-xs max-w-md mx-auto">
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-500 font-bold">Patient Name:</span>
                  <span className="font-extrabold text-slate-900 dark:text-white">{confirmedBooking.patientName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-500 font-bold">Doctor:</span>
                  <span className="font-extrabold text-blue-600 dark:text-blue-400">{confirmedBooking.doctorName}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-500 font-bold">Department:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.department}</span>
                </div>
                <div className="flex justify-between border-b border-slate-200 dark:border-slate-700 pb-2">
                  <span className="text-slate-500 font-bold">Date & Time:</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">{confirmedBooking.appointmentDate} ({confirmedBooking.timeSlot})</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-bold">Consultation Type:</span>
                  <span className="font-bold text-emerald-600 dark:text-emerald-400">{confirmedBooking.consultationType}</span>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-3 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center space-x-2"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Slip</span>
                </button>
                <button
                  onClick={() => setConfirmedBooking(null)}
                  className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-slate-200 space-y-6 text-left">
              <div className="space-y-1">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  Book Your Appointment Online
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 font-medium">
                  Select your preferred doctor & instant consultation time slot. Instant confirmation delivered via SMS & email.
                </p>
              </div>

              <form onSubmit={handleSubmit(onSubmitAppointment)} className="space-y-5 text-xs">
                
                {/* Row 1: Patient Name, Age, Gender */}
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                  <div className="sm:col-span-5 space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      PATIENT FULL NAME *
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="text"
                        placeholder="e.g. John Doe"
                        {...register('patientName')}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                      />
                    </div>
                    {errors.patientName && <p className="text-red-500 text-[11px] mt-1">{errors.patientName.message}</p>}
                  </div>

                  <div className="sm:col-span-3 space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      AGE *
                    </label>
                    <input
                      type="number"
                      placeholder="e.g. 34"
                      {...register('patientAge')}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                    />
                    {errors.patientAge && <p className="text-red-500 text-[11px] mt-1">{errors.patientAge.message}</p>}
                  </div>

                  <div className="sm:col-span-4 space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      GENDER *
                    </label>
                    <select
                      {...register('patientGender')}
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
                        placeholder="+1 (555) 000-0000"
                        {...register('patientPhone')}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                      />
                    </div>
                    {errors.patientPhone && <p className="text-red-500 text-[11px] mt-1">{errors.patientPhone.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      EMAIL ADDRESS *
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                      <input
                        type="email"
                        placeholder="john@example.com"
                        {...register('patientEmail')}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all shadow-sm"
                      />
                    </div>
                    {errors.patientEmail && <p className="text-red-500 text-[11px] mt-1">{errors.patientEmail.message}</p>}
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
                        {...register('department')}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-blue-600 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      >
                        {DEPARTMENTS.map((dept) => (
                          <option key={dept.id} value={dept.name}>{dept.name}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      SELECT DOCTOR (OPTIONAL)
                    </label>
                    <select
                      {...register('doctorName')}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    >
                      <option value="Any Available Senior Specialist">Any Available Senior Specialist</option>
                      {(availableDoctors.length > 0 ? availableDoctors : DOCTORS).map((doc) => (
                        <option key={doc.id} value={doc.name}>{doc.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      PREFERRED DATE *
                    </label>
                    <input
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      {...register('appointmentDate')}
                      className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-semibold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                    />
                    {errors.appointmentDate && <p className="text-red-500 text-[11px] mt-1">{errors.appointmentDate.message}</p>}
                  </div>

                  <div className="space-y-1">
                    <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                      TIME SLOT *
                    </label>
                    <div className="relative">
                      <Clock className="w-4 h-4 text-amber-500 absolute left-3.5 top-3.5 pointer-events-none" />
                      <select
                        {...register('timeSlot')}
                        className="w-full pl-10 pr-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                      >
                        <option value="09:30 AM">09:30 AM</option>
                        <option value="10:00 AM">10:00 AM</option>
                        <option value="11:30 AM">11:30 AM</option>
                        <option value="02:30 PM">02:30 PM</option>
                        <option value="04:30 PM">04:30 PM</option>
                      </select>
                    </div>
                    {errors.timeSlot && <p className="text-red-500 text-[11px] mt-1">{errors.timeSlot.message}</p>}
                  </div>
                </div>

                {/* Symptoms / Reason */}
                <div className="space-y-1">
                  <label className="block text-[10px] font-extrabold text-slate-700 uppercase tracking-wider">
                    SYMPTOMS / REASON FOR VISIT
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Briefly describe your symptoms or health concern..."
                    {...register('symptoms')}
                    className="w-full px-4 py-3 bg-white border border-slate-300 rounded-2xl text-xs font-medium text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none transition-all shadow-sm"
                  ></textarea>
                  {errors.symptoms && <p className="text-red-500 text-[11px] mt-1">{errors.symptoms.message}</p>}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl shadow-xl transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    <CheckCircle className="w-5 h-5 text-white" />
                    <span>{isSubmitting ? 'Confirming Appointment Booking...' : 'Confirm Appointment Booking'}</span>
                  </button>
                </div>
              </form>
            </div>
          )}

        </div>
      </div>
    </>
  );
};
