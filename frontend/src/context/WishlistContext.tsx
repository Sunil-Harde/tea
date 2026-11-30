'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types';
import { api } from '@/services/api';
import { useAuth } from './AuthContext';

interface WishlistContextType {
  wishlistIds: string[];
  wishlistProducts: Product[];
  wishlist: Product[];
  toggleWishlist: (product: Product) => Promise<void>;
  isInWishlist: (productId: string) => boolean;
  clearWishlist: () => void;
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined);

export const WishlistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, token } = useAuth();
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [wishlistProducts, setWishlistProducts] = useState<Product[]>([]);

  useEffect(() => {
    // Sync wishlist from user object when logged in
    if (user && user.wishlist) {
      if (typeof user.wishlist[0] === 'object') {
        const prods = user.wishlist as Product[];
        setWishlistProducts(prods);
        setWishlistIds(prods.map((p) => p._id));
      } else {
        setWishlistIds(user.wishlist as string[]);
      }
    } else {
      // Local storage fallback for guest patrons
      try {
        const stored = localStorage.getItem('tiranga_wishlist');
        if (stored) {
          const parsed = JSON.parse(stored);
          setWishlistIds(parsed);
        }
        const storedProducts = localStorage.getItem('tiranga_wishlist_products');
        if (storedProducts) {
          setWishlistProducts(JSON.parse(storedProducts));
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, [user]);

  const toggleWishlist = async (product: Product) => {
    const isPresent = wishlistIds.includes(product._id);
    let updatedIds: string[];
    let updatedProds: Product[];

    if (isPresent) {
      updatedIds = wishlistIds.filter((id) => id !== product._id);
      updatedProds = wishlistProducts.filter((p) => p._id !== product._id);
    } else {
      updatedIds = [...wishlistIds, product._id];
      updatedProds = [...wishlistProducts, product];
    }
    setWishlistIds(updatedIds);
    setWishlistProducts(updatedProds);

    if (token) {
      try {
        await api.toggleWishlist(product._id);
      } catch (err) {
        console.error('Failed to sync wishlist to backend', err);
      }
    } else {
      localStorage.setItem('tiranga_wishlist', JSON.stringify(updatedIds));
      localStorage.setItem('tiranga_wishlist_products', JSON.stringify(updatedProds));
    }
  };

  const clearWishlist = () => {
    setWishlistIds([]);
    setWishlistProducts([]);
    localStorage.removeItem('tiranga_wishlist');
    localStorage.removeItem('tiranga_wishlist_products');
  };

  const isInWishlist = (productId: string) => wishlistIds.includes(productId);

  return (
    <WishlistContext.Provider
      value={{
        wishlistIds,
        wishlistProducts,
        wishlist: wishlistProducts,
        toggleWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) throw new Error('useWishlist must be used within WishlistProvider');
  return context;
};
