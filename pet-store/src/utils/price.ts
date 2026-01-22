// Price utilities - DISPLAY ONLY
// IMPORTANT: All final prices MUST come from the server
// These functions are only for UI display purposes

/**
 * Calculate discount percentage for UI display
 * NOTE: This is for reference display only
 */
export function getDiscountPercent(originalPrice: number, currentPrice: number): number {
  if (originalPrice <= 0 || currentPrice >= originalPrice) return 0;
  return Math.round(((originalPrice - currentPrice) / originalPrice) * 100);
}

/**
 * Check if product has a discount (for UI styling)
 */
export function hasDiscount(originalPrice?: number, currentPrice?: number): boolean {
  if (!originalPrice || !currentPrice) return false;
  return originalPrice > currentPrice;
}

/**
 * Format price range for display
 */
export function formatPriceRange(minPrice: number, maxPrice: number): string {
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND',
      maximumFractionDigits: 0,
    }).format(amount);

  if (minPrice === maxPrice) {
    return formatCurrency(minPrice);
  }
  return `${formatCurrency(minPrice)} - ${formatCurrency(maxPrice)}`;
}

/**
 * Calculate estimated subtotal for cart display
 * NOTE: Final amount MUST be confirmed by server at checkout
 */
export function calculateCartSubtotal(
  items: Array<{ price: number; quantity: number }>
): number {
  return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
