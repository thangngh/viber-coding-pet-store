'use client';

import Link from 'next/link';
import { useCart } from '@/hooks';
import { CartItem } from '@/components/domain/CartItem';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatCurrency } from '@/utils';
import { COMMON } from '@/messages';

export default function CartPage() {
    const { items, subtotal, clearCart, itemCount } = useCart();

    if (items.length === 0) {
        return (
            <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
                <div className="max-w-[1280px] mx-auto px-6">
                    <EmptyState
                        icon={<span>🛒</span>}
                        title="Giỏ hàng trống"
                        description="Bạn chưa thêm sản phẩm nào vào giỏ hàng. Hãy khám phá các sản phẩm tuyệt vời cho thú cưng của bạn!"
                        actionLabel="Khám phá sản phẩm"
                        onAction={() => (window.location.href = '/shops')}
                    />
                </div>
            </div>
        );
    }

    // Mock shipping fee - in real app, would come from server
    const shippingFee = 30000;
    const total = subtotal + shippingFee;

    return (
        <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
            <div className="max-w-[1280px] mx-auto px-6">
                <header className="flex items-baseline gap-4 mb-8">
                    <h1 className="text-3xl font-extrabold text-slate-800 m-0">Giỏ hàng</h1>
                    <span className="text-base text-slate-500">{itemCount} sản phẩm</span>
                </header>

                <div className="grid gap-8 items-start md:grid-cols-[1fr_380px]">
                    {/* Cart Items */}
                    <section className="flex flex-col gap-4">
                        <div className="flex flex-col gap-4">
                            {items.map((item) => (
                                <CartItem key={item.productId} item={item} />
                            ))}
                        </div>
                        <button
                            onClick={clearCart}
                            className="self-start px-4 py-2 bg-transparent border-0 text-slate-400 text-sm cursor-pointer transition-colors hover:text-red-500"
                        >
                            Xóa tất cả
                        </button>
                    </section>

                    {/* Order Summary */}
                    <aside className="md:sticky md:top-24 p-6 bg-white rounded-[20px] shadow-[0_8px_32px_rgba(0,0,0,0.06)]">
                        <h2 className="text-lg font-bold text-slate-800 mb-6">Tóm tắt đơn hàng</h2>

                        <div className="flex flex-col gap-3 pb-4 border-b border-slate-100">
                            <div className="flex justify-between text-sm text-slate-500">
                                <span>{COMMON.LABEL_SUBTOTAL}</span>
                                <span>{formatCurrency(subtotal)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-slate-500">
                                <span>{COMMON.LABEL_SHIPPING_FEE}</span>
                                <span>{formatCurrency(shippingFee)}</span>
                            </div>
                        </div>

                        <div className="flex justify-between py-4 text-base font-semibold text-slate-700 border-b border-slate-100">
                            <span>{COMMON.LABEL_TOTAL}</span>
                            <span className="text-xl font-extrabold text-indigo-500">{formatCurrency(total)}</span>
                        </div>

                        <p className="text-xs text-slate-400 my-3 italic">* Giá cuối cùng sẽ được xác nhận tại bước thanh toán</p>

                        <Link href="/checkout" className="block no-underline">
                            <Button size="lg" fullWidth>
                                {COMMON.ACTION_CHECKOUT}
                            </Button>
                        </Link>

                        <Link href="/shops" className="block text-center mt-4 text-sm text-indigo-500 hover:opacity-80">
                            {COMMON.ACTION_CONTINUE_SHOPPING}
                        </Link>
                    </aside>
                </div>
            </div>
        </div>
    );
}
