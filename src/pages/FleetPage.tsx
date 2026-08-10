import React, { useState, useMemo } from 'react';
import { Seo } from '../components/common/Seo';
import { VEHICLES } from '../data/mockData';
import { Vehicle } from '../types';
import { QuoteForm } from '../components/forms/QuoteForm';
import {
  Truck,
  CheckCircle2,
  Clock,
  Wrench,
  ChevronRight,
  ShieldCheck,
  X
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const FleetPage: React.FC = () => {
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedVehicleForQuote, setSelectedVehicleForQuote] = useState<Vehicle | null>(null);

  const filteredVehicles = useMemo(() => {
    if (selectedType === 'all') return VEHICLES;
    return VEHICLES.filter((v) => v.type.toLowerCase().includes(selectedType.toLowerCase()));
  }, [selectedType]);

  const getStatusBadge = (status: Vehicle['availability']) => {
    switch (status) {
      case 'Available':
        return 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'On Route':
        return 'bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/30';
      case 'Maintenance':
        return 'bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/30';
      default:
        return 'bg-slate-500/10 text-slate-600 border-slate-500/30';
    }
  };

  return (
    <div className="space-y-16 pb-16">
      <Seo title="Transport Fleet Catalog | SwiftRoute Heavy Trucks, Reefers & Vans" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Modern Transport Fleet
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Vehicle Fleet Catalog & Specifications
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Over 500 Euro-6, temperature-controlled, heavy-duty, and city distribution vehicles ready for instant assignment.
          </p>
        </div>
      </section>

      {/* Fleet Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-wrap items-center justify-center gap-2 bg-white dark:bg-navy-900 p-3 rounded-2xl border border-slate-200 dark:border-navy-700 shadow-md">
          {[
            { id: 'all', label: 'All Fleet (8 Types)' },
            { id: 'mini', label: 'Mini Trucks' },
            { id: 'van', label: 'Delivery Vans' },
            { id: 'container', label: 'Container Trucks' },
            { id: 'refrigerated', label: 'Refrigerated Reefers' },
            { id: 'heavy', label: 'Heavy-Duty Trucks' },
            { id: 'trailer', label: 'Trailers' },
            { id: 'tanker', label: 'Tankers' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setSelectedType(tab.id)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedType === tab.id
                  ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                  : 'bg-slate-100 dark:bg-navy-950 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredVehicles.map((vh) => (
            <div
              key={vh.id}
              className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={vh.image}
                    alt={vh.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent" />
                  
                  <span className={`absolute top-3 right-3 px-3 py-1 text-[11px] font-bold rounded-full border ${getStatusBadge(vh.availability)}`}>
                    {vh.availability}
                  </span>
                  
                  <span className="absolute bottom-3 left-3 px-3 py-1 bg-navy-950/80 backdrop-blur-md text-white text-xs font-bold rounded-full">
                    {vh.type}
                  </span>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                    {vh.name}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-300 line-clamp-2">
                    {vh.description}
                  </p>

                  <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Load Capacity:</span>
                      <span className="font-mono font-bold text-slate-900 dark:text-white">{vh.loadCapacity}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Dimensions:</span>
                      <span className="font-mono text-slate-700 dark:text-slate-300">{vh.dimensions}</span>
                    </div>
                  </div>

                  <div className="space-y-1 pt-1">
                    <div className="text-[10px] font-bold uppercase text-slate-400">Suitable Goods:</div>
                    <div className="flex flex-wrap gap-1">
                      {vh.suitableGoods.map((sg, idx) => (
                        <span key={idx} className="px-2 py-0.5 bg-slate-100 dark:bg-navy-800 text-slate-700 dark:text-slate-300 rounded text-[10px]">
                          {sg}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="p-5 pt-0">
                <button
                  onClick={() => setSelectedVehicleForQuote(vh)}
                  className="w-full py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-1 transition-colors"
                >
                  <span>Request Vehicle</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Vehicle Request Quote Modal */}
      {selectedVehicleForQuote && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-white dark:bg-navy-900 w-full max-w-2xl p-6 sm:p-8 rounded-3xl shadow-2xl border border-slate-200 dark:border-navy-700 relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedVehicleForQuote(null)}
              className="absolute top-4 right-4 p-2 rounded-full hover:bg-slate-100 dark:hover:bg-navy-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
            <QuoteForm preselectedVehicle={`${selectedVehicleForQuote.name} (${selectedVehicleForQuote.type})`} />
          </div>
        </div>
      )}

    </div>
  );
};
