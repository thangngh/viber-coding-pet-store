'use client';

import { useState, useEffect } from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { mockApi } from '@/services';
import { useCart } from '@/hooks';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { formatCurrency, formatNumber } from '@/utils';
import { getDiscountPercent, hasDiscount } from '@/utils/price';
import type { Product, Shop } from '@/types';

interface ProductPageProps {
    params: Promise<{ id: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
    const [product, setProduct] = useState<Product | null>(null);
    const [shop, setShop] = useState<Shop | null>(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const { addToCart, isInCart } = useCart();

    useEffect(() => {
        async function loadData() {
            const { id } = await params;
            const productRes = await mockApi.getProductById(id);

            if (!productRes.data) {
                notFound();
                return;
            }

            setProduct(productRes.data);

            const shopRes = await mockApi.getShopById(productRes.data.shopId);
            setShop(shopRes.data);
            setLoading(false);
        }

        loadData();
    }, [params]);

    if (loading) {
        return (
            <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
                <div className="max-w-[1280px] mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8">
                        <Skeleton variant="rounded" height={400} />
                        <div className="flex flex-col gap-4">
                            <Skeleton variant="text" width="80%" height={32} />
                            <Skeleton variant="text" width="60%" />
                            <Skeleton variant="text" width="40%" height={40} />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!product) return null;

    const discount = hasDiscount(product.originalPrice, product.price)
        ? getDiscountPercent(product.originalPrice!, product.price)
        : 0;

    const handleAddToCart = () => {
        addToCart(product, quantity);
    };

    const handleDecrease = () => {
        if (quantity > 1) setQuantity((q) => q - 1);
    };

    const handleIncrease = () => {
        if (quantity < product.stock) setQuantity((q) => q + 1);
    };

    return (
        <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
            <div className="max-w-[1280px] mx-auto px-6">
                {/* Breadcrumb */}
                <nav className="text-sm text-slate-500 mb-4 flex items-center gap-2">
                    <Link href="/">Trang chủ</Link>
                    <span>/</span>
                    {shop && (
                        <>
                            <Link href={`/shop/${shop.slug}`}>{shop.name}</Link>
                            <span>/</span>
                        </>
                    )}
                    <span className="text-slate-700">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8">
                    {/* Product Image */}
                    <div>
                        <div className="relative bg-gradient-to-br from-slate-50 to-slate-200 rounded-[12px] overflow-hidden">
                            <div className="w-full h-[420px] flex items-center justify-center text-6xl">{product.petType === 'dog' ? '🐕' : product.petType === 'cat' ? '🐱' : '🐾'}</div>
                            {discount > 0 && (
                                <span className="absolute top-4 left-4 bg-gradient-to-br from-red-500 to-red-600 text-white px-3 py-1 rounded-full text-sm font-bold">-{discount}%</span>
                            )}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="flex flex-col gap-4">
                        <h1 className="text-2xl font-extrabold text-slate-800">{product.name}</h1>

                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="text-yellow-400">★</span>
                            <span className="font-semibold text-slate-700">{product.rating}</span>
                            <span className="text-slate-400">({formatNumber(product.reviewCount)} đánh giá)</span>
                        </div>

                        <div className="flex items-baseline gap-3">
                            <span className="text-2xl font-bold text-indigo-500">{formatCurrency(product.price)}</span>
                            {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-sm text-slate-400 line-through">{formatCurrency(product.originalPrice)}</span>
                            )}
                        </div>

                        <div>
                            {product.stock > 0 ? (
                                <span className="text-sm text-green-600">✓ Còn {product.stock} sản phẩm</span>
                            ) : (
                                <span className="text-sm text-rose-600">✕ Hết hàng</span>
                            )}
                        </div>

                        <div className="flex items-center gap-4">
                            <span className="text-sm">Số lượng:</span>
                            <div className="flex items-center bg-slate-100 rounded-[10px] overflow-hidden">
                                <button className="w-8 h-8 text-lg text-slate-600 flex items-center justify-center hover:bg-slate-200 disabled:opacity-40" onClick={handleDecrease} disabled={quantity <= 1}>−</button>
                                <span className="min-w-[40px] text-center font-semibold">{quantity}</span>
                                <button className="w-8 h-8 text-lg text-slate-600 flex items-center justify-center hover:bg-slate-200 disabled:opacity-40" onClick={handleIncrease} disabled={quantity >= product.stock}>+</button>
                            </div>
                        </div>

                        <div className="flex flex-col gap-3 mt-4">
                            <Button size="lg" variant={isInCart(product.id) ? 'secondary' : 'primary'} onClick={handleAddToCart} disabled={product.stock === 0} fullWidth>{isInCart(product.id) ? '✓ Đã có trong giỏ hàng' : 'Thêm vào giỏ hàng'}</Button>
                            <Link href="/cart" className="w-full"><Button size="lg" variant="outline" fullWidth>Mua ngay</Button></Link>
                        </div>

                        {shop && (
                            <Link href={`/shop/${shop.slug}`} className="mt-6 flex items-center gap-4 p-3 border rounded-lg no-underline text-inherit">
                                <div className="w-12 h-12 rounded-[8px] bg-gradient-to-br from-indigo-500 to-violet-400 text-white flex items-center justify-center font-bold">{shop.name.charAt(0)}</div>
                                <div className="flex-1">
                                    <div className="flex items-center gap-2">
                                        <span className="font-semibold text-slate-800">{shop.name}</span>
                                        {shop.isVerified && <span className="inline-flex items-center justify-center w-5 h-5 bg-green-500 text-white rounded-full text-xs">✓</span>}
                                    </div>
                                    <div className="text-sm text-slate-500">★ {shop.rating}</div>
                                </div>
                                <span className="text-sm text-indigo-500">Xem shop →</span>
                            </Link>
                        )}
                    </div>
                </div>

                {/* Description */}
                <section className="mt-8">
                    <h2 className="text-lg font-bold text-slate-800 mb-2">Mô tả sản phẩm</h2>
                    <p className="text-sm text-slate-600">{product.description}</p>
                </section>
            </div>
        </div>
    );
}
