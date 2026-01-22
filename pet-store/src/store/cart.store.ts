'use client';

import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { CartItem, Product } from '@/types';

interface CartState {
  items: CartItem[];
  shopId: string | null;

  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  // Getters
  getItemCount: () => number;
  getSubtotal: () => number;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      shopId: null,

      addItem: (product: Product, quantity = 1) => {
        const { items, shopId } = get();

        // Check if adding from different shop
        if (shopId && shopId !== product.shopId) {
          // In real app, show confirmation dialog
          // For now, clear cart and add new item
          set({
            items: [{
              productId: product.id,
              product,
              quantity,
              shopId: product.shopId,
            }],
            shopId: product.shopId,
          });
          return;
        }

        // Check if item already exists
        const existingIndex = items.findIndex(item => item.productId === product.id);

        if (existingIndex > -1) {
          // Update quantity
          const newItems = [...items];
          newItems[existingIndex] = {
            ...newItems[existingIndex],
            quantity: newItems[existingIndex].quantity + quantity,
          };
          set({ items: newItems });
        } else {
          // Add new item
          set({
            items: [...items, {
              productId: product.id,
              product,
              quantity,
              shopId: product.shopId,
            }],
            shopId: product.shopId,
          });
        }
      },

      removeItem: (productId: string) => {
        const { items } = get();
        const newItems = items.filter(item => item.productId !== productId);
        set({
          items: newItems,
          shopId: newItems.length > 0 ? get().shopId : null,
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }

        const { items } = get();
        const newItems = items.map(item =>
          item.productId === productId
            ? { ...item, quantity }
            : item
        );
        set({ items: newItems });
      },

      clearCart: () => {
        set({ items: [], shopId: null });
      },

      getItemCount: () => {
        return get().items.reduce((sum, item) => sum + item.quantity, 0);
      },

      getSubtotal: () => {
        // NOTE: This is for display only. Final price from server.
        return get().items.reduce(
          (sum, item) => sum + item.product.price * item.quantity,
          0
        );
      },
    }),
    {
      name: 'pet-store-cart',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        shopId: state.shopId,
      }),
    }
  )
);
