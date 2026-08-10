import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTracking } from '../../context/TrackingContext';
import {
  Search,
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  Calendar,
  AlertCircle,
  Phone,
  User,
  Package,
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { toast } from 'react-toastify';

export const ShipmentTracker: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { activeShipment, searchShipment, availableSampleIds } = useTracking();
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const idFromUrl = searchParams.get('id');
    if (idFromUrl) {
      setInputVal(idFromUrl);
      searchShipment(idFromUrl);
    }
  }, [searchParams]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim()) {
      toast.warn('Please enter a valid tracking number.');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const res = searchShipment(inputVal.trim());
      setLoading(false);
      if (!res) {
        toast.error(`No shipment found for ID "${inputVal.toUpperCase()}". Try sample ID: SR-884920`);
      } else {
        toast.success(`Loaded shipment record for ${res.trackingNumber}`);
      }
    }, 400);
  };

  const selectSample = (id: string) => {
    setInputVal(id);
    searchShipment(id);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'Out for Delivery':
        return 'bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/30';
      case 'In Transit':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
      case 'Picked Up':
        return 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
      default:
        return 'bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/30';
    }
  };

  return (
    <div className="w-full space-y-8">
      
      {/* Tracking Form Box */}
      <div className="glass-panel p-6 sm:p-8 rounded-3xl shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-48 h-48 bg-brand-orange/10 rounded-full blur-3xl pointer-events-none" />

        <div className="mb-6">
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
            <Package className="w-6 h-6 text-brand-orange" />
            <span>Track Your Shipment</span>
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-1">
            Real-time live telemetry tracking across all transport modes.
          </p>
        </div>

        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <input
                type="text"
                placeholder="Enter Tracking Number (e.g. SR-884920)"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-2xl text-slate-900 dark:text-white font-mono font-bold text-base focus:ring-2 focus:ring-brand-orange focus:outline-none tracking-wider uppercase"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white font-bold text-sm rounded-2xl shadow-lg shadow-brand-orange/30 transition-all flex items-center justify-center space-x-2 shrink-0 disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Search className="w-5 h-5" />
                  <span>Track Shipment</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Demo Pre-fill IDs */}
          <div className="flex flex-wrap items-center gap-2 pt-2 text-xs">
            <span className="text-slate-500 dark:text-slate-400 font-medium">Try Sample Tracking Code:</span>
            {availableSampleIds.map((id) => (
              <button
                key={id}
                type="button"
                onClick={() => selectSample(id)}
                className={`px-3 py-1 rounded-lg font-mono font-semibold transition-all border ${
                  activeShipment?.trackingNumber === id
                    ? 'bg-brand-orange text-white border-brand-orange'
                    : 'bg-slate-100 dark:bg-navy-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-navy-700 hover:border-brand-orange'
                }`}
              >
                {id}
              </button>
            ))}
          </div>
        </form>
      </div>

      {/* Active Shipment Results */}
      {activeShipment ? (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Header Summary Card */}
          <div className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-200 dark:border-navy-700 space-y-6">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-navy-800">
              <div>
                <div className="flex items-center space-x-3">
                  <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-400">
                    Waybill ID
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold border ${getStatusColor(activeShipment.status)}`}>
                    {activeShipment.status}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
                  {activeShipment.trackingNumber}
                </h2>
              </div>

              <div className="flex items-center space-x-6 text-sm">
                <div>
                  <div className="text-xs text-slate-400">Est. Delivery Date</div>
                  <div className="font-extrabold text-brand-orange flex items-center space-x-1.5 mt-0.5">
                    <Calendar className="w-4 h-4" />
                    <span>{activeShipment.estimatedDeliveryDate}</span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-slate-400">Service Class</div>
                  <div className="font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                    {activeShipment.serviceType}
                  </div>
                </div>
              </div>
            </div>

            {/* Key Locations Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              
              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 space-y-1">
                <div className="text-xs text-slate-400 uppercase font-semibold flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>Pickup Location</span>
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {activeShipment.pickupLocation}
                </div>
                <div className="text-xs text-slate-500">Sender: {activeShipment.senderName}</div>
              </div>

              <div className="p-4 rounded-2xl bg-orange-500/5 dark:bg-brand-orange/10 border border-brand-orange/30 space-y-1">
                <div className="text-xs text-brand-orange font-bold uppercase flex items-center space-x-1">
                  <Truck className="w-3.5 h-3.5 animate-bounce" />
                  <span>Current Checkpoint</span>
                </div>
                <div className="font-extrabold text-brand-orange text-sm">
                  {activeShipment.currentLocation}
                </div>
                <div className="text-xs text-slate-500">Vehicle: {activeShipment.vehicleNumber || 'Assigned Shuttle'}</div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-50 dark:bg-navy-950 border border-slate-200 dark:border-navy-800 space-y-1">
                <div className="text-xs text-slate-400 uppercase font-semibold flex items-center space-x-1">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                  <span>Destination Dock</span>
                </div>
                <div className="font-bold text-slate-900 dark:text-white text-sm">
                  {activeShipment.destination}
                </div>
                <div className="text-xs text-slate-500">Receiver: {activeShipment.receiverName}</div>
              </div>

            </div>

            {/* Progress Bar */}
            <div className="space-y-2 pt-2">
              <div className="flex justify-between text-xs font-bold">
                <span className="text-slate-600 dark:text-slate-300">Transit Progress</span>
                <span className="text-brand-orange font-mono">{activeShipment.progressPercentage}% Completed</span>
              </div>
              <div className="w-full h-3 bg-slate-100 dark:bg-navy-950 rounded-full overflow-hidden p-0.5 border border-slate-200 dark:border-navy-800">
                <div
                  className="h-full bg-gradient-to-r from-brand-orange to-amber-500 rounded-full transition-all duration-1000 shadow-glow"
                  style={{ width: `${activeShipment.progressPercentage}%` }}
                />
              </div>
            </div>

            {/* Cargo Specs & Driver Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-slate-100 dark:border-navy-800 text-xs">
              <div>
                <span className="text-slate-400">Package Weight:</span>
                <div className="font-bold text-slate-900 dark:text-white font-mono">{activeShipment.packageWeight}</div>
              </div>
              <div>
                <span className="text-slate-400">Dimensions:</span>
                <div className="font-bold text-slate-900 dark:text-white font-mono">{activeShipment.packageDimensions}</div>
              </div>
              <div>
                <span className="text-slate-400">Assigned Driver:</span>
                <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                  <User className="w-3 h-3 text-brand-orange" />
                  <span>{activeShipment.driverName || 'In Transit Team'}</span>
                </div>
              </div>
              <div>
                <span className="text-slate-400">Driver Phone:</span>
                <div className="font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                  <Phone className="w-3 h-3 text-emerald-500" />
                  <span>{activeShipment.driverPhone || '+1 (800) 555-SWIFT'}</span>
                </div>
              </div>
            </div>

          </div>

          {/* Timeline Events Section */}
          <div className="bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl shadow-xl border border-slate-200 dark:border-navy-700">
            <h4 className="text-lg font-extrabold text-slate-900 dark:text-white mb-6 flex items-center space-x-2">
              <Clock className="w-5 h-5 text-brand-orange" />
              <span>Shipment Progress Timeline</span>
            </h4>

            <div className="relative pl-6 sm:pl-8 space-y-8 before:absolute before:left-3 sm:before:left-4 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-navy-700">
              {activeShipment.events.map((evt, idx) => (
                <div key={evt.id} className="relative flex items-start space-x-4">
                  {/* Step Dot */}
                  <div className={`absolute -left-6 sm:-left-8 top-0 w-6 h-6 sm:w-8 sm:h-8 rounded-full flex items-center justify-center font-bold text-xs shadow-md border-2 ${
                    evt.isCompleted
                      ? 'bg-brand-orange text-white border-white dark:border-navy-900'
                      : 'bg-slate-200 dark:bg-navy-800 text-slate-400 border-slate-300 dark:border-navy-700'
                  }`}>
                    {evt.isCompleted ? (
                      <CheckCircle2 className="w-4 h-4" />
                    ) : (
                      <span>{idx + 1}</span>
                    )}
                  </div>

                  {/* Event Details */}
                  <div className={`p-4 rounded-2xl w-full border ${
                    evt.isCompleted
                      ? 'bg-slate-50 dark:bg-navy-950 border-slate-200 dark:border-navy-800'
                      : 'bg-slate-50/50 dark:bg-navy-950/40 border-dashed border-slate-200 dark:border-navy-800 opacity-60'
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                      <h5 className="font-extrabold text-sm text-slate-900 dark:text-white">
                        {evt.status}
                      </h5>
                      <span className="text-xs text-brand-orange font-mono font-semibold">
                        {evt.timestamp}
                      </span>
                    </div>
                    <div className="text-xs text-slate-600 dark:text-slate-300 font-medium">
                      {evt.location}
                    </div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                      {evt.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      ) : (
        <div className="p-12 text-center bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 space-y-3">
          <AlertCircle className="w-12 h-12 text-slate-400 mx-auto" />
          <h4 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Shipment Selected</h4>
          <p className="text-xs text-slate-500">Search above or click one of the sample tracking codes.</p>
        </div>
      )}

    </div>
  );
};
