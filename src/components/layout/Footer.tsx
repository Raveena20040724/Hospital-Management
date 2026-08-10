import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  PhoneCall,
  Mail,
  MapPin,
  ShieldCheck,
  Award,
  ChevronRight,
  Clock
} from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 font-sans border-t border-slate-800">
      
      {/* Top Banner Accent */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-white text-center md:text-left">
          <div className="space-y-1">
            <h3 className="text-xl font-extrabold">Need Emergency Cardiac or Trauma Care?</h3>
            <p className="text-xs text-blue-100">Our Level-1 Trauma Emergency Team is active 24/7/365 with ICU Ambulances.</p>
          </div>
          <a
            href="tel:+18005559111"
            className="px-6 py-3.5 bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-2 transition-transform hover:scale-105"
          >
            <PhoneCall className="w-4 h-4 animate-bounce" />
            <span>Call Hotline: +1 (800) 555-9111</span>
          </a>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-4">
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-500 to-indigo-500 flex items-center justify-center text-white shadow-lg">
              <Heart className="w-5 h-5 fill-current text-white" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-white">
                Medicare <span className="text-blue-400">Plus</span>
              </div>
              <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest -mt-1">
                Multispeciality Hospital & Care
              </span>
            </div>
          </Link>

          <p className="text-xs leading-relaxed text-slate-400 max-w-sm">
            Medicare Plus Hospital is a premier multispecialty medical center equipped with 500+ beds, 24/7 cath labs, robotic joint surgeries, 3T MRI, and NABH & JCI international accreditations.
          </p>

          <div className="pt-2 flex items-center space-x-3 text-xs font-semibold text-slate-400">
            <span className="flex items-center space-x-1 text-emerald-400">
              <ShieldCheck className="w-4 h-4" />
              <span>NABH Certified</span>
            </span>
            <span>•</span>
            <span className="flex items-center space-x-1 text-blue-400">
              <Award className="w-4 h-4" />
              <span>JCI Accredited</span>
            </span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Patient Links</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/doctors" className="hover:text-blue-400 transition-colors">Find Doctor & Book OPD</Link></li>
            <li><Link to="/departments" className="hover:text-blue-400 transition-colors">Centers of Excellence</Link></li>
            <li><Link to="/diagnostics" className="hover:text-blue-400 transition-colors">Health Packages & Labs</Link></li>
            <li><Link to="/pharmacy" className="hover:text-blue-400 transition-colors">24/7 Online E-Pharmacy</Link></li>
            <li><Link to="/portal" className="hover:text-blue-400 transition-colors">Patient Medical Portal</Link></li>
          </ul>
        </div>

        {/* Centers of Excellence */}
        <div>
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Specialties</h4>
          <ul className="space-y-2.5 text-xs">
            <li><Link to="/departments#cardiology" className="hover:text-blue-400 transition-colors">Cardiology Science</Link></li>
            <li><Link to="/departments#neurology" className="hover:text-blue-400 transition-colors">Neurology & Brain</Link></li>
            <li><Link to="/departments#orthopedics" className="hover:text-blue-400 transition-colors">Orthopedics & Joint Care</Link></li>
            <li><Link to="/departments#pediatrics" className="hover:text-blue-400 transition-colors">Pediatrics & NICU</Link></li>
            <li><Link to="/departments#oncology" className="hover:text-blue-400 transition-colors">Comprehensive Oncology</Link></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-xs">
          <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-4">Main Campus</h4>
          <div className="flex items-start space-x-2 text-slate-400">
            <MapPin className="w-4 h-4 text-blue-400 flex-shrink-0 mt-0.5" />
            <span>742 Healthcare Boulevard, Medical Park Zone, NY 10001</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400">
            <PhoneCall className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>+1 (800) 555-CARE (24/7 Desk)</span>
          </div>
          <div className="flex items-center space-x-2 text-slate-400">
            <Mail className="w-4 h-4 text-blue-400 flex-shrink-0" />
            <span>care@medicareplus-hospital.org</span>
          </div>
        </div>

      </div>

      {/* Bottom Legal */}
      <div className="border-t border-slate-800 py-6 text-center text-xs text-slate-500">
        <p>© 2026 Medicare Plus Multispeciality Hospital & Care. All rights reserved.</p>
      </div>

    </footer>
  );
};
