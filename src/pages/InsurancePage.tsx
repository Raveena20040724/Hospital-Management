import React, { useState } from 'react';
import { INSURANCE_PARTNERS } from '../data/mockData';
import { Seo } from '../components/common/Seo';
import { toast } from 'react-toastify';
import {
  ShieldCheck,
  CheckCircle2,
  FileText,
  Clock,
  PhoneCall,
  Search,
  CreditCard,
  Building,
  Sparkles,
  X
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const eligibilitySchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  phone: z.string().min(10, 'Valid 10-digit phone number is required'),
  insuranceProvider: z.string().min(1, 'Please select your insurance provider'),
  policyNumber: z.string().min(4, 'Enter policy/member ID number'),
  treatmentCategory: z.string().min(1, 'Select planned treatment category')
});

type EligibilityFormValues = z.infer<typeof eligibilitySchema>;

export const InsurancePage: React.FC = () => {
  const [isCheckModalOpen, setIsCheckModalOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<EligibilityFormValues>({
    resolver: zodResolver(eligibilitySchema)
  });

  const onSubmitEligibility = (data: EligibilityFormValues) => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsCheckModalOpen(false);
      reset();
      toast.success(
        `Pre-Authorization Eligibility Verified! Policy ID ${data.policyNumber} is ELIGIBLE for cashless hospitalization at Medicare Plus. Our TPA Desk will call +91 ${data.phone} within 15 minutes.`
      );
    }, 1200);
  };

  return (
    <>
      <Seo
        title="Cashless Insurance & TPA Desk | Medicare Plus Hospital"
        description="Check cashless insurance eligibility with Star Health, Niva Bupa, Care Health, ICICI Lombard, HDFC ERGO, SBI General, Aditya Birla & New India Assurance."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          
          {/* Hero Banner */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl text-center md:text-left">
              <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-extrabold uppercase tracking-widest border border-emerald-500/30">
                100% Cashless Hospitalization Facility
              </span>
              <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
                Cashless Health Insurance Partners
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Medicare Plus Hospital partners with 40+ national and international health insurance TPA providers for instant cashless pre-authorization, zero-wait emergency approvals, and direct claims settlement.
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-4">
                <button
                  onClick={() => setIsCheckModalOpen(true)}
                  className="px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-transform hover:scale-105"
                >
                  Check Insurance Eligibility
                </button>
                <a
                  href="tel:+919876543210"
                  className="px-6 py-3.5 bg-white/10 hover:bg-white/20 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl border border-white/20 backdrop-blur-md flex items-center space-x-2"
                >
                  <PhoneCall className="w-4 h-4 text-emerald-400" />
                  <span>TPA Desk: +91 98765 43210</span>
                </a>
              </div>
            </div>

            <div className="w-48 h-48 rounded-full bg-blue-500/10 border-4 border-blue-400/20 flex items-center justify-center flex-shrink-0">
              <ShieldCheck className="w-24 h-24 text-emerald-400 animate-pulse" />
            </div>
          </div>

          {/* Insurance Partners Logo Grid */}
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                Empanelled Health Insurance Providers
              </h2>
              <p className="text-xs text-slate-500">
                Direct cashless settlement desk available for all major insurance companies
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-4 gap-6">
              {INSURANCE_PARTNERS.map((partner) => (
                <div
                  key={partner.id}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200/80 dark:border-slate-800 flex flex-col items-center text-center space-y-4 hover:shadow-md transition-shadow group"
                >
                  <div className="w-full h-20 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center p-2">
                    <img
                      src={partner.logo}
                      alt={partner.name}
                      className="w-full h-full object-cover rounded-xl group-hover:scale-105 transition-transform"
                    />
                  </div>
                  <div>
                    <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">
                      {partner.name}
                    </h3>
                    <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400 block mt-1">
                      {partner.claimSettlementRatio} Settlement Ratio
                    </span>
                  </div>
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800 w-full text-[11px] text-slate-500">
                    <span>Helpline: {partner.contactNumber}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 4-Step Cashless Claim Journey */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 shadow-sm border border-slate-200/80 dark:border-slate-800 space-y-8">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white text-center">
              Simple 4-Step Cashless Hospitalization Process
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div className="p-6 rounded-2xl bg-blue-50/50 dark:bg-slate-800/50 space-y-3 relative">
                <span className="w-8 h-8 rounded-full bg-blue-600 text-white font-black text-xs flex items-center justify-center">1</span>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Submit Insurance Card</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Present your health insurance TPA card & Government ID at our 24/7 Insurance Desk.</p>
              </div>

              <div className="p-6 rounded-2xl bg-indigo-50/50 dark:bg-slate-800/50 space-y-3 relative">
                <span className="w-8 h-8 rounded-full bg-indigo-600 text-white font-black text-xs flex items-center justify-center">2</span>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Pre-Auth Form Submission</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Our TPA officer fills out pre-authorization forms with doctor estimate notes.</p>
              </div>

              <div className="p-6 rounded-2xl bg-emerald-50/50 dark:bg-slate-800/50 space-y-3 relative">
                <span className="w-8 h-8 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center">3</span>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">TPA Initial Approval</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Insurance company transmits initial cashless sanction approval within 30-60 minutes.</p>
              </div>

              <div className="p-6 rounded-2xl bg-teal-50/50 dark:bg-slate-800/50 space-y-3 relative">
                <span className="w-8 h-8 rounded-full bg-teal-600 text-white font-black text-xs flex items-center justify-center">4</span>
                <h3 className="font-extrabold text-sm text-slate-900 dark:text-white">Cashless Discharge</h3>
                <p className="text-xs text-slate-600 dark:text-slate-400">Final bill settled directly between hospital and insurer. Walk home hassle-free!</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* Insurance Eligibility Modal */}
      {isCheckModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl max-w-lg w-full p-6 sm:p-8 space-y-6 shadow-2xl border border-slate-200 dark:border-slate-800 relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setIsCheckModalOpen(false)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 uppercase tracking-widest">
                TPA Pre-Authorization Desk
              </span>
              <h3 className="text-xl font-black text-slate-900 dark:text-white">
                Check Insurance Eligibility
              </h3>
            </div>

            <form onSubmit={handleSubmit(onSubmitEligibility)} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Full Patient Name *</label>
                <input
                  type="text"
                  placeholder="e.g. Robert Vance"
                  {...register('fullName')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Phone Number *</label>
                <input
                  type="tel"
                  placeholder="10-digit mobile number"
                  {...register('phone')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                />
                {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Insurance Provider *</label>
                  <select
                    {...register('insuranceProvider')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="">Select Insurer</option>
                    {INSURANCE_PARTNERS.map((p) => (
                      <option key={p.id} value={p.name}>{p.name}</option>
                    ))}
                  </select>
                  {errors.insuranceProvider && <p className="text-red-500 text-[11px] mt-1">{errors.insuranceProvider.message}</p>}
                </div>

                <div>
                  <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Policy / Member ID *</label>
                  <input
                    type="text"
                    placeholder="e.g. POL-889410"
                    {...register('policyNumber')}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                  {errors.policyNumber && <p className="text-red-500 text-[11px] mt-1">{errors.policyNumber.message}</p>}
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 dark:text-slate-300 mb-1">Planned Treatment / Surgery *</label>
                <select
                  {...register('treatmentCategory')}
                  className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="">Select Specialty</option>
                  <option value="Cardiology Surgery">Cardiology Angioplasty / CABG</option>
                  <option value="Orthopedic Joint Replacement">Orthopedic Joint Replacement</option>
                  <option value="General Laparoscopic Surgery">General Laparoscopic Surgery</option>
                  <option value="Oncology Care">Oncology Care</option>
                  <option value="Emergency ICU Admission">Emergency ICU Admission</option>
                </select>
                {errors.treatmentCategory && <p className="text-red-500 text-[11px] mt-1">{errors.treatmentCategory.message}</p>}
              </div>

              <div className="pt-4 flex items-center justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setIsCheckModalOpen(false)}
                  className="px-5 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-xl"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-3 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md disabled:opacity-50"
                >
                  {isSubmitting ? 'Verifying TPA Database...' : 'Check Cashless Status'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
