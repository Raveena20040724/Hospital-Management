import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { PharmaProduct, CartItem } from '../types';
import { toast } from 'react-toastify';

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: PharmaProduct, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  openCart: () => void;
  closeCart: () => void;
  toggleCart: () => void;
  cartSubtotal: number;
  taxAmount: number;
  shippingFee: number;
  discountAmount: number;
  applyCoupon: (code: string) => boolean;
  appliedCoupon: string | null;
  grandTotal: number;
  totalItemsCount: number;
  hasPrescriptionItems: boolean;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const CART_STORAGE_KEY = 'swiftroute_pharma_cart_v1';
const FREE_SHIPPING_THRESHOLD = 50.0;
const FLAT_SHIPPING_FEE = 4.99;
const TAX_RATE = 0.05; // 5% medical tax

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  // Sync with localStorage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error('Failed to save cart to localStorage:', e);
    }
  }, [cart]);

  const addToCart = (product: PharmaProduct, quantity: number = 1) => {
    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.product.id === product.id);

      if (existingIndex > -1) {
        const updated = [...prevCart];
        const newQty = updated[existingIndex].quantity + quantity;
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(newQty, product.stockCount || 99)
        };
        return updated;
      } else {
        return [...prevCart, { product, quantity: Math.min(quantity, product.stockCount || 99) }];
      }
    });

    toast.success(`🛒 Added ${product.name} (${quantity}) to 24/7 Pharma Cart!`, {
      position: 'top-right',
      autoClose: 3000
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.product.id !== productId));
    toast.info('Item removed from cart');
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }

    setCart((prevCart) =>
      prevCart.map((item) => {
        if (item.product.id === productId) {
          const maxStock = item.product.stockCount || 99;
          return { ...item, quantity: Math.min(quantity, maxStock) };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);
  const toggleCart = () => setIsCartOpen((prev) => !prev);

  // Computations
  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }, [cart]);

  const totalItemsCount = useMemo(() => {
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }, [cart]);

  const hasPrescriptionItems = useMemo(() => {
    return cart.some((item) => item.product.requiresPrescription);
  }, [cart]);

  const shippingFee = useMemo(() => {
    if (cartSubtotal === 0) return 0;
    return cartSubtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE;
  }, [cartSubtotal]);

  const taxAmount = useMemo(() => {
    return cartSubtotal * TAX_RATE;
  }, [cartSubtotal]);

  const discountAmount = useMemo(() => {
    if (!appliedCoupon) return 0;
    if (appliedCoupon === 'HEALTH10') return cartSubtotal * 0.1; // 10% off
    if (appliedCoupon === 'PHARMA20') return cartSubtotal * 0.2; // 20% off
    return 0;
  }, [appliedCoupon, cartSubtotal]);

  const grandTotal = useMemo(() => {
    const total = cartSubtotal + taxAmount + shippingFee - discountAmount;
    return Math.max(0, total);
  }, [cartSubtotal, taxAmount, shippingFee, discountAmount]);

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === 'HEALTH10' || cleanCode === 'PHARMA20') {
      setAppliedCoupon(cleanCode);
      toast.success(`Coupon code ${cleanCode} applied!`);
      return true;
    } else {
      toast.error('Invalid coupon code. Try HEALTH10 or PHARMA20');
      return false;
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        openCart,
        closeCart,
        toggleCart,
        cartSubtotal,
        taxAmount,
        shippingFee,
        discountAmount,
        applyCoupon,
        appliedCoupon,
        grandTotal,
        totalItemsCount,
        hasPrescriptionItems
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
