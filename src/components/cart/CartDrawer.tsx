import React, { useState } from 'react';
import { useCart } from '../../context/CartContext';
import {
  X,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  ShieldAlert,
  CheckCircle2,
  Sparkles,
  Truck,
  FileText,
  CreditCard,
  Phone,
  MapPin,
  Clock,
  Tag
} from 'lucide-react';
import { Link } from 'react-router-dom';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    closeCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    cartSubtotal,
    taxAmount,
    shippingFee,
    discountAmount,
    applyCoupon,
    appliedCoupon,
    grandTotal,
    totalItemsCount,
    hasPrescriptionItems
  } = useCart();

  const [couponInput, setCouponInput] = useState('');
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [prescriptionFile, setPrescriptionFile] = useState<File | null>(null);
  const [orderSuccess, setOrderSuccess] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    notes: '',
    paymentMethod: 'cod' as 'cod' | 'card' | 'upi'
  });

  if (!isCartOpen) return null;

  const handleCouponSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponInput) return;
    applyCoupon(couponInput);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (hasPrescriptionItems && !prescriptionFile) {
      alert('Please upload a valid doctor prescription for your prescription medications.');
      return;
    }

    const newOrderId = `PHARMA-${Math.floor(100000 + Math.random() * 900000)}`;
    setOrderSuccess(newOrderId);
    clearCart();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div
        onClick={closeCart}
        className="absolute inset-0 bg-slate-950/60 backdrop-blur-sm transition-opacity animate-fadeIn"
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-navy-950 shadow-2xl flex flex-col justify-between border-l border-slate-200 dark:border-navy-800 animate-slideLeft">
          
          {/* Drawer Header */}
          <div className="p-6 border-b border-slate-200 dark:border-navy-800 bg-slate-50/50 dark:bg-navy-900/50 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-xl bg-brand-orange/10 flex items-center justify-center text-brand-orange">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black text-slate-900 dark:text-white flex items-center space-x-2">
                  <span>24/7 Pharma Cart</span>
                  {totalItemsCount > 0 && (
                    <span className="px-2 py-0.5 text-xs font-bold bg-brand-orange text-white rounded-full">
                      {totalItemsCount}
                    </span>
                  )}
                </h2>
                <p className="text-[11px] font-medium text-slate-500">
                  24/7 Express Doorstep Delivery (30-45 Mins)
                </p>
              </div>
            </div>
            <button
              onClick={closeCart}
              className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 rounded-xl hover:bg-slate-100 dark:hover:bg-navy-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Drawer Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            
            {/* Order Success State */}
            {orderSuccess ? (
              <div className="py-8 text-center space-y-4 animate-scaleUp">
                <div className="w-16 h-16 bg-emerald-500/10 text-emerald-500 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-xl font-black text-slate-900 dark:text-white">
                  Pharma Order Placed!
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 max-w-xs mx-auto leading-relaxed">
                  Your prescription and items are dispatched! Our 24/7 courier is on the way to your delivery address.
                </p>
                <div className="p-4 bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 rounded-2xl text-left space-y-2 text-xs">
                  <div className="flex justify-between font-bold">
                    <span className="text-slate-600 dark:text-slate-400">Order Ref:</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400">{orderSuccess}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">ETA:</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center space-x-1">
                      <Clock className="w-3.5 h-3.5 text-brand-orange" />
                      <span>Within 35 Mins</span>
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600 dark:text-slate-400">Customer:</span>
                    <span className="font-medium text-slate-800 dark:text-slate-200">{formData.fullName || 'Valued Customer'}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setOrderSuccess(null);
                    setIsCheckingOut(false);
                    closeCart();
                  }}
                  className="w-full py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-lg transition-all"
                >
                  Back to Store
                </button>
              </div>
            ) : isCheckingOut ? (
              /* Checkout Form */
              <form onSubmit={handleCheckoutSubmit} className="space-y-4 animate-fadeIn">
                <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-navy-800">
                  <h3 className="text-sm font-extrabold text-slate-900 dark:text-white flex items-center space-x-2">
                    <Truck className="w-4 h-4 text-brand-orange" />
                    <span>24/7 Delivery Details</span>
                  </h3>
                  <button
                    type="button"
                    onClick={() => setIsCheckingOut(false)}
                    className="text-xs font-bold text-brand-orange hover:underline"
                  >
                    ← Back to Cart
                  </button>
                </div>

                {hasPrescriptionItems && (
                  <div className="p-3.5 bg-amber-50 dark:bg-amber-950/40 border border-amber-300 dark:border-amber-700 rounded-xl space-y-2 text-xs">
                    <div className="flex items-start space-x-2 text-amber-800 dark:text-amber-300 font-bold">
                      <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                      <span>Doctor Prescription Required</span>
                    </div>
                    <p className="text-[11px] text-amber-700 dark:text-amber-400">
                      Your cart contains prescription drugs. Please upload a clear photo/PDF of your prescription.
                    </p>
                    <input
                      type="file"
                      accept="image/*,.pdf"
                      required={hasPrescriptionItems}
                      onChange={(e) => setPrescriptionFile(e.target.files?.[0] || null)}
                      className="block w-full text-xs text-slate-600 dark:text-slate-400 file:mr-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-brand-orange file:text-white hover:file:bg-brand-orange-hover cursor-pointer"
                    />
                  </div>
                )}

                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Doe"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-3 py-2 text-xs bg-slate-50 dark:bg-navy-900 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Phone Number (For 24/7 Dispatch Call) *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="tel"
                        required
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-navy-900 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Street Delivery Address *
                    </label>
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="text"
                        required
                        placeholder="House / Apt / Street Address"
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 dark:bg-navy-900 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Payment Mode
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'cod', label: 'Cash on 24/7 Delivery' },
                        { id: 'card', label: 'Credit Card' },
                        { id: 'upi', label: 'UPI / Wallet' }
                      ].map((pm) => (
                        <button
                          key={pm.id}
                          type="button"
                          onClick={() => setFormData({ ...formData, paymentMethod: pm.id as any })}
                          className={`p-2 rounded-xl text-[11px] font-bold border transition-all text-center ${
                            formData.paymentMethod === pm.id
                              ? 'border-brand-orange bg-brand-orange/10 text-brand-orange'
                              : 'border-slate-200 dark:border-navy-800 text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-navy-900'
                          }`}
                        >
                          {pm.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-navy-800 space-y-2 text-xs">
                  <div className="flex justify-between font-extrabold text-slate-900 dark:text-white text-sm">
                    <span>Payable Total:</span>
                    <span className="text-brand-orange">${grandTotal.toFixed(2)}</span>
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 bg-brand-orange hover:bg-brand-orange-hover text-white font-black text-xs rounded-xl shadow-lg shadow-brand-orange/30 transition-all flex items-center justify-center space-x-2"
                  >
                    <span>Place 24/7 Express Order (${grandTotal.toFixed(2)})</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>
            ) : cart.length === 0 ? (
              /* Empty Cart State */
              <div className="h-full flex flex-col items-center justify-center text-center py-16 space-y-4">
                <div className="w-20 h-20 bg-slate-100 dark:bg-navy-900 rounded-3xl flex items-center justify-center text-slate-400">
                  <ShoppingBag className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Your Pharma Cart is Empty
                  </h3>
                  <p className="text-xs text-slate-500 max-w-xs">
                    Browse our 24/7 medical store for prescription medicines, first aid, OTC products, and health kits.
                  </p>
                </div>
                <Link
                  to="/pharma"
                  onClick={closeCart}
                  className="px-6 py-3 bg-brand-orange hover:bg-brand-orange-hover text-white font-bold text-xs rounded-xl shadow-lg transition-all flex items-center space-x-2"
                >
                  <span>Explore 24/7 Pharma Products</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ) : (
              /* Cart Items List */
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="p-3.5 bg-slate-50 dark:bg-navy-900 border border-slate-200 dark:border-navy-800 rounded-2xl flex space-x-3 transition-all hover:border-slate-300 dark:hover:border-navy-700"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-16 h-16 object-cover rounded-xl shrink-0"
                    />

                    <div className="flex-1 flex flex-col justify-between space-y-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xs font-bold text-slate-900 dark:text-white line-clamp-1">
                            {item.product.name}
                          </h4>
                          <span className="text-[10px] text-slate-500 dark:text-slate-400 block">
                            {item.product.packSize} • {item.product.dosageForm}
                          </span>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-400 hover:text-red-500 transition-colors p-1"
                          title="Remove item"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {item.product.requiresPrescription && (
                        <span className="inline-flex items-center space-x-1 text-[10px] font-bold text-amber-600 dark:text-amber-400 bg-amber-500/10 px-1.5 py-0.5 rounded w-max">
                          <ShieldAlert className="w-3 h-3" />
                          <span>Rx Required</span>
                        </span>
                      )}

                      <div className="flex items-center justify-between pt-1">
                        <span className="text-xs font-extrabold text-brand-orange">
                          ${(item.product.price * item.quantity).toFixed(2)}
                          {item.quantity > 1 && (
                            <span className="text-[10px] font-normal text-slate-400 ml-1">
                              (${item.product.price.toFixed(2)}/ea)
                            </span>
                          )}
                        </span>

                        {/* Quantity controls */}
                        <div className="flex items-center space-x-1.5 bg-white dark:bg-navy-950 border border-slate-200 dark:border-navy-800 rounded-lg p-1">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="w-5 h-5 rounded flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-bold text-slate-900 dark:text-white px-1">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="w-5 h-5 rounded flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-navy-900 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Drawer Footer (Summary & Action) */}
          {cart.length > 0 && !isCheckingOut && !orderSuccess && (
            <div className="p-6 border-t border-slate-200 dark:border-navy-800 bg-slate-50/80 dark:bg-navy-900/80 space-y-4">
              
              {/* Coupon Form */}
              <form onSubmit={handleCouponSubmit} className="flex space-x-2">
                <div className="relative flex-1">
                  <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    placeholder="Coupon Code (HEALTH10)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="w-full pl-8 pr-3 py-2 text-xs uppercase bg-white dark:bg-navy-950 border border-slate-300 dark:border-navy-700 rounded-xl text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-orange outline-none"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 bg-slate-900 dark:bg-navy-800 hover:bg-brand-orange text-white text-xs font-bold rounded-xl transition-colors"
                >
                  Apply
                </button>
              </form>

              {appliedCoupon && (
                <div className="flex items-center justify-between text-xs text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/30 px-3 py-1.5 rounded-xl border border-emerald-200 dark:border-emerald-800">
                  <span>Coupon {appliedCoupon} Applied</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              {/* Price Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-slate-900 dark:text-white">${cartSubtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Estimated Tax (5%)</span>
                  <span className="font-semibold text-slate-900 dark:text-white">${taxAmount.toFixed(2)}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="flex items-center space-x-1">
                    <span>24/7 Doorstep Delivery</span>
                    {shippingFee === 0 && (
                      <span className="text-[10px] bg-emerald-500/10 text-emerald-500 font-bold px-1.5 py-0.5 rounded">
                        FREE OVER $50
                      </span>
                    )}
                  </span>
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {shippingFee === 0 ? '$0.00' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-500 font-bold">
                    <span>Discount</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-black text-slate-900 dark:text-white text-base pt-2 border-t border-slate-200 dark:border-navy-700">
                  <span>Total</span>
                  <span className="text-brand-orange">${grandTotal.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout CTA */}
              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-3.5 bg-gradient-to-r from-brand-orange to-amber-600 hover:from-amber-600 hover:to-brand-orange text-white font-extrabold text-xs rounded-xl shadow-lg shadow-brand-orange/30 transition-all flex items-center justify-center space-x-2 transform hover:-translate-y-0.5"
              >
                <span>Proceed to 24/7 Checkout (${grandTotal.toFixed(2)})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
