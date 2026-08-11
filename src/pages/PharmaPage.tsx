import React, { useState } from 'react';
import { Seo } from '../components/common/Seo';
import { PHARMA_PRODUCTS } from '../data/mockData';
import { useCart } from '../context/CartContext';
import {
  ShoppingBag,
  Search,
  Plus,
  Minus,
  Trash2,
  ShieldCheck,
  CheckCircle2,
  X,
  CreditCard,
  Filter
} from 'lucide-react';
import { toast } from 'react-toastify';

export const PharmaPage: React.FC = () => {
  const { cart, addToCart, removeFromCart, updateQuantity, clearCart, totalAmount, itemCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);

  const categories = [
    'All',
    'Prescription',
    'OTC',
    'Vitamins & Wellness',
    'Medical Equipment',
    'Personal Care',
    'Baby Care',
    'First Aid'
  ];

  const filteredProducts = PHARMA_PRODUCTS.filter((p) => {
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.shortDescription.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.manufacturer.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCat && matchesSearch;
  });

  const handleCheckout = () => {
    if (cart.length === 0) return;
    toast.success(`Pharmacy Order Placed Successfully! Total: ₹${totalAmount.toFixed(2)}. Express delivery dispatched.`);
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      <Seo
        title="24/7 Online E-Pharmacy & Medicines | Medicare Plus"
        description="Order 100% genuine prescription medicines, OTC drugs, health supplements, baby care, and medical equipment online with fast delivery."
      />

      <div className="bg-slate-50 dark:bg-slate-950 min-h-screen py-12 transition-colors font-sans">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="px-4 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 text-xs font-extrabold uppercase tracking-widest border border-blue-200 dark:border-blue-900/50">
                24/7 Authentic E-Pharmacy
              </span>
              <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white">
                Genuine Medicines & Essentials
              </h1>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Cold-chain stored medications, medical equipment, and daily wellness items.
              </p>
            </div>

            {/* Cart Trigger Button */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center space-x-3 transition-transform hover:scale-105 relative"
            >
              <ShoppingBag className="w-5 h-5" />
              <span>Shopping Cart</span>
              {itemCount > 0 && (
                <span className="w-6 h-6 rounded-full bg-red-500 text-white text-[11px] font-black flex items-center justify-center shadow">
                  {itemCount}
                </span>
              )}
            </button>
          </div>

          {/* Search & Category Filter */}
          <div className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-4">
            <div className="relative">
              <Search className="w-4 h-4 text-slate-400 absolute left-4 top-3.5" />
              <input
                type="text"
                placeholder="Search medicines, equipment, vitamins, manufacturer..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-slate-50 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-2xl text-xs font-semibold text-slate-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? 'bg-blue-600 text-white shadow-md'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-blue-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((prod) => (
              <div
                key={prod.id}
                className="p-6 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-4 group"
              >
                <div className="space-y-3">
                  <div className="relative h-48 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
                    <img
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {prod.requiresPrescription && (
                      <span className="absolute top-3 left-3 bg-rose-600 text-white px-2.5 py-1 rounded-xl text-[10px] font-extrabold shadow uppercase tracking-wider">
                        Rx Required
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-blue-600 dark:text-blue-400">
                      {prod.category}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">{prod.packSize}</span>
                  </div>

                  <h3 className="text-base font-black text-slate-900 dark:text-white leading-tight">
                    {prod.name}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2 leading-relaxed">
                    {prod.shortDescription}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                  <div>
                    <span className="text-xl font-black text-slate-900 dark:text-white">₹{prod.price}</span>
                    {prod.originalPrice && (
                      <span className="text-xs text-slate-400 line-through ml-2">₹{prod.originalPrice}</span>
                    )}
                  </div>

                  <button
                    onClick={() => addToCart(prod)}
                    className="px-4 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white text-xs font-extrabold rounded-2xl shadow-md transition-all flex items-center space-x-1"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

      {/* Shopping Cart Drawer / Modal */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-sm flex justify-end">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md h-full p-6 space-y-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-in slide-in-from-right duration-300">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-2">
                <ShoppingBag className="w-5 h-5 text-blue-600" />
                <h3 className="text-lg font-black text-slate-900 dark:text-white">Pharmacy Shopping Cart</h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto space-y-4 py-2">
              {cart.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
                  <p className="text-xs font-bold text-slate-500">Your cart is currently empty.</p>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3 text-xs"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-xl object-cover"
                    />

                    <div className="flex-1 space-y-1">
                      <h4 className="font-extrabold text-slate-900 dark:text-white line-clamp-1">
                        {item.product.name}
                      </h4>
                      <span className="text-blue-600 dark:text-blue-400 font-bold block">
                        ₹{item.product.price} x {item.quantity} = ₹{(item.product.price * item.quantity).toFixed(2)}
                      </span>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center space-x-1.5">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 font-black text-slate-800 dark:text-slate-200 flex items-center justify-center"
                      >
                        -
                      </button>
                      <span className="font-bold px-1">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-lg bg-slate-200 dark:bg-slate-700 font-black text-slate-800 dark:text-slate-200 flex items-center justify-center"
                      >
                        +
                      </button>
                    </div>

                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="text-red-500 hover:text-red-700 p-1"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Footer Summary & Checkout */}
            {cart.length > 0 && (
              <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
                <div className="flex justify-between text-sm font-black text-slate-900 dark:text-white">
                  <span>Subtotal Amount:</span>
                  <span className="text-blue-600">₹{totalAmount.toFixed(2)}</span>
                </div>
                <button
                  onClick={handleCheckout}
                  className="w-full py-4 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs uppercase tracking-wider rounded-2xl shadow-xl transition-all"
                >
                  Place Pharmacy Order
                </button>
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
};
