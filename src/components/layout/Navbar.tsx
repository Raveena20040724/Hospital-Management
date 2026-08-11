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
  UserCheck,
  User,
  ChevronDown
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { openBookingModal } = useAppointment();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Departments', path: '/departments' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Services', path: '/services' },
    { name: 'Packages', path: '/health-packages' },
    { name: 'Pharmacy', path: '/pharmacy' },
    { name: 'Diagnostics', path: '/diagnostics' },
    { name: 'Patient Portal', path: '/patient-portal' },
    { name: 'Insurance', path: '/insurance' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-slate-950/95 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 transition-colors shadow-sm">
      
      {/* Main Navigation Bar */}
      <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          
          {/* Hospital Brand Logo - Far Left */}
          <Link to="/" className="flex items-center space-x-3 group flex-shrink-0 mr-6 xl:mr-10">
            <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <Heart className="w-5.5 h-5.5 fill-current text-white" />
            </div>
            <div>
              <div className="text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1">
                Medicare <span className="text-blue-600 dark:text-blue-400">Plus</span>
              </div>
              <span className="block text-[9px] font-extrabold text-slate-400 dark:text-slate-400 uppercase tracking-widest -mt-1">
                HOSPITAL & CARE
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links - Left Aligned next to Logo */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6 mr-auto">
            <Link
              to="/"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname === '/'
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Home
            </Link>

            <Link
              to="/departments"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname.startsWith('/departments')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Departments
            </Link>

            <Link
              to="/doctors"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname.startsWith('/doctors')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Doctors
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <Link
                to="/services"
                className={`text-sm font-extrabold transition-colors flex items-center space-x-1 ${
                  location.pathname.startsWith('/services') ||
                  location.pathname === '/emergency' ||
                  location.pathname === '/pharmacy' ||
                  location.pathname === '/diagnostics' ||
                  location.pathname === '/health-packages'
                    ? 'text-blue-600'
                    : 'text-slate-700 hover:text-blue-600'
                }`}
              >
                <span>Services</span>
                <ChevronDown className="w-4 h-4 opacity-70 group-hover:rotate-180 transition-transform" />
              </Link>

              <div className="absolute left-0 top-full pt-2 hidden group-hover:block w-56 z-50">
                <div className="bg-white rounded-2xl shadow-2xl border border-slate-200/90 p-2 space-y-1">
                  <Link
                    to="/services"
                    className={`block px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      location.pathname === '/services'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    All Services
                  </Link>

                  <Link
                    to="/emergency"
                    className={`block px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      location.pathname === '/emergency'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    24/7 Emergency & ICU
                  </Link>

                  <Link
                    to="/pharmacy"
                    className={`block px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      location.pathname === '/pharmacy'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    24/7 Pharmacy
                  </Link>

                  <Link
                    to="/diagnostics"
                    className={`block px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      location.pathname === '/diagnostics'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    Diagnostics & Lab Tests
                  </Link>

                  <Link
                    to="/health-packages"
                    className={`block px-3.5 py-2 text-xs font-bold rounded-xl transition-all ${
                      location.pathname === '/health-packages'
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'text-slate-700 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    Health Packages
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/patient-portal"
              className={`text-sm font-extrabold transition-colors flex items-center space-x-1.5 ${
                location.pathname.startsWith('/patient-portal')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              <User className="w-4 h-4 text-blue-600" />
              <span>Portal</span>
            </Link>

            <Link
              to="/insurance"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname.startsWith('/insurance')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Insurance
            </Link>

            <Link
              to="/blog"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname.startsWith('/blog')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Blog
            </Link>

            <Link
              to="/contact"
              className={`text-sm font-extrabold transition-colors ${
                location.pathname.startsWith('/contact')
                  ? 'text-blue-600'
                  : 'text-slate-700 hover:text-blue-600'
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center space-x-3 ml-auto flex-shrink-0">
            {/* Emergency Pill Button */}
            <Link
              to="/emergency"
              className="hidden md:flex items-center space-x-1.5 px-5 py-2.5 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-black shadow-md shadow-red-500/20 ring-4 ring-red-100 transition-all hover:scale-105"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>Emergency</span>
            </Link>

            {/* Book Appointment Pill Button */}
            <button
              onClick={() => openBookingModal()}
              className="hidden sm:flex items-center space-x-2 px-5 py-2.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-500/25 transition-all hover:scale-105"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Book Appointment</span>
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2.5 rounded-xl bg-slate-100 text-slate-600"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 px-4 py-4 space-y-1.5 shadow-2xl max-h-[85vh] overflow-y-auto">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`block px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-900'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
          
          <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-2">
            <Link
              to="/emergency"
              onClick={() => setIsMobileMenuOpen(false)}
              className="flex items-center justify-center space-x-2 w-full py-3 bg-red-600 hover:bg-red-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md"
            >
              <PhoneCall className="w-4 h-4" />
              <span>24/7 Emergency Care</span>
            </Link>

            <button
              onClick={() => {
                setIsMobileMenuOpen(false);
                openBookingModal();
              }}
              className="flex items-center justify-center space-x-2 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-xl shadow-md"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Doctor Appointment</span>
            </button>
          </div>
        </div>
      )}

    </header>
  );
};
