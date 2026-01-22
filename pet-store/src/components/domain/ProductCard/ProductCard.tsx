'use client';

import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/types';
import { formatCurrency } from '@/utils';
import { getDiscountPercent, hasDiscount } from '@/utils/price';
import { Button } from '@/components/ui/Button';
import { useCart } from '@/hooks';

interface ProductCardProps {
    product: Product;
    showShop?: boolean;
}

export function ProductCard({ product, showShop = false }: ProductCardProps) {
    const { addToCart, isInCart } = useCart();

    const discount = hasDiscount(product.originalPrice, product.price)
        ? getDiscountPercent(product.originalPrice!, product.price)
        : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addToCart(product, 1);
    };

    return (
        <Link href={`/product/${product.id}`} className="flex flex-col bg-white rounded-[20px] overflow-hidden no-underline text-inherit transform transition-all duration-300 shadow-[0_4px_20px_rgba(0,0,0,0.04)] border border-[rgba(0,0,0,0.04)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(99,102,241,0.15)] hover:border-[rgba(99,102,241,0.2)]">
            <div className="relative aspect-square bg-gradient-to-br from-slate-50 to-slate-200 overflow-hidden">
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <span className="text-[2.5rem] opacity-30">🐾</span>
                    <span className="text-[3rem] transform transition-transform duration-300 group-hover:scale-110">{product.petType === 'dog' ? '🐕' : product.petType === 'cat' ? '🐱' : '🐾'}</span>
                </div>
                {discount > 0 && (
                    <span className="absolute top-3 left-3 bg-gradient-to-br from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-xs font-bold shadow-[0_2px_8px_rgba(239,68,68,0.3)]">-{discount}%</span>
                )}
                {product.stock === 0 && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-white font-semibold text-sm">Hết hàng</div>
                )}
            </div>

            <div className="p-5 flex flex-col gap-3 flex-1">
                <h3 className="text-sm font-semibold text-slate-800 m-0 line-clamp-2">{product.name}</h3>

                <div className="flex items-center gap-1 text-sm text-slate-500">
                    <span className="text-yellow-400">★</span>
                    <span className="font-semibold text-slate-700">{product.rating}</span>
                    <span className="text-slate-400">({product.reviewCount})</span>
                </div>

                <div className="flex items-baseline gap-2 flex-wrap">
                    <span className="text-lg font-bold text-indigo-500">{formatCurrency(product.price)}</span>
                    {product.originalPrice && product.originalPrice > product.price && (
                        <span className="text-sm text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
                    )}
                </div>

                <div className="mt-auto pt-1">
                    <Button
                        size="sm"
                        variant={isInCart(product.id) ? 'secondary' : 'primary'}
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                        fullWidth
                    >
                        {isInCart(product.id) ? '✓ Đã thêm' : 'Thêm vào giỏ'}
                    </Button>
                </div>
            </div>
        </Link>
    );
}
