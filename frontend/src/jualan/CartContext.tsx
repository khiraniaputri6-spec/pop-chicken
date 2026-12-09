
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode
} from 'react';

import { products } from '../data/products';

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
  subtotal: number;
  total: number;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const useCart = (): CartContextValue => {
  const ctx = useContext(CartContext);

  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }

  return ctx;
};

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [items, setItems] = useState<CartItem[]>([]);

  // Load cart from localStorage
  useEffect(() => {
    const stored = localStorage.getItem('cart');

    if (stored) {
      try {
        setItems(JSON.parse(stored));
      } catch (e) {
        console.error('Failed to parse cart from localStorage', e);
      }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(items));
  }, [items]);

  const findItem = (productId: string) =>
    items.find(item => item.productId === productId);

  const addItem = (productId: string, qty: number = 1) => {
    setItems(prev => {
      const existing = prev.find(item => item.productId === productId);
      const product = products.find(item => item.id === productId);

      if (existing) {
        const newQty = existing.quantity + qty;
        const limitedQty = product
          ? Math.min(newQty, product.stock)
          : newQty;

        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: limitedQty }
            : item
        );
      }

      const limitedQty = product
        ? Math.min(qty, product.stock)
        : qty;

      return [...prev, { productId, quantity: Math.max(1, limitedQty) }];
    });
  };

  const removeItem = (productId: string) => {
    setItems(prev =>
      prev.filter(item => item.productId !== productId)
    );
  };

  const updateQuantity = (productId: string, qty: number) => {
    const product = products.find(item => item.id === productId);
    const limitedQty = product
      ? Math.min(qty, product.stock)
      : qty;

    setItems(prev =>
      prev.map(item =>
        item.productId === productId
          ? { ...item, quantity: Math.max(1, limitedQty) }
          : item
      )
    );
  };

  const clear = () => setItems([]);

  const subtotal = items.reduce((sum, item) => {
    const product = products.find(p => p.id === item.productId);

    return sum + (product ? product.price * item.quantity : 0);
  }, 0);

  const total = subtotal;

  const value: CartContextValue = {
    items,
    addItem,
    removeItem,
    updateQuantity,
    getItem: findItem,
    subtotal,
    total,
    clear
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
