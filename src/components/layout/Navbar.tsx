import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useAppointment } from '../../context/AppointmentContext';
import {
  Heart,
  PhoneCall,
  Calendar,
  Sun,
  Moon,
  Menu,
  X,
  Clock,
  ShieldCheck,
  Search,
  UserCheck
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { openBookingModal } = useAppointment();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Specialties', path: '/departments' },
    { name: 'Find Doctors', path: '/doctors' },
    { name: 'Health Checkups', path: '/diagnostics' },
    { name: 'E-Pharmacy', path: '/pharmacy' },
    { name: 'Patient Portal', path: '/portal' },
    { name: 'Emergency 24/7', path: '/emergency' },
    { name: 'About Hospital', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors">
      
      {/* Top Urgent Emergency Helpline Banner */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-800 to-blue-900 text-white py-1.5 px-4 text-xs font-semibold">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div className="flex items-center space-x-4">
            <span className="flex items-center space-x-1.5 bg-rose-600 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider animate-pulse">
              <PhoneCall className="w-3 h-3" />
              <span>24/7 Trauma Hotline</span>
            </span>
            <a href="tel:+18005559111" className="hover:underline font-extrabold tracking-wide">
              +1 (800) 555-9111
            </a>
            <span className="hidden md:inline text-blue-200">| NABH & JCI Accredited Hospital</span>
          </div>

          <div className="flex items-center space-x-4 text-blue-100">
            <span className="hidden lg:flex items-center space-x-1">
              <Clock className="w-3.5 h-3.5 text-blue-300" />
              <span>OPD Desk: Mon-Sat 08:00 AM - 08:00 PM</span>
            </span>
            <span className="hidden sm:inline">|</span>
            <Link to="/portal" className="flex items-center space-x-1 hover:text-white transition-colors">
              <UserCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span className="font-bold">Patient Login</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Hospital Brand Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform">
              <Heart className="w-6 h-6 fill-current text-white" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                Medicare <span className="text-blue-600 dark:text-blue-400">Plus</span>
              </div>
              <span className="block text-[10px] font-semibold text-slate-400 uppercase tracking-widest -mt-1">
                Hospital & Research Center
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-slate-100 dark:hover:bg-slate-900'
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Actions: Theme Toggle + Book Appointment CTA */}
          <div className="flex items-center space-x-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors"
              title="Toggle Dark Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {/* Book OPD Appointment CTA Button */}
            <button
              onClick={() => openBookingModal()}
              className="hidden sm:flex items-center space-x-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-extrabold text-xs tracking-wider uppercase shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all hover:scale-105"
            >
              <Calendar className="w-4 h-4" />
              <span>Book OPD Appointment</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="xl:hidden p-2.5 rounded-2xl bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsMobileMenuOpen(false)}
              className="block px-4 py-3 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-200 hover:bg-blue-50 dark:hover:bg-slate-900 hover:text-blue-600"
            >
              {link.name}
            </Link>
          ))}
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              openBookingModal();
            }}
            className="w-full py-3.5 bg-blue-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md"
          >
            Book OPD Doctor Slot
          </button>
        </div>
      )}

    </header>
  );
};
