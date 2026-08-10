import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Truck,
  MapPin,
  Phone,
  Mail,
  ArrowUp,
  Send,
  Globe,
  Share2,
  MessageSquare,
  ExternalLink,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';
import { toast } from 'react-toastify';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      toast.error('Please enter a valid email address.');
      return;
    }
    toast.success('Thank you for subscribing to SwiftRoute Supply Chain Insights!');
    setNewsletterEmail('');
  };

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800 relative pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Newsletter & Banner Section */}
        <div className="bg-gradient-to-r from-navy-900 via-slate-900 to-navy-900 p-8 rounded-3xl border border-navy-700 shadow-2xl mb-16 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-brand-orange/5 blur-3xl rounded-full pointer-events-none" />
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            <div className="lg:col-span-7 space-y-2">
              <span className="text-brand-orange text-xs font-bold uppercase tracking-widest flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>Stay Ahead in Global Supply Chains</span>
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                Subscribe to Industry Intelligence & Freight Updates
              </h3>
              <p className="text-sm text-slate-400">
                Get monthly logistics market trends, freight index updates, and supply chain strategies directly in your inbox.
              </p>
            </div>

            <div className="lg:col-span-5">
              <form onSubmit={handleNewsletterSubmit} className="flex items-center space-x-2">
                <div className="relative flex-grow">
                  <input
                    type="email"
                    placeholder="Enter business email..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    className="w-full px-4 py-3.5 rounded-xl bg-navy-950/90 border border-navy-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-brand-orange"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="px-6 py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-brand-orange/30 flex items-center space-x-2 whitespace-nowrap"
                >
                  <span>Join</span>
                  <Send className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-navy-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-2 space-y-5">
            <Link to="/" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-xl bg-brand-orange flex items-center justify-center text-white shadow-md">
                <Truck className="w-6 h-6" />
              </div>
              <span className="text-2xl font-extrabold tracking-tight text-white">
                Swift<span className="text-brand-orange">Route</span>
              </span>
            </Link>

            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed pr-4">
              Reliable Logistics Solutions, Delivered on Time. SwiftRoute is a premier technology-driven transportation and supply chain partner providing nationwide road freight, ocean containers, air cargo, and 24/7 cold-chain storage.
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a href="#" className="w-9 h-9 rounded-xl bg-navy-900 hover:bg-brand-orange text-slate-400 hover:text-white flex items-center justify-center transition-all" title="Global Network">
                <Globe className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-navy-900 hover:bg-brand-orange text-slate-400 hover:text-white flex items-center justify-center transition-all" title="Share">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-navy-900 hover:bg-brand-orange text-slate-400 hover:text-white flex items-center justify-center transition-all" title="Dispatch Chat">
                <MessageSquare className="w-4 h-4" />
              </a>
              <a href="#" className="w-9 h-9 rounded-xl bg-navy-900 hover:bg-brand-orange text-slate-400 hover:text-white flex items-center justify-center transition-all" title="Portal Login">
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Services
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><Link to="/pharma" className="text-brand-orange font-bold hover:underline transition-colors flex items-center space-x-1"><span>24/7 Pharma Express</span></Link></li>
              <li><Link to="/services#road-transportation" className="hover:text-brand-orange transition-colors">Road Transportation</Link></li>
              <li><Link to="/services#air-freight" className="hover:text-brand-orange transition-colors">Air Freight</Link></li>
              <li><Link to="/services#sea-freight" className="hover:text-brand-orange transition-colors">Sea & Ocean Freight</Link></li>
              <li><Link to="/services#express-delivery" className="hover:text-brand-orange transition-colors">Express Courier</Link></li>
              <li><Link to="/services#cold-chain-logistics" className="hover:text-brand-orange transition-colors">Cold Chain Logistics</Link></li>
              <li><Link to="/services#ecommerce-logistics" className="hover:text-brand-orange transition-colors">E-Commerce Fulfillment</Link></li>
              <li><Link to="/services#international-shipping" className="hover:text-brand-orange transition-colors">Global Customs</Link></li>
            </ul>
          </div>

          {/* Col 3: Popular Routes & Locations */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Hubs & Fleet
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-400">
              <li><Link to="/warehousing" className="hover:text-brand-orange transition-colors">Chicago Logistics Hub</Link></li>
              <li><Link to="/warehousing" className="hover:text-brand-orange transition-colors">New York Port Complex</Link></li>
              <li><Link to="/warehousing" className="hover:text-brand-orange transition-colors">Dallas Distribution Yard</Link></li>
              <li><Link to="/warehousing" className="hover:text-brand-orange transition-colors">LA Seaport Terminal</Link></li>
              <li><Link to="/fleet" className="hover:text-brand-orange transition-colors">Refrigerated Reefers</Link></li>
              <li><Link to="/fleet" className="hover:text-brand-orange transition-colors">Heavy-Duty Trailers</Link></li>
              <li><Link to="/tracking" className="hover:text-brand-orange transition-colors">Track Active Shipment</Link></li>
            </ul>
          </div>

          {/* Col 4: Contact Info */}
          <div>
            <h4 className="text-white text-sm font-bold uppercase tracking-wider mb-4 border-l-2 border-brand-orange pl-2">
              Headquarters
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-slate-400">
              <li className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span>100 Logistics Way, Suite 500, Chicago, IL 60601, USA</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span>+1 (800) 555-SWIFT / +1 (312) 555-0199</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <span>support@swiftroute-logistics.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span className="text-emerald-400 font-semibold text-xs">24/7 Live Operations Hotline</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Legal Links */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 space-y-4 md:space-y-0">
          <div>
            © {new Date().getFullYear()} SwiftRoute Logistics Inc. All rights reserved. Registered ISO 9001 Certified Carrier.
          </div>

          <div className="flex items-center space-x-6">
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-slate-300 transition-colors">Safety Protocols</Link>
            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-navy-900 hover:bg-brand-orange text-white transition-all shadow-md flex items-center space-x-1"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
