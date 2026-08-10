import React, { useState, useMemo } from 'react';
import { Seo } from '../components/common/Seo';
import { MOCK_PHARMA_PRODUCTS } from '../data/mockData';
import { PharmaProduct } from '../types';
import { useCart } from '../context/CartContext';
import {
  Pill,
  Search,
  ShoppingCart,
  ShieldAlert,
  Star,
  CheckCircle2,
  PhoneCall,
  Clock,
  Truck,
  Plus,
  Info,
  X,
  Sparkles,
  Zap
} from 'lucide-react';

export const PharmaPage: React.FC = () => {
  const { addToCart, openCart } = useCart();

  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating'>('featured');
  const [selectedProductModal, setSelectedProductModal] = useState<PharmaProduct | null>(null);
  const [modalQuantity, setModalQuantity] = useState<number>(1);

  const categories = [
    { id: 'all', label: 'All Products' },
    { id: 'Prescription', label: 'Prescription Drugs' },
    { id: 'OTC', label: 'OTC Medicines' },
    { id: 'First Aid', label: 'First Aid & Trauma' },
    { id: 'Vitamins & Wellness', label: 'Vitamins & Wellness' },
    { id: 'Medical Equipment', label: 'Medical Equipment' },
    { id: 'Personal Care', label: 'Personal Care' }
  ];

  const filteredProducts = useMemo(() => {
    let result = MOCK_PHARMA_PRODUCTS.filter((prod) => {
      const matchCat = selectedCategory === 'all' || prod.category === selectedCategory;
      const matchQuery =
        prod.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
        prod.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchQuery;
    });

    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [selectedCategory, searchQuery, sortBy]);

  const handleAddToCartClick = (product: PharmaProduct, e?: React.MouseEvent) => {
    e?.stopPropagation();
    addToCart(product, 1);
  };

  return (
    <div className="space-y-12 pb-16">
      <Seo title="24/7 Express Pharma Store | SwiftRoute Medical Delivery" />

      {/* Hero Banner Section */}
      <section className="relative bg-gradient-to-r from-navy-950 via-slate-900 to-navy-950 text-white py-16 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#f97316_1px,transparent_1px)] [background-size:24px_24px] opacity-10" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-brand-orange/20 border border-brand-orange/30 text-brand-orange text-xs font-black tracking-wider uppercase">
            <Zap className="w-3.5 h-3.5 animate-pulse" />
            <span>24/7 Express Pharmacy Service</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl font-black leading-tight text-white">
                Doorstep Medicines Delivered <span className="text-brand-orange">24/7 in 35 Mins</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
                Order genuine hospital-grade pharmaceuticals, prescription medicines, emergency first aid, and diagnostic monitors with temperature-controlled cold chain dispatch.
              </p>
              
              <div className="flex flex-wrap gap-4 pt-2 text-xs font-semibold">
                <div className="flex items-center space-x-2 bg-navy-900/80 px-3.5 py-2 rounded-xl border border-navy-800">
                  <Clock className="w-4 h-4 text-emerald-400" />
                  <span>24/7 Open 365 Days</span>
                </div>
                <div className="flex items-center space-x-2 bg-navy-900/80 px-3.5 py-2 rounded-xl border border-navy-800">
                  <Truck className="w-4 h-4 text-brand-orange" />
                  <span>Free Delivery Over $50</span>
                </div>
                <div className="flex items-center space-x-2 bg-navy-900/80 px-3.5 py-2 rounded-xl border border-navy-800">
                  <ShieldAlert className="w-4 h-4 text-amber-400" />
                  <span>GDP Certified Quality</span>
                </div>
              </div>
            </div>

            {/* Emergency Hotline Box */}
            <div className="p-6 bg-gradient-to-br from-navy-900 to-navy-950 border border-navy-800 rounded-3xl shadow-2xl space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-red-500/20 rounded-2xl flex items-center justify-center text-red-400">
                    <PhoneCall className="w-6 h-6 animate-bounce" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white">24/7 Pharmacist Hotline</h3>
                    <p className="text-xs text-slate-400">Need urgent prescription advice?</p>
                  </div>
                </div>
                <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-[11px] font-bold rounded-full border border-emerald-500/30">
                  Pharmacist Online
                </span>
              </div>
              <div className="text-2xl font-black text-white font-mono">
                +1 (800) 555-PHARMA
              </div>
              <p className="text-[11px] text-slate-400">
                Call anytime for emergency drug orders, temperature-sensitive storage support, or doctor prescription validation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Catalog & Search Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Filter Bar */}
        <div className="bg-white dark:bg-navy-900 p-5 rounded-3xl border border-slate-200 dark:border-navy-700 shadow-xl space-y-4">
          
          {/* Top Row: Search and Sort */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
              <input
                type="text"
                placeholder="Search medicines, vitamins, equipment..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-xs bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange focus:outline-none"
              />
            </div>

            <div className="flex items-center space-x-3 w-full md:w-auto justify-between md:justify-end">
              <span className="text-xs font-semibold text-slate-500">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3 py-2 text-xs bg-slate-50 dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-orange"
              >
                <option value="featured">Featured Items</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>

              <button
                onClick={openCart}
                className="px-4 py-2 bg-brand-orange hover:bg-brand-orange-hover text-white text-xs font-bold rounded-xl shadow-md flex items-center space-x-2 transition-transform active:scale-95"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>View Cart</span>
              </button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-100 dark:border-navy-800">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-brand-orange text-white shadow-md shadow-brand-orange/30'
                    : 'bg-slate-100 dark:bg-navy-950 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-navy-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-800 space-y-3">
            <Pill className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">No products found</h3>
            <p className="text-xs text-slate-500">Try adjusting your search terms or category selection.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 bg-brand-orange text-white text-xs font-bold rounded-xl"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => {
                  setSelectedProductModal(product);
                  setModalQuantity(1);
                }}
                className="bg-white dark:bg-navy-900 rounded-3xl border border-slate-200 dark:border-navy-700 overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between group cursor-pointer"
              >
                <div>
                  {/* Image Container */}
                  <div className="relative h-44 overflow-hidden bg-slate-100 dark:bg-navy-950">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    
                    {/* Prescription Tag */}
                    {product.requiresPrescription ? (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-amber-500 text-white text-[10px] font-black rounded-full shadow flex items-center space-x-1">
                        <ShieldAlert className="w-3 h-3" />
                        <span>Rx Required</span>
                      </span>
                    ) : (
                      <span className="absolute top-3 left-3 px-2.5 py-1 bg-emerald-600 text-white text-[10px] font-black rounded-full shadow">
                        OTC / Direct Purchase
                      </span>
                    )}

                    {/* Pack size badge */}
                    <span className="absolute bottom-3 right-3 px-2.5 py-0.5 bg-navy-950/80 backdrop-blur-md text-slate-200 text-[10px] font-bold rounded-full">
                      {product.packSize}
                    </span>
                  </div>

                  {/* Body Info */}
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-slate-400">
                      <span className="font-semibold text-brand-orange">{product.category}</span>
                      <div className="flex items-center space-x-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        <span>{product.rating}</span>
                        <span className="text-slate-400 font-normal">({product.reviewsCount})</span>
                      </div>
                    </div>

                    <h3 className="text-sm font-black text-slate-900 dark:text-white group-hover:text-brand-orange transition-colors line-clamp-2 leading-snug">
                      {product.name}
                    </h3>

                    <p className="text-[11px] text-slate-600 dark:text-slate-300 line-clamp-2 leading-relaxed">
                      {product.shortDescription}
                    </p>

                    <div className="text-[10px] text-slate-400">
                      Mfr: <span className="font-semibold text-slate-600 dark:text-slate-300">{product.manufacturer}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Price & Add to Cart */}
                <div className="p-5 pt-0 space-y-3">
                  <div className="flex items-baseline space-x-2">
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      ${product.price.toFixed(2)}
                    </span>
                    {product.originalPrice && (
                      <span className="text-xs text-slate-400 line-through">
                        ${product.originalPrice.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <button
                    onClick={(e) => handleAddToCartClick(product, e)}
                    className="w-full py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-xs rounded-xl shadow-md shadow-brand-orange/20 flex items-center justify-center space-x-2 transition-all transform active:scale-95"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </section>

      {/* Product Detail Modal */}
      {selectedProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white dark:bg-navy-900 border border-slate-200 dark:border-navy-700 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative">
            
            <button
              onClick={() => setSelectedProductModal(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-navy-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="h-64 rounded-2xl overflow-hidden bg-slate-100 dark:bg-navy-950">
                <img
                  src={selectedProductModal.image}
                  alt={selectedProductModal.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="space-y-4">
                <div>
                  <span className="px-2.5 py-0.5 bg-brand-orange/10 text-brand-orange text-[10px] font-bold rounded-full">
                    {selectedProductModal.category}
                  </span>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white mt-1">
                    {selectedProductModal.name}
                  </h3>
                  <div className="flex items-center space-x-2 text-xs text-slate-500 mt-1">
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      {selectedProductModal.dosageForm}
                    </span>
                    <span>•</span>
                    <span>{selectedProductModal.packSize}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {selectedProductModal.fullDescription}
                </p>

                {selectedProductModal.usageInstructions && (
                  <div className="p-3 bg-slate-50 dark:bg-navy-950 rounded-xl text-[11px] space-y-1">
                    <span className="font-bold text-slate-700 dark:text-slate-200 block">
                      Usage Instructions:
                    </span>
                    <p className="text-slate-600 dark:text-slate-400">
                      {selectedProductModal.usageInstructions}
                    </p>
                  </div>
                )}

                {selectedProductModal.warnings && (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-[11px] text-amber-800 dark:text-amber-300">
                    <span className="font-bold block">Safety Notice:</span>
                    <p>{selectedProductModal.warnings}</p>
                  </div>
                )}

                <div className="flex items-center justify-between pt-2">
                  <div className="text-2xl font-black text-slate-900 dark:text-white">
                    ${(selectedProductModal.price * modalQuantity).toFixed(2)}
                  </div>

                  <div className="flex items-center space-x-2">
                    <div className="flex items-center border border-slate-200 dark:border-navy-700 rounded-xl px-2 py-1 space-x-2">
                      <button
                        onClick={() => setModalQuantity((q) => Math.max(1, q - 1))}
                        className="text-xs font-bold px-1.5 hover:text-brand-orange"
                      >
                        -
                      </button>
                      <span className="text-xs font-bold text-slate-900 dark:text-white">
                        {modalQuantity}
                      </span>
                      <button
                        onClick={() => setModalQuantity((q) => q + 1)}
                        className="text-xs font-bold px-1.5 hover:text-brand-orange"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        addToCart(selectedProductModal, modalQuantity);
                        setSelectedProductModal(null);
                      }}
                      className="px-4 py-2.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-xs rounded-xl shadow-md"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
