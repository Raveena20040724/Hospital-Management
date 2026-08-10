import React, { useState, useMemo } from 'react';
import {
  Calculator,
  Truck,
  Plane,
  Ship,
  Train,
  Zap,
  DollarSign,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle
} from 'lucide-react';
import { PriceCalculationInput, PriceCalculationResult } from '../../types';
import { Link } from 'react-router-dom';

export const PriceCalculator: React.FC = () => {
  const [formState, setFormState] = useState<PriceCalculationInput>({
    pickupLocation: 'Chicago, IL',
    deliveryLocation: 'New York, NY',
    weightKg: 25,
    lengthCm: 60,
    widthCm: 40,
    heightCm: 40,
    transportMode: 'road',
    deliverySpeed: 'standard'
  });

  const calculation: PriceCalculationResult = useMemo(() => {
    // Volumetric weight: (L x W x H) / 5000 for standard freight
    const volWeight = (formState.lengthCm * formState.widthCm * formState.heightCm) / 5000;
    const chargeableWeight = Math.max(formState.weightKg, volWeight);
    
    // Base mode multipliers
    let baseRate = 45;
    let ratePerKg = 1.8;
    let days = '2 - 3 Days';

    switch (formState.transportMode) {
      case 'air':
        baseRate = 120;
        ratePerKg = 4.5;
        days = '1 - 2 Days';
        break;
      case 'sea':
        baseRate = 80;
        ratePerKg = 0.9;
        days = '10 - 15 Days';
        break;
      case 'rail':
        baseRate = 35;
        ratePerKg = 1.2;
        days = '3 - 5 Days';
        break;
      case 'express':
        baseRate = 150;
        ratePerKg = 6.0;
        days = 'Same Day / Overnight';
        break;
      default: // road
        baseRate = 45;
        ratePerKg = 1.8;
        days = '2 - 4 Days';
        break;
    }

    // Speed Surcharges
    let speedMultiplier = 1.0;
    if (formState.deliverySpeed === 'express') {
      speedMultiplier = 1.35;
      days = 'Next Day';
    } else if (formState.deliverySpeed === 'same-day') {
      speedMultiplier = 1.8;
      days = '6 - 12 Hours';
    }

    const weightCharge = chargeableWeight * ratePerKg;
    const subtotal = (baseRate + weightCharge) * speedMultiplier;
    const fuelSurcharge = subtotal * 0.12; // 12% fuel surcharge
    const taxAndFees = subtotal * 0.08;   // 8% tax & fees
    const estimatedPriceUSD = Math.round(subtotal + fuelSurcharge + taxAndFees);

    return {
      estimatedPriceUSD,
      estimatedDeliveryDays: days,
      distanceKm: 1280,
      volumetricWeightKg: Math.round(volWeight * 10) / 10,
      chargeableWeightKg: Math.round(chargeableWeight * 10) / 10,
      breakdown: {
        baseRate,
        weightCharge: Math.round(weightCharge),
        speedSurcharge: Math.round(subtotal - (baseRate + weightCharge)),
        fuelSurcharge: Math.round(fuelSurcharge),
        taxAndFees: Math.round(taxAndFees)
      }
    };
  }, [formState]);

  return (
    <div className="bg-white dark:bg-navy-900 rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-200 dark:border-navy-700">
      <div className="flex items-center space-x-3 mb-8">
        <div className="w-12 h-12 rounded-2xl bg-brand-orange/10 text-brand-orange flex items-center justify-center">
          <Calculator className="w-6 h-6 stroke-[2.5]" />
        </div>
        <div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">
            Delivery Price & Shipping Calculator
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
            Get instant estimates for any weight, volume, or transport velocity.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Input Column */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Pickup & Destination */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">
                Pickup Origin
              </label>
              <input
                type="text"
                value={formState.pickupLocation}
                onChange={(e) => setFormState({ ...formState, pickupLocation: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-1.5">
                Delivery Destination
              </label>
              <input
                type="text"
                value={formState.deliveryLocation}
                onChange={(e) => setFormState({ ...formState, deliveryLocation: e.target.value })}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-semibold text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
            </div>
          </div>

          {/* Freight Mode Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
              Select Transport Mode
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
              {[
                { id: 'road', name: 'Road', icon: Truck },
                { id: 'air', name: 'Air', icon: Plane },
                { id: 'sea', name: 'Sea', icon: Ship },
                { id: 'rail', name: 'Rail', icon: Train },
                { id: 'express', name: 'Express', icon: Zap }
              ].map((m) => {
                const IconComp = m.icon;
                const isSel = formState.transportMode === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setFormState({ ...formState, transportMode: m.id as any })}
                    className={`py-3 px-2 rounded-xl text-xs font-bold flex flex-col items-center justify-center space-y-1 transition-all border ${
                      isSel
                        ? 'bg-brand-orange text-white border-brand-orange shadow-md shadow-brand-orange/25'
                        : 'bg-slate-50 dark:bg-navy-950 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-navy-800 hover:border-brand-orange'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                    <span>{m.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Weight & Dimensions */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Weight (kg)
              </label>
              <input
                type="number"
                min="1"
                value={formState.weightKg}
                onChange={(e) => setFormState({ ...formState, weightKg: Number(e.target.value) || 1 })}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Length (cm)
              </label>
              <input
                type="number"
                min="1"
                value={formState.lengthCm}
                onChange={(e) => setFormState({ ...formState, lengthCm: Number(e.target.value) || 1 })}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Width (cm)
              </label>
              <input
                type="number"
                min="1"
                value={formState.widthCm}
                onChange={(e) => setFormState({ ...formState, widthCm: Number(e.target.value) || 1 })}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Height (cm)
              </label>
              <input
                type="number"
                min="1"
                value={formState.heightCm}
                onChange={(e) => setFormState({ ...formState, heightCm: Number(e.target.value) || 1 })}
                className="w-full px-3 py-2.5 bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-sm font-mono font-bold text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Delivery Velocity Speed */}
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase mb-2">
              Delivery Velocity
            </label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'standard', title: 'Standard Freight', desc: 'Best Value' },
                { id: 'express', title: 'Express Freight', desc: 'Priority Air/Road' },
                { id: 'same-day', title: 'Same-Day / Rush', desc: 'Immediate Dispatch' }
              ].map((sp) => (
                <button
                  key={sp.id}
                  type="button"
                  onClick={() => setFormState({ ...formState, deliverySpeed: sp.id as any })}
                  className={`p-3 rounded-xl text-left transition-all border ${
                    formState.deliverySpeed === sp.id
                      ? 'bg-navy-950 text-white border-brand-orange dark:bg-navy-800'
                      : 'bg-slate-50 dark:bg-navy-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-navy-800 hover:border-slate-400'
                  }`}
                >
                  <div className="text-xs font-bold">{sp.title}</div>
                  <div className="text-[10px] text-brand-orange">{sp.desc}</div>
                </button>
              ))}
            </div>
          </div>

        </div>

        {/* Right Output Summary Column */}
        <div className="lg:col-span-5 bg-gradient-to-b from-navy-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-navy-800 flex flex-col justify-between shadow-2xl relative overflow-hidden">
          <div className="space-y-6">
            
            <div className="flex items-center justify-between border-b border-navy-800 pb-4">
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                Estimated Rate
              </span>
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-400 rounded-full text-xs font-bold flex items-center space-x-1">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>Instant Estimate</span>
              </span>
            </div>

            <div className="space-y-1">
              <div className="text-xs text-slate-400">Total Price Estimate</div>
              <div className="text-4xl sm:text-5xl font-black text-brand-orange font-mono">
                ${calculation.estimatedPriceUSD.toLocaleString()}
              </div>
              <p className="text-[11px] text-slate-400">
                Includes fuel surcharges & handling taxes.
              </p>
            </div>

            <div className="p-4 bg-navy-900/80 rounded-2xl border border-navy-700 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400 flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-brand-orange" />
                  <span>Est. Transit Time:</span>
                </span>
                <span className="font-extrabold text-white">{calculation.estimatedDeliveryDays}</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Chargeable Weight:</span>
                <span className="font-mono font-bold text-white">{calculation.chargeableWeightKg} kg</span>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Volumetric Weight:</span>
                <span className="font-mono text-slate-300">{calculation.volumetricWeightKg} kg</span>
              </div>
            </div>

            {/* Breakdown List */}
            <div className="space-y-2 text-xs border-t border-navy-800 pt-4">
              <div className="text-slate-400 font-bold uppercase text-[10px] tracking-widest">
                Cost Breakdown:
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Base Transit Fee:</span>
                <span className="font-mono">${calculation.breakdown.baseRate}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Weight Charge:</span>
                <span className="font-mono">${calculation.breakdown.weightCharge}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Fuel Surcharge (12%):</span>
                <span className="font-mono">${calculation.breakdown.fuelSurcharge}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Taxes & Handling (8%):</span>
                <span className="font-mono">${calculation.breakdown.taxAndFees}</span>
              </div>
            </div>

          </div>

          <div className="pt-6">
            <Link
              to="/contact#quote"
              className="w-full py-4 bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-brand-orange/30 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
            >
              <span>Book This Freight Quote</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
};
