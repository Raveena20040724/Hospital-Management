import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { LAB_TESTS } from '../data/mockData';
import {
  CheckCircle2,
  Clock,
  ShieldCheck,
  FlaskConical,
  Calendar,
  Home,
  FileText,
  X
} from 'lucide-react';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const diagnosticSchema = z.object({
  patientName: z.string().min(2, 'Patient name is required'),
  phone: z.string().min(10, 'Valid 10-digit phone number required'),
  email: z.string().email('Valid email address required'),
  testName: z.string().min(1, 'Please select a test'),
  preferredDate: z.string().min(1, 'Select date'),
  preferredTime: z.string().min(1, 'Select preferred time'),
  homeCollection: z.boolean()
});

type DiagnosticFormValues = z.infer<typeof diagnosticSchema>;

export const LabTestsPage: React.FC = () => {
  const [selectedTest, setSelectedTest] = useState<string>('');
  const [isBookingOpen, setIsBookingOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(diagnosticSchema),
    defaultValues: {
      patientName: '',
      phone: '',
      email: '',
      testName: '',
      preferredDate: '',
      preferredTime: '',
      homeCollection: true
    }
  });

  const handleOpenBooking = (testName?: string) => {
    if (testName) setSelectedTest(testName);
    setIsBookingOpen(true);
  };

  const onSubmitDiagnostic = (data: DiagnosticFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsBookingOpen(false);
      reset();
      toast.success(
        `Diagnostic Test Booking Confirmed for ${data.testName}! ${
          data.homeCollection ? 'Our certified phlebotomist will visit your address' : 'Please present token at Hospital Diagnostic Desk'
        } on ${data.preferredDate} at ${data.preferredTime}.`
      );
    }, 1200);
  };

  return (
    <>
      <Seo
        title="24/7 Diagnostics & Pathology Lab Tests | Medicare Plus"
        description="Book diagnostic tests online: Blood tests, ECG, X-Ray, CT Scan, MRI, Ultrasound, Mammogram & Pathology with home sample collection."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              NABL & CAP Accredited Laboratories
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Diagnostics & Pathology Services
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Barcoded automated sample processing, 6-hour report turnaround time, and certified home sample collection.
            </p>
          </div>

          {/* Diagnostic Test Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {LAB_TESTS.map((test) => (
              <div
                key={test.id}
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all space-y-4 flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold px-3 py-1 bg-blue-50 dark:bg-slate-800 text-blue-600 dark:text-blue-400 rounded-xl">
                      {test.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-indigo-500" />
                      <span>{test.reportDeliveryTime}</span>
                    </span>
                  </div>

                  <h3 className="text-lg font-black text-slate-900 dark:text-white">{test.name}</h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{test.description}</p>

                  {test.preparationInstructions && (
                    <div className="p-3 rounded-2xl bg-amber-50/60 dark:bg-slate-800/60 text-[11px] text-amber-900 dark:text-amber-300 space-y-0.5">
                      <span className="font-extrabold block">Preparation:</span>
                      <p>{test.preparationInstructions}</p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-black text-slate-900 dark:text-white">₹{test.price}</span>
                    <span className="text-xs text-slate-400 line-through ml-2">₹{test.originalPrice}</span>
                  </div>

                  <button
                    onClick={() => handleOpenBooking(test.name)}
                    className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-md transition-all hover:scale-105"
                  >
                    Book Test
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Diagnostic Booking Form Modal */}
      {isBookingOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-md w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsBookingOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                24/7 Diagnostic Lab
              </span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Book Diagnostic Test Slot
              </h3>
            </div>

            <form onSubmit={handleSubmit(onSubmitDiagnostic)} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Select Diagnostic Test *</label>
                <select
                  defaultValue={selectedTest}
                  {...register('testName')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Select Test</option>
                  {LAB_TESTS.map((t) => (
                    <option key={t.id} value={t.name}>{t.name} (₹{t.price})</option>
                  ))}
                </select>
                {errors.testName && <p className="text-red-500 text-[11px] mt-1">{errors.testName.message}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Patient Full Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Robert Vance"
                  {...register('patientName')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                />
                {errors.patientName && <p className="text-red-500 text-[11px] mt-1">{errors.patientName.message}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    placeholder="10-digit number"
                    {...register('phone')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email *</label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    {...register('email')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Preferred Date *</label>
                  <input
                    type="date"
                    min={new Date().toISOString().split('T')[0]}
                    {...register('preferredDate')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {errors.preferredDate && <p className="text-red-500 text-[11px] mt-1">{errors.preferredDate.message}</p>}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Time Slot *</label>
                  <select
                    {...register('preferredTime')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="07:00 AM - 09:00 AM">07:00 AM - 09:00 AM (Fasting)</option>
                    <option value="09:00 AM - 11:00 AM">09:00 AM - 11:00 AM</option>
                    <option value="11:00 AM - 01:00 PM">11:00 AM - 01:00 PM</option>
                    <option value="02:00 PM - 05:00 PM">02:00 PM - 05:00 PM</option>
                  </select>
                  {errors.preferredTime && <p className="text-red-500 text-[11px] mt-1">{errors.preferredTime.message}</p>}
                </div>
              </div>

              <label className="flex items-center space-x-2 p-3 rounded-xl bg-blue-50/60 dark:bg-slate-800 text-slate-800 dark:text-slate-200 cursor-pointer">
                <input
                  type="checkbox"
                  {...register('homeCollection')}
                  className="rounded text-blue-600 focus:ring-blue-500"
                />
                <span className="font-extrabold text-xs">Request Certified Home Sample Collection</span>
              </label>

              <div className="pt-2 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsBookingOpen(false)}
                  className="px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? 'Confirming Slot...' : 'Confirm Diagnostic Slot'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
