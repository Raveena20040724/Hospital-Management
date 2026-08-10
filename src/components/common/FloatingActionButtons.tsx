import React, { useState } from 'react';
import { MessageCircle, Search, X, Truck, ArrowRight } from 'lucide-react';
import { useTracking } from '../../context/TrackingContext';
import { useNavigate } from 'react-router-dom';

export const FloatingActionButtons: React.FC = () => {
  const { searchShipment } = useTracking();
  const navigate = useNavigate();
  const [trackingModalOpen, setTrackingModalOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) return;
    searchShipment(inputVal.trim());
    setTrackingModalOpen(false);
    navigate(`/tracking?id=${encodeURIComponent(inputVal.trim())}`);
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-40 flex flex-col space-y-3">
        
        {/* Floating Tracking Trigger */}
        <button
          onClick={() => setTrackingModalOpen(true)}
          className="w-13 h-13 p-3.5 rounded-full bg-navy-900 text-white shadow-2xl hover:scale-110 transition-all border border-navy-700 flex items-center justify-center group"
          title="Quick Shipment Track"
        >
          <Truck className="w-6 h-6 text-brand-orange group-hover:rotate-12 transition-transform" />
          <span className="absolute right-14 bg-navy-900 text-white text-xs font-bold py-1 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Track Cargo
          </span>
        </button>

        {/* Floating WhatsApp Support Button */}
        <a
          href="https://wa.me/18005557943?text=Hello%20SwiftRoute%20Logistics!%20I%20need%20assistance%20with%20a%20shipment."
          target="_blank"
          rel="noopener noreferrer"
          className="w-13 h-13 p-3.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl hover:scale-110 transition-all flex items-center justify-center group"
          title="Chat on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 fill-white stroke-none" />
          <span className="absolute right-14 bg-emerald-700 text-white text-xs font-bold py-1 px-3 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            24/7 WhatsApp Support
          </span>
        </a>
      </div>

      {/* Floating Quick Tracking Modal */}
      {trackingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-navy-900 w-full max-w-md p-6 rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 relative">
            <button
              onClick={() => setTrackingModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 bg-brand-orange/10 text-brand-orange rounded-2xl">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Quick Track Shipment
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Enter your SwiftRoute tracking number below
                </p>
              </div>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div>
                <input
                  type="text"
                  placeholder="e.g. SR-884920"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl uppercase text-slate-900 dark:text-white font-mono font-bold text-sm focus:ring-2 focus:ring-brand-orange focus:outline-none"
                  autoFocus
                />
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Sample IDs:</span>
                <div className="space-x-2">
                  {['SR-884920', 'SR-993012'].map((id) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setInputVal(id)}
                      className="text-brand-orange font-mono hover:underline"
                    >
                      {id}
                    </button>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-sm rounded-xl shadow-lg shadow-brand-orange/30 flex items-center justify-center space-x-2"
              >
                <span>Locate Shipment</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
