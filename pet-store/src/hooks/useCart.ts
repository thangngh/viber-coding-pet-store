'use client';

import { useCartStore } from '@/store/cart.store';
import type { Product } from '@/types';

export function useCart() {
  const {
    items,
    shopId,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getItemCount,
    getSubtotal,
  } = useCartStore();

  const handleAddToCart = (product: Product, quantity = 1) => {
    addItem(product, quantity);
  };

  const handleRemoveFromCart = (productId: string) => {
    removeItem(productId);
  };

  const handleUpdateQuantity = (productId: string, quantity: number) => {
    updateQuantity(productId, quantity);
  };

  const handleClearCart = () => {
    clearCart();
  };

  const isInCart = (productId: string) => {
    return items.some(item => item.productId === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = items.find(i => i.productId === productId);
    return item?.quantity || 0;
  };

  return {
    items,
    shopId,
    itemCount: getItemCount(),
    subtotal: getSubtotal(),

    addToCart: handleAddToCart,
    removeFromCart: handleRemoveFromCart,
    updateQuantity: handleUpdateQuantity,
    clearCart: handleClearCart,
    isInCart,
    getItemQuantity,
  };
}
