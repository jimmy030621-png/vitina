'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem } from '@/types/product';
import { siteConfig } from '@/data/site';

interface CartState {
  items: CartItem[];
  discountCode?: string;
  discountPercent?: number;

  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (productId: string, color: string) => void;
  updateQuantity: (productId: string, color: string, quantity: number) => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getDiscount: () => number;
  getTotal: () => number;
  getItemCount: () => number;
  applyDiscount: (code: string) => boolean;
  removeDiscount: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      discountCode: undefined,
      discountPercent: undefined,

      addItem: (item) => {
        const { items } = get();
        const existingIndex = items.findIndex(
          (i) => i.productId === item.productId && i.color === item.color
        );

        if (existingIndex >= 0) {
          const newItems = [...items];
          newItems[existingIndex].quantity += item.quantity || 1;
          set({ items: newItems });
        } else {
          set({
            items: [...items, { ...item, quantity: item.quantity || 1 }],
          });
        }
      },

      removeItem: (productId, color) => {
        set({
          items: get().items.filter(
            (i) => !(i.productId === productId && i.color === color)
          ),
        });
      },

      updateQuantity: (productId, color, quantity) => {
        if (quantity <= 0) {
          get().removeItem(productId, color);
          return;
        }
        set({
          items: get().items.map((i) =>
            i.productId === productId && i.color === color
              ? { ...i, quantity }
              : i
          ),
        });
      },

      clearCart: () => set({ items: [], discountCode: undefined, discountPercent: undefined }),

      getSubtotal: () => {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      },

      getDiscount: () => {
        const { discountPercent, getSubtotal } = get();
        if (!discountPercent) return 0;
        return getSubtotal() * (discountPercent / 100);
      },

      getTotal: () => {
        return get().getSubtotal() - get().getDiscount();
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      applyDiscount: (code) => {
        const validCode = siteConfig.firstOrderDiscount.code;
        if (code.toUpperCase() === validCode.toUpperCase()) {
          set({
            discountCode: validCode,
            discountPercent: siteConfig.firstOrderDiscount.percent,
          });
          return true;
        }
        return false;
      },

      removeDiscount: () => {
        set({ discountCode: undefined, discountPercent: undefined });
      },
    }),
    {
      name: 'vitilan-cart',
    }
  )
);
