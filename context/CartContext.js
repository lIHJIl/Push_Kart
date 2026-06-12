'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [promoCode, setPromoCode] = useState(null);
  const [toast, setToast] = useState(null);

  // ── Toast Helper ──
  const showToast = useCallback((message, type = 'success') => {
    const id = Date.now();
    setToast({ message, type, id });
    setTimeout(() => {
      setToast(prev => prev?.id === id ? null : prev);
    }, 3000);
  }, []);

  // ── Actions ──
  const addToCart = useCallback((product, qty = 1, color = null) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product.id === product.id && item.selectedColor === color
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty,
        };
        return updated;
      }
      return [...prev, { product, quantity: qty, selectedColor: color }];
    });
    showToast(`${product.name} added to cart!`);
  }, [showToast]);

  const removeFromCart = useCallback((productId, color = null) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.selectedColor === color)
      )
    );
  }, []);

  const updateQuantity = useCallback((productId, newQty, color = null) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.selectedColor === color
          ? { ...item, quantity: newQty }
          : item
      )
    );
  }, []);

  const applyPromo = useCallback(
    (code) => {
      if (code.toUpperCase() === 'APP20') {
        setPromoCode('APP20');
        showToast('Promo code APP20 applied! ₹4000 off your order.', 'success');
        return true;
      }
      showToast('Invalid promo code. Try "APP20".', 'error');
      return false;
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCartItems([]);
    setPromoCode(null);
  }, []);

  // ── Computed Values ──
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const subtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems]
  );

  const discount = useMemo(() => (promoCode === 'APP20' ? 4000 : 0), [promoCode]);

  const delivery = useMemo(() => {
    if (cartItems.length === 0) return 0;
    return subtotal < 8000 ? 1000 : 0;
  }, [subtotal, cartItems.length]);

  const total = useMemo(
    () => Math.max(0, subtotal - discount + delivery),
    [subtotal, discount, delivery]
  );

  const value = useMemo(
    () => ({
      cartItems,
      promoCode,
      toast,
      cartCount,
      subtotal,
      discount,
      delivery,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyPromo,
      clearCart,
      showToast,
    }),
    [
      cartItems,
      promoCode,
      toast,
      cartCount,
      subtotal,
      discount,
      delivery,
      total,
      addToCart,
      removeFromCart,
      updateQuantity,
      applyPromo,
      clearCart,
      showToast,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}
