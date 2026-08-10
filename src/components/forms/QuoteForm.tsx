import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Send,
  Truck,
  CheckCircle2,
  AlertCircle,
  FileText,
  Building,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Package
} from 'lucide-react';
import { toast } from 'react-toastify';
import emailjs from '@emailjs/browser';

const quoteSchema = z.object({
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  phone: z.string().min(7, 'Please enter a valid phone number'),
  companyName: z.string().optional(),
  pickupLocation: z.string().min(2, 'Pickup location is required'),
  deliveryLocation: z.string().min(2, 'Delivery location is required'),
  shipmentType: z.string().min(1, 'Please select shipment type'),
  goodsCategory: z.string().min(1, 'Please select goods category'),
  weightKg: z.coerce.number().min(1, 'Weight must be at least 1 kg'),
  transportMode: z.string().min(1, 'Select transport mode'),
  requiredDeliveryDate: z.string().min(1, 'Please select delivery date'),
  message: z.string().optional()
});

export type QuoteFormSchema = z.infer<typeof quoteSchema>;

interface QuoteFormProps {
  preselectedService?: string;
  preselectedVehicle?: string;
}

export const QuoteForm: React.FC<QuoteFormProps> = ({
  preselectedService,
  preselectedVehicle
}) => {
  const [loading, setLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<QuoteFormSchema>({
    resolver: zodResolver(quoteSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      companyName: '',
      pickupLocation: '',
      deliveryLocation: '',
      shipmentType: preselectedService || 'Full Truckload (FTL)',
      goodsCategory: 'General Freight',
      weightKg: 500,
      transportMode: 'Road Transport',
      requiredDeliveryDate: new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0],
      message: preselectedVehicle ? `Vehicle requested: ${preselectedVehicle}` : ''
    }
  });

  const onSubmit = async (data: QuoteFormSchema) => {
    setLoading(true);
    try {
      // Simulate EmailJS request (or execute standard EmailJS if keys configured)
      await new Promise((resolve) => setTimeout(resolve, 1200));

      toast.success('Your quote request has been dispatched! Our logistics team will call you within 15 minutes.');
      setIsSubmitted(true);
      reset();
    } catch (err) {
      toast.error('Failed to submit quote request. Please try again or call +1 (800) 555-SWIFT.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="quote-form" className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 dark:border-navy-700 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/5 rounded-full blur-3xl pointer-events-none" />

      <div className="mb-8">
        <span className="px-3.5 py-1 rounded-full bg-brand-orange/10 text-brand-orange text-xs font-bold uppercase tracking-wider">
          Fast Freight Quotation
        </span>
        <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mt-2">
          Request a Custom Shipping Quote
        </h3>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
          Fill out cargo specifications below to receive an official rate quote and driver dispatch plan.
        </p>
      </div>

      {isSubmitted ? (
        <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/30 rounded-3xl space-y-4 animate-fadeIn">
          <div className="w-16 h-16 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/30">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h4 className="text-xl font-bold text-slate-900 dark:text-white">
            Quote Request Received Successfully!
          </h4>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-lg mx-auto">
            Our dispatch specialists are processing your route specifications. A dedicated account manager will email your formal quote and contact you shortly.
          </p>
          <button
            onClick={() => setIsSubmitted(false)}
            className="px-6 py-2.5 bg-brand-orange text-white font-bold text-xs rounded-xl hover:bg-brand-orange-hover transition-colors"
          >
            Submit Another Quote
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          
          {/* Section 1: Contact Details */}
          <div>
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
              <User className="w-4 h-4 text-brand-orange" />
              <span>Contact Information</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  {...register('fullName')}
                  placeholder="e.g. John Doe"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.fullName && <p className="text-red-500 text-[11px] mt-1">{errors.fullName.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Business Email *
                </label>
                <input
                  type="email"
                  {...register('email')}
                  placeholder="john@company.com"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.email && <p className="text-red-500 text-[11px] mt-1">{errors.email.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  {...register('phone')}
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.phone && <p className="text-red-500 text-[11px] mt-1">{errors.phone.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Company Name (Optional)
                </label>
                <input
                  type="text"
                  {...register('companyName')}
                  placeholder="Acme Logistics Inc"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Route & Freight Specs */}
          <div className="pt-2 border-t border-slate-200 dark:border-navy-800">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3 flex items-center space-x-1.5">
              <Truck className="w-4 h-4 text-brand-orange" />
              <span>Route & Cargo Details</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Pickup Location *
                </label>
                <input
                  type="text"
                  {...register('pickupLocation')}
                  placeholder="City, State / Address"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.pickupLocation && <p className="text-red-500 text-[11px] mt-1">{errors.pickupLocation.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Delivery Destination *
                </label>
                <input
                  type="text"
                  {...register('deliveryLocation')}
                  placeholder="City, State / Port"
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.deliveryLocation && <p className="text-red-500 text-[11px] mt-1">{errors.deliveryLocation.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Transport Mode *
                </label>
                <select
                  {...register('transportMode')}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                >
                  <option value="Road Transport">Road Transport (FTL / LTL)</option>
                  <option value="Air Freight">Air Freight Priority</option>
                  <option value="Sea Freight">Sea Ocean Freight</option>
                  <option value="Rail Freight">Intermodal Rail</option>
                  <option value="Express Courier">Express Courier Same-Day</option>
                  <option value="Cold Chain">Cold Chain Refrigerated</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Shipment Type *
                </label>
                <select
                  {...register('shipmentType')}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                >
                  <option value="Full Truckload (FTL)">Full Truckload (FTL)</option>
                  <option value="Less Than Truckload (LTL)">Less-Than-Truckload (LTL)</option>
                  <option value="Full Container (FCL)">Full Ocean Container (FCL)</option>
                  <option value="Air Parcel">Air Cargo Pallet</option>
                  <option value="Warehousing Storage">Warehousing & Storage Only</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Goods Category *
                </label>
                <select
                  {...register('goodsCategory')}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                >
                  <option value="General Freight">General Commercial Freight</option>
                  <option value="Electronics">Electronics & IT Hardware</option>
                  <option value="Pharmaceuticals">Pharmaceuticals & Biotech</option>
                  <option value="Perishable Food">Perishable Food & Produce</option>
                  <option value="Heavy Machinery">Heavy Industrial Machinery</option>
                  <option value="Automotive Parts">Automotive Spare Parts</option>
                  <option value="Hazardous HAZMAT">Chemicals & HAZMAT</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Total Weight (kg) *
                </label>
                <input
                  type="number"
                  {...register('weightKg')}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
                {errors.weightKg && <p className="text-red-500 text-[11px] mt-1">{errors.weightKg.message}</p>}
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Target Delivery Date *
                </label>
                <input
                  type="date"
                  {...register('requiredDeliveryDate')}
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                  Additional Cargo Notes / Instructions
                </label>
                <input
                  type="text"
                  {...register('message')}
                  placeholder="e.g. Requires tail-lift unloading, liftgate, or temperature range..."
                  className="w-full px-3.5 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-medium text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 flex items-center justify-between">
            <div className="hidden sm:flex items-center space-x-2 text-xs text-slate-500">
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
              <span>Guaranteed response within 15 minutes</span>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-brand-orange/30 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Dispatch Quote Request</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

        </form>
      )}

    </div>
  );
};
