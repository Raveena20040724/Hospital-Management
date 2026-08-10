import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

const contactSchema = z.object({
  fullName: z.string().min(2, 'Name is required'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Phone number is required'),
  subject: z.string().min(3, 'Subject is required'),
  message: z.string().min(10, 'Message must be at least 10 characters long')
});

export type ContactFormSchema = z.infer<typeof contactSchema>;

export const ContactForm: React.FC = () => {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<ContactFormSchema>({
    resolver: zodResolver(contactSchema)
  });

  const onSubmit = async (data: ContactFormSchema) => {
    setLoading(true);
    await new Promise((resolve) => setTimeout(resolve, 800));
    setLoading(false);
    setSubmitted(true);
    toast.success('Your message has been sent to our customer support team!');
    reset();
  };

  return (
    <div className="bg-white dark:bg-navy-900 p-6 sm:p-10 rounded-3xl shadow-xl border border-slate-200 dark:border-navy-700">
      <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-2">
        Send Us a Message
      </h3>
      <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-6">
        Have questions about your freight, rates, or account? Fill out the form below.
      </p>

      {submitted ? (
        <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/30 rounded-2xl space-y-3 animate-fadeIn">
          <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
          <h4 className="text-lg font-bold text-slate-900 dark:text-white">Message Sent!</h4>
          <p className="text-xs text-slate-600 dark:text-slate-300">
            Thank you for contacting SwiftRoute Logistics. A support representative will respond shortly.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="px-4 py-2 bg-brand-orange text-white rounded-xl text-xs font-bold"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Full Name *
              </label>
              <input
                type="text"
                {...register('fullName')}
                placeholder="Jane Smith"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
              {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Email Address *
              </label>
              <input
                type="email"
                {...register('email')}
                placeholder="jane@company.com"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
              {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Phone Number *
              </label>
              <input
                type="tel"
                {...register('phone')}
                placeholder="+1 (555) 123-4567"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
              {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Subject *
              </label>
              <input
                type="text"
                {...register('subject')}
                placeholder="Inquiry regarding freight rate"
                className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
              {errors.subject && <p className="text-red-500 text-[11px] mt-1">{errors.subject.message}</p>}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Your Message *
            </label>
            <textarea
              rows={4}
              {...register('message')}
              placeholder="Describe your inquiry or logistics requirement in detail..."
              className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
            />
            {errors.message && <p className="text-red-500 text-[11px] mt-1">{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm rounded-xl shadow-lg shadow-brand-orange/30 flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <span>Send Message</span>
                <Send className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      )}
    </div>
  );
};
