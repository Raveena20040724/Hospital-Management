import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Truck,
  Search,
  Sun,
  Moon,
  Menu,
  X,
  ChevronRight,
  FileText,
  ShoppingCart,
  Pill
} from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useTracking } from '../../context/TrackingContext';
import { useCart } from '../../context/CartContext';

export const Navbar: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { searchShipment } = useTracking();
  const { totalItemsCount, openCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [quickTrackOpen, setQuickTrackOpen] = useState(false);
  const [trackingIdInput, setTrackingIdInput] = useState('');

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: '24/7 Pharma', path: '/pharma', isBadge: true },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Tracking', path: '/tracking' },
    { name: 'Fleet', path: '/fleet' },
    { name: 'Warehousing', path: '/warehousing' },
    { name: 'Industries', path: '/industries' },
    { name: 'Blog', path: '/blog' },
    { name: 'Contact', path: '/contact' }
  ];

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleQuickTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackingIdInput.trim()) return;
    searchShipment(trackingIdInput.trim());
    setQuickTrackOpen(false);
    navigate(`/tracking?id=${encodeURIComponent(trackingIdInput.trim())}`);
  };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Company Logo */}
          <Link to="/" className="flex items-center space-x-3 group">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-brand-orange to-amber-500 flex items-center justify-center text-white shadow-lg shadow-brand-orange/30 group-hover:scale-105 transition-transform">
              <Truck className="w-7 h-7 stroke-[2.5]" />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="text-2xl font-extrabold tracking-tight text-navy-950 dark:text-white font-sans">
                  Swift<span className="text-brand-orange">Route</span>
                </span>
              </div>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-slate-500 dark:text-slate-400 block -mt-1">
                Logistics Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center space-x-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all relative flex items-center space-x-1 ${
                    active
                      ? 'text-brand-orange bg-orange-500/10 font-semibold'
                      : 'text-slate-700 dark:text-slate-200 hover:text-brand-orange dark:hover:text-brand-orange hover:bg-slate-100 dark:hover:bg-navy-900'
                  }`}
                >
                  {link.isBadge && (
                    <span className="px-1.5 py-0.5 text-[9px] font-black bg-brand-orange text-white rounded-full animate-pulse mr-1">
                      24/7
                    </span>
                  )}
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Actions & Utilities */}
          <div className="hidden lg:flex items-center space-x-3">
            
            {/* Quick Track Search Toggle */}
            <div className="relative">
              <button
                onClick={() => setQuickTrackOpen(!quickTrackOpen)}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-navy-800 transition-colors flex items-center space-x-2 text-xs font-semibold"
                title="Quick Track Shipment"
              >
                <Search className="w-4 h-4 text-brand-orange" />
                <span className="hidden xl:inline">Track</span>
              </button>

              {/* Quick Track Floating Dropdown */}
              {quickTrackOpen && (
                <div className="absolute right-0 mt-3 w-80 p-4 bg-white dark:bg-navy-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-navy-700 z-50">
                  <form onSubmit={handleQuickTrackSubmit} className="space-y-3">
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Enter Tracking Number
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="e.g. SR-884920"
                        value={trackingIdInput}
                        onChange={(e) => setTrackingIdInput(e.target.value)}
                        className="w-full pl-3 pr-10 py-2 text-sm bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-orange uppercase text-slate-900 dark:text-white"
                        autoFocus
                      />
                      <button
                        type="submit"
                        className="absolute right-1 top-1 bottom-1 px-3 bg-brand-orange hover:bg-brand-orange-hover text-white rounded-lg transition-colors flex items-center justify-center"
                      >
                        <Search className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      Try sample ID: <span onClick={() => { setTrackingIdInput('SR-884920'); }} className="text-brand-orange underline cursor-pointer font-mono font-medium">SR-884920</span>
                    </div>
                  </form>
                </div>
              )}
            </div>

            {/* Shopping Cart Button */}
            <button
              onClick={openCart}
              className="relative p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-navy-800 transition-colors flex items-center space-x-1.5"
              aria-label="View 24/7 Pharma Cart"
              title="24/7 Pharma Cart"
            >
              <ShoppingCart className="w-5 h-5 text-brand-orange" />
              <span className="hidden xl:inline text-xs font-bold">Cart</span>
              {totalItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-brand-orange text-white rounded-full text-[10px] font-black flex items-center justify-center shadow-lg animate-bounce">
                  {totalItemsCount}
                </span>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-navy-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-amber-400" />
              ) : (
                <Moon className="w-5 h-5 text-slate-700" />
              )}
            </button>

            {/* Track Shipment Nav Button */}
            <Link
              to="/tracking"
              className="px-4 py-2.5 rounded-xl border border-brand-orange/40 text-brand-orange hover:bg-brand-orange hover:text-white transition-all text-xs font-bold tracking-wide flex items-center space-x-1.5 shadow-sm"
            >
              <Search className="w-4 h-4" />
              <span>Track Shipment</span>
            </Link>

            {/* Request a Quote Button */}
            <Link
              to="/contact#quote"
              onClick={() => {
                navigate('/contact');
                setTimeout(() => {
                  const el = document.getElementById('quote-form');
                  el?.scrollIntoView({ behavior: 'smooth' });
                }, 100);
              }}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white text-xs font-bold tracking-wide shadow-md shadow-brand-orange/25 hover:shadow-lg transition-all flex items-center space-x-1.5 transform hover:-translate-y-0.5"
            >
              <FileText className="w-4 h-4" />
              <span>Request Quote</span>
            </Link>
          </div>

          {/* Mobile Menu Controls */}
          <div className="flex xl:hidden items-center space-x-2">
            <button
              onClick={openCart}
              className="relative p-2 rounded-lg bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200"
              aria-label="View Cart"
            >
              <ShoppingCart className="w-5 h-5 text-brand-orange" />
              {totalItemsCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 bg-brand-orange text-white rounded-full text-[9px] font-black flex items-center justify-center">
                  {totalItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-200"
              aria-label="Toggle Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-navy-900 text-slate-800 dark:text-slate-100 hover:bg-slate-200 dark:hover:bg-navy-800 transition-colors"
              aria-label="Toggle Mobile Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white dark:bg-navy-950 border-b border-slate-200 dark:border-navy-800 px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          
          {/* Quick Track Input in Mobile Menu */}
          <form onSubmit={handleQuickTrackSubmit} className="pt-2 pb-2">
            <div className="relative">
              <input
                type="text"
                placeholder="Enter Tracking Number (e.g. SR-884920)"
                value={trackingIdInput}
                onChange={(e) => setTrackingIdInput(e.target.value)}
                className="w-full pl-3 pr-10 py-2.5 text-xs bg-slate-100 dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-xl uppercase text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-brand-orange"
              />
              <button
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-3 bg-brand-orange text-white rounded-lg flex items-center justify-center text-xs font-medium"
              >
                Track
              </button>
            </div>
          </form>

          {/* Links Grid */}
          <div className="grid grid-cols-2 gap-1 pt-1">
            {navLinks.map((link) => {
              const active = isActive(link.path);
              return (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-xl text-sm font-medium flex items-center justify-between transition-colors ${
                    active
                      ? 'bg-brand-orange/10 text-brand-orange font-bold'
                      : 'text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-navy-900'
                  }`}
                >
                  <span>{link.name}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" />
                </Link>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="pt-2 grid grid-cols-2 gap-2">
            <Link
              to="/tracking"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl border border-brand-orange text-brand-orange font-bold text-center text-xs"
            >
              Track Shipment
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-2.5 rounded-xl bg-brand-orange text-white font-bold text-center text-xs shadow-md"
            >
              Request Quote
            </Link>
          </div>
        </div>
      )}
    </header>
  );
};
