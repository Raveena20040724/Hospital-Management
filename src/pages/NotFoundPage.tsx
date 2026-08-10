import React from 'react';
import { Link } from 'react-router-dom';
import { Seo } from '../components/common/Seo';
import { Heart, Home } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="font-sans min-h-[60vh] flex flex-col items-center justify-center p-6 text-center space-y-6">
      <Seo title="404 Page Not Found | Medicare Plus Hospital" description="Page not found." />

      <div className="w-16 h-16 rounded-full bg-blue-500/10 text-blue-600 flex items-center justify-center text-3xl font-bold">
        <Heart className="w-8 h-8" />
      </div>

      <h1 className="text-4xl font-black text-slate-900 dark:text-white">Page Not Found (404)</h1>
      <p className="text-xs text-slate-500 max-w-md">
        The hospital page or service link you are looking for does not exist or has been moved.
      </p>

      <Link
        to="/"
        className="px-6 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-lg flex items-center space-x-2"
      >
        <Home className="w-4 h-4" />
        <span>Return to Hospital Homepage</span>
      </Link>
    </div>
  );
};
