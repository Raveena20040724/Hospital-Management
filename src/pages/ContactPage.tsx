import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { HOSPITAL_BRANCHES } from '../data/mockData';
import { InteractiveMap } from '../components/common/InteractiveMap';
import { PhoneCall, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { toast } from 'react-toastify';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    subject: 'General OPD Inquiry',
    message: ''
  });

  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.fullName || !formData.phone) {
      alert('Please fill out full name and contact phone.');
      return;
    }
    setIsSent(true);
    toast.success('Your message has been sent to Medicare Plus Patient Care Desk.');
  };

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 text-left">
      <Seo
        title="Contact Medicare Plus Hospital | Campuses & Emergency Numbers"
        description="Get in touch with Medicare Plus Hospital. OPD helpdesk: +1 (800) 555-CARE. 24/7 Emergency Hotline: +1 (800) 555-9111."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          Contact & Hospital Locations
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          We are Here for You 24/7
        </h1>
        <p className="text-sm text-slate-500">
          Reach our patient care desk or visit one of our hospital campuses.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Contact Form */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl space-y-6">
          <div>
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Send Us a Patient Inquiry</h3>
            <p className="text-xs text-slate-500">Our patient desk will respond within 2 hours.</p>
          </div>

          {isSent ? (
            <div className="p-8 text-center bg-emerald-500/10 border border-emerald-500/30 rounded-3xl space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto" />
              <h4 className="text-lg font-bold text-slate-900 dark:text-white">Message Sent Successfully!</h4>
              <p className="text-xs text-slate-500">Thank you for reaching out to Medicare Plus. Our desk executive will call you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+1 (800) 555-0199"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1">
                  Message Details
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your inquiry..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-all flex items-center justify-center space-x-2"
              >
                <Send className="w-4 h-4" />
                <span>Send Inquiry Message</span>
              </button>
            </form>
          )}
        </div>

        {/* Campuses & Map */}
        <div className="lg:col-span-6 space-y-6">
          <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">Hospital Campus Locations</h3>
          <InteractiveMap height="h-[380px]" />

          <div className="space-y-3">
            {HOSPITAL_BRANCHES.map((b) => (
              <div key={b.id} className="p-4 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs space-y-1">
                <div className="font-extrabold text-slate-900 dark:text-white">{b.name}</div>
                <div className="text-slate-500">{b.address}</div>
                <div className="text-blue-600 font-bold">{b.phone}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
