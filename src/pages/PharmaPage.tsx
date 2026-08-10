import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { PHARMA_PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import { ShoppingBag, Search, Plus, ShieldCheck, CheckCircle2 } from 'lucide-react';

export const PharmaPage: React.FC = () => {
  const { addToCart } = useCart();
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = PHARMA_PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="font-sans max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 text-left">
      <Seo
        title="24/7 E-Pharmacy & Prescription Medicines | Medicare Plus Hospital"
        description="Order genuine prescription medicines, OTC drugs, health supplements, and medical equipment online."
      />

      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="px-3.5 py-1 bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 text-xs font-bold uppercase tracking-wider rounded-full">
          24/7 Online E-Pharmacy
        </span>
        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          Genuine Medicines & Healthcare Products
        </h1>
        <p className="text-sm text-slate-500">
          Upload doctor prescription or order OTC health essentials with Express 2-hour doorstep delivery.
        </p>
      </div>

      <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-3.5" />
          <input
            type="text"
            placeholder="Search medicines, equipment, vitamins (e.g. Crestor)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProducts.map((prod) => (
          <div
            key={prod.id}
            className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col justify-between space-y-4"
          >
            <div className="space-y-3">
              <img src={prod.image} alt={prod.name} className="w-full h-48 rounded-2xl object-cover" />
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold px-2.5 py-1 bg-blue-50 dark:bg-blue-950 text-blue-600 rounded-full">
                  {prod.category}
                </span>
                <span className="text-xs font-semibold text-slate-400">{prod.packSize}</span>
              </div>

              <h3 className="text-base font-extrabold text-slate-900 dark:text-white">{prod.name}</h3>
              <p className="text-xs text-slate-500 line-clamp-2">{prod.shortDescription}</p>
            </div>

            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xl font-black text-slate-900 dark:text-white">${prod.price}</span>
                {prod.originalPrice && <span className="text-xs text-slate-400 line-through ml-1">${prod.originalPrice}</span>}
              </div>

              <button
                onClick={() => addToCart(prod)}
                className="px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl shadow-md transition-all flex items-center space-x-1"
              >
                <Plus className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
