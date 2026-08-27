'use client';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CompareState {
  productIds: string[];
  addProduct: (id: string) => void;
  removeProduct: (id: string) => void;
  toggleProduct: (id: string) => void;
  clear: () => void;
  isCompared: (id: string) => boolean;
  canAdd: () => boolean;
}

const MAX_COMPARE = 4;

export const useCompareStore = create<CompareState>()(
  persist(
    (set, get) => ({
      productIds: [],

      addProduct: (id) => {
        const { productIds } = get();
        if (productIds.length >= MAX_COMPARE) return;
        if (productIds.includes(id)) return;
        set({ productIds: [...productIds, id] });
      },

      removeProduct: (id) => {
        set({
          productIds: get().productIds.filter((p) => p !== id),
        });
      },

      toggleProduct: (id) => {
        const { productIds, addProduct, removeProduct } = get();
        if (productIds.includes(id)) {
          removeProduct(id);
        } else {
          addProduct(id);
        }
      },

      clear: () => set({ productIds: [] }),

      isCompared: (id) => get().productIds.includes(id),

      canAdd: () => get().productIds.length < MAX_COMPARE,
    }),
    {
      name: 'vitilan-compare',
    }
  )
);
