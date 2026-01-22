'use client';

import type { CartItem as CartItemType } from '@/types';
import { formatCurrency } from '@/utils';
import { useCart } from '@/hooks';


interface CartItemProps {
    item: CartItemType;
}

export function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeFromCart } = useCart();
    const { product, quantity } = item;

    const handleDecrease = () => {
        if (quantity > 1) {
            updateQuantity(product.id, quantity - 1);
        } else {
            removeFromCart(product.id);
        }
    };

    const handleIncrease = () => {
        if (quantity < product.stock) {
            updateQuantity(product.id, quantity + 1);
        }
    };

    const handleRemove = () => {
        removeFromCart(product.id);
    };

    return (
        <div className="flex flex-wrap sm:flex-nowrap gap-4 p-5 bg-white rounded-[16px] shadow-[0_2px_12px_rgba(0,0,0,0.04)] border border-[rgba(0,0,0,0.04)] transition-all duration-200 hover:border-[rgba(99,102,241,0.1)] hover:shadow-[0_4px_20px_rgba(99,102,241,0.08)]">
            <div className="flex-shrink-0 w-20 h-20 rounded-[12px] overflow-hidden bg-gradient-to-br from-slate-50 to-slate-200">
                <div className="w-full h-full flex items-center justify-center text-2xl">
                    <span>
                        {product.petType === 'dog' ? '🐕' : product.petType === 'cat' ? '🐱' : '🐾'}
                    </span>
                </div>
            </div>

            <div className="flex-1 flex flex-col gap-2 min-w-0">
                <h4 className="text-sm font-semibold text-slate-800 m-0 overflow-hidden line-clamp-2">{product.name}</h4>
                <div className="flex items-baseline gap-2">
                    <span className="text-base font-bold text-indigo-500">{formatCurrency(product.price)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-xs text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
                    )}
                </div>
            </div>

            <div className="flex w-full flex-row justify-between items-center pt-3 border-t border-slate-100 sm:w-auto sm:flex-col sm:items-end sm:pt-0 sm:border-t-0 sm:justify-start sm:gap-3">
                <div className="flex items-center bg-slate-100 rounded-[10px] overflow-hidden">
                    <button
                        className="w-8 h-8 bg-transparent text-slate-500 text-lg flex items-center justify-center hover:bg-slate-200 hover:text-slate-800 disabled:opacity-40"
                        onClick={handleDecrease}
                        aria-label="Giảm số lượng"
                    >
                        −
                    </button>
                    <span className="min-w-[32px] text-center font-semibold text-slate-700 text-sm">{quantity}</span>
                    <button
                        className="w-8 h-8 bg-transparent text-slate-500 text-lg flex items-center justify-center hover:bg-slate-200 hover:text-slate-800 disabled:opacity-40"
                        onClick={handleIncrease}
                        disabled={quantity >= product.stock}
                        aria-label="Tăng số lượng"
                    >
                        +
                    </button>
                </div>

                <div className="text-base font-bold text-slate-800">{formatCurrency(product.price * quantity)}</div>

                <button
                    className="-order-1 sm:order-none w-7 h-7 bg-transparent text-slate-400 text-sm rounded-full flex items-center justify-center hover:bg-rose-100 hover:text-rose-600"
                    onClick={handleRemove}
                    aria-label="Xóa sản phẩm"
                >
                    ✕
                </button>
            </div>
        </div>
    );
}
