import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  ArrowUp
} from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 font-sans border-t border-slate-800">
      
      {/* Top Emergency CTA Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-blue-900 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl font-black">Need Urgent Medical Attention or Emergency Ambulance?</h3>
            <p className="text-xs text-blue-100">Our 24/7 Resuscitation & Trauma Team with ACLS Ambulances is immediately available.</p>
          </div>
          <a
            href="tel:+919876543210"
            className="px-6 py-3.5 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-xl flex items-center space-x-2 transition-transform hover:scale-105"
          >
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span>Emergency Helpline: +91 98765 43210</span>
          </a>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Hospital Branding & Bio */}
        <div className="space-y-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg">
              <Heart className="w-5 h-5 fill-current text-white" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white">
                Medicare <span className="text-blue-400">Plus</span>
              </div>
              <span className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest -mt-1">
                Multispeciality Hospital
              </span>
            </div>
          </Link>

          <p className="text-xs leading-relaxed text-slate-400">
            Compassionate Care, Advanced Medicine, Better Lives. Premier multispeciality hospital with 500+ beds, 24/7 Cath Labs, Robotic Surgery, 3T MRI, and international JCI accreditation.
          </p>

          <div className="pt-2 flex items-center space-x-3 text-xs font-semibold text-slate-400">
            <span className="flex items-center space-x-1 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>NABH Accredited</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1 text-blue-400">
              <Award className="w-4 h-4" />
              <span>JCI Certified</span>
            </span>
          </div>
        </div>

        {/* Column 1: Hospital */}
        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Hospital</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
            <li><Link to="/doctors" className="hover:text-blue-400 transition-colors">Doctors Directory</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Departments</Link></li>
            <li><Link to="/contact" className="hover:text-blue-400 transition-colors">Careers & Contact</Link></li>
          </ul>
        </div>

        {/* Column 2: Services */}
        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Services</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/emergency" className="hover:text-blue-400 transition-colors">Emergency & ICU</Link></li>
            <li><Link to="/diagnostics" className="hover:text-blue-400 transition-colors">Diagnostics & Labs</Link></li>
            <li><Link to="/pharmacy" className="hover:text-blue-400 transition-colors">24/7 Pharmacy</Link></li>
            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Ambulance Services</Link></li>
            <li><Link to="/services" className="hover:text-blue-400 transition-colors">Telemedicine</Link></li>
          </ul>
        </div>

        {/* Column 3: Patient Care */}
        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Patient Care</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><Link to="/appointments" className="hover:text-blue-400 transition-colors">Book Appointment</Link></li>
            <li><Link to="/patient-portal" className="hover:text-blue-400 transition-colors">Patient Portal</Link></li>
            <li><Link to="/patient-portal" className="hover:text-blue-400 transition-colors">Lab Reports</Link></li>
            <li><Link to="/patient-portal" className="hover:text-blue-400 transition-colors">Medical Records</Link></li>
            <li><Link to="/insurance" className="hover:text-blue-400 transition-colors">Cashless Insurance</Link></li>
          </ul>
        </div>

        {/* Column 4: Contact & Socials */}
        <div className="space-y-3 text-xs">
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4 border-b border-slate-800 pb-2">Contact Info</h4>
          <div className="flex items-start space-x-2 text-slate-400">
            <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
            <span>Medicare Boulevard, Medical Enclave, City Zone 10001</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400">
            <PhoneCall className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>+91 98765 43210 (24/7 Helpdesk)</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400">
            <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>contact@medicareplus.org</span>
          </div>

          {/* Social Icons */}
          <div className="pt-3 flex items-center space-x-3 text-slate-400">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-blue-600 hover:text-white transition-colors" aria-label="Facebook">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-pink-600 hover:text-white transition-colors" aria-label="Instagram">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-blue-700 hover:text-white transition-colors" aria-label="LinkedIn">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
            </a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-slate-900 hover:bg-red-600 hover:text-white transition-colors" aria-label="YouTube">
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Bar & Disclaimer */}
      <div className="border-t border-slate-900 bg-slate-950 py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="space-y-1 text-center md:text-left">
            <p>© 2026 Medicare Plus Multispeciality Hospital. All Rights Reserved.</p>
            <p className="text-[10px] text-slate-600">
              Disclaimer: The information provided on this website is for informational and educational purposes only and is not a substitute for professional medical advice.
            </p>
          </div>

          <div className="flex items-center space-x-4">
            <Link to="/about" className="hover:underline">Privacy Policy</Link>
            <span>•</span>
            <Link to="/about" className="hover:underline">Terms & Conditions</Link>
            <span>•</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white shadow-lg transition-transform hover:scale-110 flex items-center space-x-1"
              title="Back to Top"
              aria-label="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
              <span className="text-[10px] font-bold uppercase">Top</span>
            </button>
          </div>
        </div>
      </div>

    </footer>
  );
};
