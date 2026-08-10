import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { Truck, Home, Search, ArrowRight } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <Seo title="404 - Page Not Found | SwiftRoute Logistics" />

      <div className="max-w-md w-full text-center bg-white dark:bg-navy-900 p-8 sm:p-12 rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 space-y-6">
        <div className="w-20 h-20 rounded-full bg-brand-orange/10 text-brand-orange flex items-center justify-center mx-auto animate-bounce">
          <Truck className="w-10 h-10" />
        </div>

        <div className="space-y-2">
          <span className="text-4xl sm:text-5xl font-black text-brand-orange font-mono">404</span>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Delivery Route Not Found
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            The page or cargo route you are trying to access has been moved or does not exist.
          </p>
        </div>

        <div className="space-y-3 pt-2">
          <Link
            to="/"
            className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-orange/30 flex items-center justify-center space-x-2 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Return to Homepage</span>
          </Link>
          <Link
            to="/tracking"
            className="w-full py-3 bg-slate-100 dark:bg-navy-950 hover:bg-slate-200 dark:hover:bg-navy-800 text-slate-800 dark:text-slate-200 font-bold text-xs rounded-xl flex items-center justify-center space-x-2 transition-colors"
          >
            <Search className="w-4 h-4" />
            <span>Track a Shipment</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
