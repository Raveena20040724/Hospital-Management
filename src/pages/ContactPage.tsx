import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { HOSPITAL_BRANCHES } from '../data/mockData';
import { InteractiveMap } from '../components/common/InteractiveMap';
import { PhoneCall, Mail, MapPin, Send, CheckCircle2, Clock, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  email: z.string().email('Valid email address required'),
  phone: z.string().min(10, 'Valid 10-digit phone number required'),
  department: z.string().min(1, 'Select department'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters')
});

type ContactFormValues = z.infer<typeof contactSchema>;

export const ContactPage: React.FC = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      department: 'General Appointments'
    }
  });

  const onSubmitContact = (data: ContactFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      toast.success('Your message has been sent to Medicare Plus Patient Care Desk!');
      reset();
    }, 1000);
  };

  const departmentContacts = [
    { name: '24/7 Emergency & ICU Desk', phone: '+91 98765 43210' },
    { name: 'OPD Appointments Helpdesk', phone: '+91 98765 43211' },
    { name: '24/7 Pharmacy Hotline', phone: '+91 98765 43212' },
    { name: 'Diagnostics & Pathology Lab', phone: '+91 98765 43213' },
    { name: 'Cashless Insurance & TPA Desk', phone: '+91 98765 43214' },
    { name: 'Patient Support & Billing', phone: '+91 98765 43215' }
  ];

  return (
    <>
      <Seo
        title="Contact Us & Hospital Location | Medicare Plus"
        description="Get in touch with Medicare Plus Hospital. Main helpline: +91 98765 43210. Emergency 24/7 hotline, address, department direct numbers, and interactive map."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
              Get In Touch
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Hospital Contact & Location
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Available 24/7/365 for emergency trauma, OPD appointments, diagnostic inquiries, and patient assistance.
            </p>
          </div>

          {/* Department Direct Extensions Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {departmentContacts.map((dept, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-extrabold text-xs text-slate-900 dark:text-white">{dept.name}</h4>
                  <a href={`tel:${dept.phone}`} className="text-xs text-blue-600 dark:text-blue-400 font-bold hover:underline">
                    {dept.phone}
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Form & Map Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* Contact Form */}
            <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
              <div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">Send Patient Inquiry</h3>
                <p className="text-xs text-slate-500">Our patient desk will respond within 2 hours.</p>
              </div>

              {isSent ? (
                <div className="p-8 text-center bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-3xl space-y-3">
                  <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
                  <h4 className="text-lg font-black text-slate-900 dark:text-white">Inquiry Received!</h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400">
                    Thank you for contacting Medicare Plus. Our patient desk executive will reach out shortly.
                  </p>
                  <button
                    onClick={() => setIsSent(false)}
                    className="px-4 py-2 bg-blue-600 text-white font-bold text-xs rounded-xl"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmitContact)} className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Robert Vance"
                      {...register('fullName')}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName.message}</p>}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Email Address *</label>
                      <input
                        type="email"
                        placeholder="name@example.com"
                        {...register('email')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
                    </div>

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
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Department *</label>
                      <select
                        {...register('department')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                      >
                        <option value="General Appointments">General Appointments</option>
                        <option value="Cardiology">Cardiology Desk</option>
                        <option value="Emergency & ICU">Emergency & ICU Desk</option>
                        <option value="Pharmacy Desk">Pharmacy Desk</option>
                        <option value="Diagnostics Lab">Diagnostics Lab</option>
                        <option value="Insurance TPA">Insurance TPA Desk</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Subject *</label>
                      <input
                        type="text"
                        placeholder="Inquiry Subject"
                        {...register('subject')}
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                      />
                      {errors.subject && <p className="text-red-500 text-[11px] mt-1">{errors.subject.message}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Message Details *</label>
                    <textarea
                      rows={4}
                      placeholder="Type your health inquiry..."
                      {...register('message')}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
                    ></textarea>
                    {errors.message && <p className="text-red-500 text-[11px] mt-1">{errors.message.message}</p>}
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all disabled:opacity-50 flex items-center justify-center space-x-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>{isSubmitting ? 'Transmitting Message...' : 'Send Inquiry Message'}</span>
                  </button>
                </form>
              )}
            </div>

            {/* Interactive Map & Campus Details */}
            <div className="lg:col-span-6 space-y-6">
              <h3 className="text-xl font-black text-slate-900 dark:text-white">Hospital Campus Map</h3>
              <InteractiveMap height="h-[380px]" />

              <div className="space-y-4">
                {HOSPITAL_BRANCHES.map((branch) => (
                  <div key={branch.id} className="p-5 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-2 text-xs">
                    <h4 className="font-extrabold text-sm text-slate-900 dark:text-white">{branch.name}</h4>
                    <p className="text-slate-500">{branch.address}</p>
                    <div className="flex flex-wrap items-center gap-4 text-blue-600 dark:text-blue-400 font-bold pt-1">
                      <span>Desk: {branch.phone}</span>
                      <span>Emergency: {branch.emergencyHotline}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </>
  );
};
