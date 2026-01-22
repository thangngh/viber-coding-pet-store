'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { mockApi } from '@/services';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { formatCurrency, formatDateTime } from '@/utils';
import { COMMON } from '@/messages';
import type { Order } from '@/types';

const STATUS_LABELS: Record<string, string> = {
    pending: COMMON.ORDER_STATUS_PENDING,
    confirmed: COMMON.ORDER_STATUS_CONFIRMED,
    processing: COMMON.ORDER_STATUS_PROCESSING,
    shipped: COMMON.ORDER_STATUS_SHIPPED,
    delivered: COMMON.ORDER_STATUS_DELIVERED,
    cancelled: COMMON.ORDER_STATUS_CANCELLED,
};

const STATUS_COLORS: Record<string, string> = {
    pending: 'warning',
    confirmed: 'info',
    processing: 'info',
    shipped: 'info',
    delivered: 'success',
    cancelled: 'error',
};

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadOrders() {
            const res = await mockApi.getOrders();
            setOrders(res.data || []);
            setLoading(false);
        }
        loadOrders();
    }, []);

    if (loading) {
        return (
            <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
                <div className="max-w-[1280px] mx-auto px-6">
                    <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Đơn hàng của tôi</h1>
                    <div className="flex flex-col gap-4">
                        {[1, 2].map((i) => (
                            <div key={i} className="p-4 bg-white rounded-lg shadow-sm">
                                <Skeleton variant="text" width="40%" />
                                <Skeleton variant="text" width="60%" />
                                <Skeleton variant="text" width="30%" height={24} />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        );
    }

    if (orders.length === 0) {
        return (
            <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
                <div className="max-w-[1280px] mx-auto px-6">
                    <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Đơn hàng của tôi</h1>
                    <EmptyState
                        icon={<span>📦</span>}
                        title="Chưa có đơn hàng"
                        description="Bạn chưa có đơn hàng nào. Hãy bắt đầu mua sắm cho thú cưng của bạn!"
                        actionLabel="Mua sắm ngay"
                        onAction={() => (window.location.href = '/shops')}
                    />
                </div>
            </div>
        );
    }

    return (
        <div className="pt-8 pb-16 min-h-[calc(100vh-72px)]">
            <div className="max-w-[1280px] mx-auto px-6">
                <h1 className="text-2xl font-extrabold text-slate-800 mb-6">Đơn hàng của tôi</h1>

                <div className="flex flex-col gap-4">
                    {orders.map((order) => (
                        <Link key={order.id} href={`/orders/${order.id}`} className="block p-4 bg-white rounded-lg shadow-sm no-underline text-inherit">
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex flex-col">
                                    <span className="font-semibold text-slate-800">#{order.orderNumber}</span>
                                    <span className="text-sm text-slate-500">{formatDateTime(order.createdAt)}</span>
                                </div>
                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${STATUS_COLORS[order.status] === 'warning' ? 'bg-yellow-100 text-yellow-800' : STATUS_COLORS[order.status] === 'info' ? 'bg-blue-100 text-blue-800' : STATUS_COLORS[order.status] === 'success' ? 'bg-green-100 text-green-800' : 'bg-rose-100 text-rose-800'}`}>{STATUS_LABELS[order.status]}</span>
                            </div>

                            <div className="flex flex-col gap-2">
                                {order.items.slice(0, 2).map((item) => (
                                    <div key={item.productId} className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-md bg-slate-100 flex items-center justify-center">🐾</div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-slate-800">{item.productName}</span>
                                                <span className="text-sm text-slate-500">{formatCurrency(item.price * item.quantity)}</span>
                                            </div>
                                            <div className="text-xs text-slate-500">x{item.quantity}</div>
                                        </div>
                                    </div>
                                ))}
                                {order.items.length > 2 && (
                                    <span className="text-sm text-slate-500">+{order.items.length - 2} sản phẩm khác</span>
                                )}
                            </div>

                            <div className="flex items-center justify-between mt-4">
                                <span className="text-sm text-slate-600">{order.shopName}</span>
                                <span className="text-sm">Tổng: <strong className="font-semibold">{formatCurrency(order.total)}</strong></span>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
