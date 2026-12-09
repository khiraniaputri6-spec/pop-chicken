import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { Product, products } from '../data/products';

export interface CartItem {
  productId: string;
  quantity: number;
}

interface CartContextValue {
  items: CartItem[];
  addItem: (productId: string, qty?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  getItem: (productId: string) => CartItem | undefined;
  subtotal: number; // in IDR
  total: number; // same as subtotal for now (no shipping/tax)
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('cart');
      if (stored) {
        try {
          setItems(JSON.parse(stored));
        } catch (e) {
          console.error('Failed to parse cart from localStorage', e);
        }
      }
    }
  }, []);

  // Persist to localStorage whenever items change
  useEffect(() => {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(items));
    }
  }, [items]);

  const findItem = (productId: string) => items.find(i => i.productId === productId);

  const addItem = (productId: string, qty: number = 1) => {
    setItems(prev => {
      const existing = prev.find(i => i.productId === productId);
      if (existing) {
        const newQty = existing.quantity + qty;
        const product = products.find(p => p.id === productId);
        const limitedQty = product ? Math.min(newQty, product.stock) : newQty;
        return prev.map(i => (i.productId === productId ? { ...i, quantity: limitedQty } : i));
      }
      return [...prev, { productId, quantity: qty }];
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev => prev.filter(i => i.productId !== productId));
  };

  const updateQuantity = (productId: string, qty: number) => {
    setItems(prev =>
      prev.map(i => (i.productId === productId ? { ...i, quantity: Math.max(1, qty) } : i))
    );
  };

  const clear = () => setItems([]);

  const subtotal = items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);
    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const total = subtotal; // placeholder for future taxes/shipping

  const value: CartContextValue = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    getItem: findItem,
    subtotal,
    total,
    clear,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};
