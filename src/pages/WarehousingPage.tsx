import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { WAREHOUSES } from '../data/mockData';
import { Warehouse } from '../types';
import { InteractiveMap } from '../components/common/InteractiveMap';
import {
  Building2,
  ShieldCheck,
  Thermometer,
  Boxes,
  CheckCircle2,
  Lock,
  Search,
  Eye,
  ArrowRight,
  Package,
  Layers
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const WarehousingPage: React.FC = () => {
  const [selectedWarehouse, setSelectedWarehouse] = useState<Warehouse>(WAREHOUSES[0]);
  const [skuSearch, setSkuSearch] = useState<string>('SKU-99402');
  const [mockStockResult, setMockStockResult] = useState<any>({
    sku: 'SKU-99402',
    name: 'Industrial Micro-Controllers (Box of 50)',
    stockCount: 4250,
    binLocation: 'Bay-B12, Shelf-4',
    status: 'In Stock',
    warehouse: 'Chicago Central Logistics Hub'
  });

  const handleStockSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setMockStockResult({
      sku: skuSearch.toUpperCase(),
      name: `Inventory Commodity Item (${skuSearch.toUpperCase()})`,
      stockCount: Math.floor(Math.random() * 5000) + 200,
      binLocation: `Vault-${Math.floor(Math.random() * 20) + 1}, Rack-A`,
      status: 'In Stock & Ready for Pick',
      warehouse: selectedWarehouse.name
    });
  };

  return (
    <div className="space-y-16 pb-16">
      <Seo title="Warehousing & Storage Facilities | SwiftRoute 25+ Strategic Hubs" />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 text-center space-y-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="px-3.5 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase tracking-wider">
            Smart Storage Network
          </span>
          <h1 className="text-4xl sm:text-5xl font-black text-white mt-2">
            Warehousing, Cross-Docking & Fulfillment
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Over 2.7 million sq ft of climate-controlled, CCTV-monitored, WMS-integrated storage across 25 strategic locations.
          </p>
        </div>
      </section>

      {/* Interactive Map & Warehouse Selector */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">
              Explore Our Regional Storage Hubs
            </h2>
            <p className="text-xs text-slate-500">Click any marker to inspect storage capacity and available square footage.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7">
            <InteractiveMap
              warehouses={WAREHOUSES}
              selectedId={selectedWarehouse.id}
              onSelectWarehouse={(wh) => setSelectedWarehouse(wh)}
              height="h-[480px]"
            />
          </div>

          {/* Active Selected Warehouse Inspector Card */}
          <div className="lg:col-span-5 bg-white dark:bg-navy-900 p-6 sm:p-8 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-xl space-y-6">
            <div className="relative h-44 rounded-2xl overflow-hidden">
              <img
                src={selectedWarehouse.image}
                alt={selectedWarehouse.name}
                className="w-full h-full object-cover"
              />
              <span className="absolute top-3 right-3 px-3 py-1 bg-navy-950/80 text-brand-orange text-xs font-bold rounded-full">
                {selectedWarehouse.state}
              </span>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
                {selectedWarehouse.name}
              </h3>
              <p className="text-xs text-slate-500">{selectedWarehouse.location}</p>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl">
                <span className="text-slate-400">Total Capacity:</span>
                <div className="font-mono font-bold text-slate-900 dark:text-white text-sm">{selectedWarehouse.totalCapacitySqFt}</div>
              </div>
              <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl">
                <span className="text-slate-400">Available Space:</span>
                <div className="font-mono font-bold text-emerald-500 text-sm">{selectedWarehouse.availableStorageSqFt}</div>
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="font-bold text-slate-700 dark:text-slate-300">Facility Capabilities:</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedWarehouse.features.map((ft, idx) => (
                  <span key={idx} className="px-2.5 py-1 bg-brand-orange/10 text-brand-orange rounded-lg font-semibold text-[11px]">
                    {ft}
                  </span>
                ))}
              </div>
            </div>

            <Link
              to="/contact#quote"
              className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-md flex items-center justify-center space-x-2 transition-colors"
            >
              <span>Book Space at {selectedWarehouse.state}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* REAL-TIME STOCK TRACKING DEMO WIDGET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 p-8 sm:p-12 rounded-3xl border border-navy-800 text-white shadow-2xl space-y-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <span className="px-3 py-1 rounded-full bg-brand-orange/20 text-brand-orange text-xs font-bold uppercase">
                WMS Live Telemetry Portal Demo
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-2">
                Real-Time Stock & Inventory Lookup
              </h3>
            </div>
            <p className="text-xs text-slate-400 max-w-md">
              Our automated WMS portal syncs inventory levels every 30 seconds with instant bin-location retrieval.
            </p>
          </div>

          <form onSubmit={handleStockSearch} className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-grow">
              <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                value={skuSearch}
                onChange={(e) => setSkuSearch(e.target.value)}
                placeholder="Enter SKU / Item Code (e.g. SKU-99402)"
                className="w-full pl-12 pr-4 py-3 bg-navy-900 border border-navy-700 rounded-xl text-white font-mono text-sm focus:ring-2 focus:ring-brand-orange focus:outline-none uppercase"
              />
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-lg shadow-brand-orange/30 shrink-0"
            >
              Check Live WMS Stock
            </button>
          </form>

          {mockStockResult && (
            <div className="p-6 bg-navy-900/90 rounded-2xl border border-navy-700 grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-mono">
              <div>
                <span className="text-slate-400 block text-[10px]">SKU Number:</span>
                <span className="text-brand-orange font-bold text-sm">{mockStockResult.sku}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Available Units:</span>
                <span className="text-emerald-400 font-bold text-sm">{mockStockResult.stockCount.toLocaleString()} Units</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Bin Location:</span>
                <span className="text-white font-bold text-sm">{mockStockResult.binLocation}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Facility Location:</span>
                <span className="text-slate-200 font-bold text-xs">{mockStockResult.warehouse}</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Warehousing Key Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-3xl mx-auto space-y-2">
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Full-Spectrum Warehousing Solutions
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { title: '24/7 CCTV & Security Monitoring', desc: 'Continuous camera surveillance, biometric gate security, and armed security guards on-site.', icon: Lock },
            { title: 'Temperature-Controlled Storage', desc: 'Multi-zone cold vaults (-20°C to +15°C) for pharmaceuticals, vaccines, and perishable foods.', icon: Thermometer },
            { title: 'Order Fulfillment & Pick-Pack', desc: 'High-speed robotic picking, barcoding, custom kitting, and same-day carrier handoff.', icon: Boxes }
          ].map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div key={idx} className="bg-white dark:bg-navy-900 p-6 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-md space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
                  <IconComp className="w-6 h-6" />
                </div>
                <h4 className="font-extrabold text-base text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

    </div>
  );
};
