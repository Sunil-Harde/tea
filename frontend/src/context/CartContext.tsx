'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem } from '@/types';

interface CartContextType {
  items: CartItem[];
  addToCart: (product: Product, weight?: string, quantity?: number) => void;
  removeFromCart: (productId: string, weight: string) => void;
  updateQuantity: (productId: string, weight: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  subtotal: number;
  deliveryFee: number;
  freeDeliveryThreshold: number;
  freeDeliveryRemaining: number;
  discountAmount: number;
  total: number;
  totalItemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const freeDeliveryThreshold = 499;
  const baseDeliveryFee = 49;

  // Hydrate cart from localStorage on mount
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('tiranga_cart');
      if (savedCart) {
        setItems(JSON.parse(savedCart));
      }
    } catch (e) {
      console.error('Failed to load cart from storage', e);
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tiranga_cart', JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save cart to storage', e);
    }
  }, [items]);

  const addToCart = (product: Product, weight?: string, quantity: number = 1) => {
    const selectedWeight = weight || product.defaultWeight || (product.weightOptions?.[0]?.weight ?? '100g');
    const weightOpt = product.weightOptions?.find((w) => w.weight === selectedWeight);
    const price = weightOpt ? weightOpt.price : product.price;
    const discountPrice = weightOpt ? weightOpt.discountPrice : product.discountPrice;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => item.product._id === product._id && item.selectedWeight === selectedWeight
      );

      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [
          ...prev,
          {
            product,
            selectedWeight,
            price,
            discountPrice,
            quantity,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, weight: string) => {
    setItems((prev) =>
      prev.filter((item) => !(item.product._id === productId && item.selectedWeight === weight))
    );
  };

  const updateQuantity = (productId: string, weight: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, weight);
      return;
    }

    setItems((prev) =>
      prev.map((item) =>
        item.product._id === productId && item.selectedWeight === weight
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => {
    setItems([]);
    localStorage.removeItem('tiranga_cart');
  };

  const subtotal = items.reduce((acc, item) => acc + item.discountPrice * item.quantity, 0);

  const deliveryFee = subtotal >= freeDeliveryThreshold || subtotal === 0 ? 0 : baseDeliveryFee;
  const freeDeliveryRemaining = Math.max(0, freeDeliveryThreshold - subtotal);
  const discountAmount = 0;
  const total = subtotal + deliveryFee;
  const totalItemCount = items.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        subtotal,
        deliveryFee,
        freeDeliveryThreshold,
        freeDeliveryRemaining,
        discountAmount,
        total,
        totalItemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};
